<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreBookingRequest;
use App\Models\ActivityLog;
use App\Models\Booking;
use App\Models\User;
use App\Models\Yacht;
use App\Notifications\BookingCancelled;
use App\Notifications\BookingConfirmed;
use App\Notifications\BookingStatusUpdated;
use App\Notifications\NewBookingForAdmin;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Notification as NotificationFacade;
use Inertia\Inertia;

class BookingController extends Controller
{
    /**
     * GET /bookings — "View Booking History" for the logged in customer.
     * Doubles as the Booking Search screen: free-text search (reference,
     * yacht name, event type), status filter, and sorting.
     */
    public function index(Request $request)
    {
        $query = auth()->user()
            ->bookings()
            ->with(['yacht.coverImage', 'payment', 'invoice']);

        if ($request->filled('q')) {
            $term = $request->string('q');
            $query->where(function ($q) use ($term) {
                $q->where('reference', 'like', "%{$term}%")
                    ->orWhere('event_type', 'like', "%{$term}%")
                    ->orWhereHas('yacht', fn ($y) => $y->where('name', 'like', "%{$term}%"));
            });
        }

        if ($request->filled('status')) {
            $query->where('status', $request->string('status'));
        }

        $sort = $request->string('sort', 'recent');
        match ($sort) {
            'upcoming' => $query->orderBy('start_date'),
            'price_high' => $query->orderByDesc('total_price'),
            'price_low' => $query->orderBy('total_price'),
            default => $query->latest(),
        };

        $bookings = $query->paginate(10)->withQueryString();

        return Inertia::render('Bookings/Index', [
            'bookings' => $bookings,
            'filters' => $request->only(['q', 'status', 'sort']),
        ]);
    }

    /**
     * GET /yachts/{yacht}/book — booking wizard.
     */
    public function create(Yacht $yacht)
    {
        return Inertia::render('Bookings/Create', ['yacht' => $yacht->load('marina')]);
    }

    /**
     * GET /bookings/{booking} — Booking Details page.
     */
    public function show(Booking $booking)
    {
        abort_unless($booking->user_id === auth()->id(), 403);

        return Inertia::render('Bookings/Show', [
            'booking' => $booking->load(['yacht.marina', 'yacht.coverImage', 'payment', 'invoice', 'statusHistory.changedBy']),
        ]);
    }

    /**
     * GET /bookings/{booking}/edit — Edit Booking (only while still pending).
     */
    public function edit(Booking $booking)
    {
        abort_unless($booking->user_id === auth()->id(), 403);
        abort_unless($booking->status === 'pending', 422, 'Only pending bookings can be edited.');

        return Inertia::render('Bookings/Edit', [
            'booking' => $booking->load('yacht.marina'),
        ]);
    }

    /**
     * PATCH /bookings/{booking} — Edit Booking.
     * Re-runs the same capacity / date-conflict validation as store().
     */
    public function update(StoreBookingRequest $request, Booking $booking)
    {
        abort_unless($booking->user_id === auth()->id(), 403);
        abort_unless($booking->status === 'pending', 422, 'Only pending bookings can be edited.');

        $yacht = $booking->yacht;

        $totalPrice = $this->validateAvailabilityAndPrice($request, $yacht, excludeBookingId: $booking->id);

        $booking->update([
            'start_date' => $request->date('start_date'),
            'end_date' => $request->date('end_date'),
            'start_time' => $request->input('start_time'),
            'end_time' => $request->input('end_time'),
            'guest_count' => $request->integer('guest_count'),
            'event_type' => $request->input('event_type'),
            'special_requests' => $request->input('special_requests'),
            'total_price' => $totalPrice,
        ]);

        ActivityLog::record('booking.updated', $booking);

        return redirect()->route('bookings.show', $booking)->with('success', "Booking {$booking->reference} updated.");
    }

    /**
     * POST /bookings — creates a pending booking awaiting fleet-manager approval.
     */
    public function store(StoreBookingRequest $request)
    {
        $yacht = Yacht::findOrFail($request->integer('yacht_id'));

        $totalPrice = $this->validateAvailabilityAndPrice($request, $yacht);

        $booking = Booking::create([
            'user_id' => auth()->id(),
            'yacht_id' => $yacht->id,
            'start_date' => $request->date('start_date'),
            'end_date' => $request->date('end_date'),
            'start_time' => $request->input('start_time'),
            'end_time' => $request->input('end_time'),
            'guest_count' => $request->integer('guest_count'),
            'event_type' => $request->input('event_type'),
            'special_requests' => $request->input('special_requests'),
            'total_price' => $totalPrice,
            'status' => 'pending',
        ]);

        $booking->statusHistory()->create([
            'changed_by' => auth()->id(),
            'from_status' => null,
            'to_status' => 'pending',
            'note' => 'Booking submitted by customer.',
        ]);

        ActivityLog::record('booking.created', $booking);

        // Notification Module: Booking Confirmation (customer) + Admin Notification.
        $booking->user->notify(new BookingConfirmed($booking));

        $admins = User::whereHas('role', fn ($q) => $q->where('slug', 'admin'))->get();
        if ($admins->isNotEmpty()) {
            NotificationFacade::send($admins, new NewBookingForAdmin($booking));
        }

        return redirect()->route('bookings.index')
            ->with('success', "Booking {$booking->reference} submitted and awaiting approval.");
    }

    /**
     * Shared by store() and update(): validates guest capacity and date-range
     * conflicts for a yacht, then returns the calculated total price.
     * Centralizing this avoids the two actions drifting out of sync (e.g. one
     * getting a capacity check fixed/tightened and the other not).
     */
    private function validateAvailabilityAndPrice(StoreBookingRequest $request, Yacht $yacht, ?int $excludeBookingId = null): float
    {
        abort_if(
            $request->integer('guest_count') > $yacht->capacity,
            422,
            "This yacht's maximum capacity is {$yacht->capacity} guests."
        );

        $conflicts = Booking::where('yacht_id', $yacht->id)
            ->when($excludeBookingId, fn ($q) => $q->where('id', '!=', $excludeBookingId))
            ->whereIn('status', ['pending', 'approved'])
            ->where('start_date', '<=', $request->date('end_date'))
            ->where('end_date', '>=', $request->date('start_date'))
            ->exists();

        abort_if($conflicts, 422, 'This yacht is already booked for part of the selected date range.');

        $days = max(1, Carbon::parse($request->date('start_date'))
            ->diffInDays(Carbon::parse($request->date('end_date'))) + 1);

        return $days * (float) $yacht->daily_price;
    }

    /**
     * PATCH /bookings/{booking}/cancel — customer-initiated cancellation.
     */
    public function cancel(Booking $booking)
    {
        abort_unless($booking->user_id === auth()->id(), 403);
        abort_if(in_array($booking->status, ['cancelled', 'completed']), 422, 'This booking can no longer be cancelled.');

        $this->transitionStatus($booking, 'cancelled', 'Cancelled by customer.');

        return back()->with('success', 'Booking cancelled.');
    }

    /**
     * PATCH /manager/bookings/{booking}/approve
     */
    public function approve(Booking $booking)
    {
        $this->authorizeFleetManager($booking);

        $this->transitionStatus($booking, 'approved', 'Approved by fleet manager.');

        return back()->with('success', "Booking {$booking->reference} approved.");
    }

    /**
     * PATCH /manager/bookings/{booking}/reject
     */
    public function reject(Booking $booking)
    {
        $this->authorizeFleetManager($booking);

        $this->transitionStatus($booking, 'rejected', 'Rejected by fleet manager.');

        return back()->with('success', "Booking {$booking->reference} rejected.");
    }

    /**
     * A fleet manager may only approve/reject bookings for yachts assigned
     * to them (yacht.manager_id === auth()->id()). Admins bypass this check
     * since the 'manager' route group already allows admin,fleet_manager.
     */
    private function authorizeFleetManager(Booking $booking): void
    {
        $user = auth()->user();

        if ($user->hasRole('admin')) {
            return;
        }

        abort_unless(
            $booking->yacht->manager_id === $user->id,
            403,
            'You are not authorized to manage bookings for this yacht.'
        );
    }

    private function transitionStatus(Booking $booking, string $to, string $note): void
    {
        $from = $booking->status;
        $booking->update(['status' => $to]);
        $booking->statusHistory()->create([
            'changed_by' => auth()->id(),
            'from_status' => $from,
            'to_status' => $to,
            'note' => $note,
        ]);

        ActivityLog::record("booking.{$to}", $booking);

        if ($to === 'cancelled') {
            $booking->user->notify(new BookingCancelled($booking, auth()->id() === $booking->user_id ? 'customer' : 'staff'));
        } else {
            $booking->user->notify(new BookingStatusUpdated($booking));
        }
    }
}
