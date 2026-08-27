<?php

namespace App\Http\Controllers;

use App\Models\ActivityLog;
use App\Models\SupportTicket;
use App\Notifications\NewSupportReply;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SupportTicketController extends Controller
{
    /**
     * GET /support — customer sees their own tickets, managers/admins see everything.
     */
    public function index()
    {
        $user = auth()->user();

        $query = SupportTicket::with(['user', 'booking.yacht'])->latest();

        if (! in_array($user->role?->slug, ['admin', 'fleet_manager'], true)) {
            $query->where('user_id', $user->id);
        }

        return Inertia::render('Support/Index', ['tickets' => $query->paginate(12)]);
    }

    public function create()
    {
        return Inertia::render('Support/Create', [
            'bookings' => auth()->user()->bookings()->latest()->limit(20)->get(['id', 'reference']),
        ]);
    }

    /**
     * POST /support
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'subject' => ['required', 'string', 'max:255'],
            'message' => ['required', 'string', 'max:4000'],
            'booking_id' => ['nullable', 'exists:bookings,id'],
        ]);

        $ticket = SupportTicket::create($data + [
            'user_id' => auth()->id(),
            'reference' => 'TCK-' . strtoupper(uniqid()),
        ]);

        ActivityLog::record('support.created', $ticket);

        return redirect()->route('support.show', $ticket)->with('success', 'Ticket submitted — our team will reply shortly.');
    }

    /**
     * GET /support/{ticket}
     */
    public function show(SupportTicket $ticket)
    {
        $this->authorizeAccess($ticket);

        return Inertia::render('Support/Show', ['ticket' => $ticket->load(['replies.user', 'user'])]);
    }

    /**
     * POST /support/{ticket}/replies
     */
    public function reply(Request $request, SupportTicket $ticket)
    {
        $this->authorizeAccess($ticket);

        $data = $request->validate([
            'message' => ['required', 'string', 'max:4000'],
            'attachment' => ['nullable', 'file', 'mimes:jpg,jpeg,png,webp,pdf,doc,docx', 'max:20480'],
        ]);

        $path = $request->hasFile('attachment')
            ? $request->file('attachment')->store('support-attachments', 'public')
            : null;

        $reply = $ticket->replies()->create([
            'user_id' => auth()->id(),
            'message' => $data['message'],
            'attachment_path' => $path,
        ]);

        // If staff replied, notify the customer; if the customer replied, bump status back to in_progress.
        if (auth()->user()->hasRole('admin') || auth()->user()->hasRole('fleet_manager')) {
            $ticket->user->notify(new NewSupportReply($reply));
            $ticket->update(['status' => 'in_progress']);
        }

        return back()->with('success', 'Reply sent.');
    }

    /**
     * PATCH /support/{ticket}/close
     */
    public function close(SupportTicket $ticket)
    {
        $this->authorizeAccess($ticket);
        $ticket->update(['status' => 'closed']);

        return back()->with('success', "Ticket {$ticket->reference} closed.");
    }

    private function authorizeAccess(SupportTicket $ticket): void
    {
        $user = auth()->user();
        abort_unless(
            $ticket->user_id === $user->id || in_array($user->role?->slug, ['admin', 'fleet_manager'], true),
            403
        );
    }
}
