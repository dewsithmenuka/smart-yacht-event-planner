<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Booking;
use App\Models\Marina;
use App\Models\Payment;
use App\Models\User;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Symfony\Component\HttpFoundation\StreamedResponse;

/**
 * Reports Module.
 *
 * Four reports: Booking, Revenue, Customer, Marina — each with its own
 * screen and a CSV export (native .xlsx isn't wired up; the CSV opens
 * cleanly in Excel/Sheets, see the README for how to swap in a real
 * xlsx writer later).
 */
class ReportController extends Controller
{
    /**
     * GET /admin/reports — summary screen with export buttons (PDF / CSV).
     */
    public function index(Request $request)
    {
        $range = $this->range($request);

        return Inertia::render('Admin/Reports/Index', [
            'summary' => [
                'bookings' => Booking::whereBetween('created_at', $range)->count(),
                'revenue' => Payment::where('payment_status', 'paid')->whereBetween('created_at', $range)->sum('amount'),
                'topYachts' => Booking::select('yacht_id', DB::raw('count(*) as bookings_count'))
                    ->whereBetween('created_at', $range)
                    ->groupBy('yacht_id')
                    ->orderByDesc('bookings_count')
                    ->with('yacht:id,name')
                    ->limit(5)
                    ->get(),
            ],
            'filters' => $request->only(['from', 'to']),
        ]);
    }

    /**
     * GET /admin/reports/bookings.csv — Booking Report export.
     */
    public function exportBookingsCsv(): StreamedResponse
    {
        $bookings = Booking::with(['user', 'yacht'])->latest()->get();

        return $this->csv('bookings-report.csv', ['Reference', 'Customer', 'Yacht', 'Start', 'End', 'Guests', 'Total', 'Status'],
            $bookings->map(fn ($b) => [
                $b->reference, $b->user->name, $b->yacht->name,
                $b->start_date->toDateString(), $b->end_date->toDateString(),
                $b->guest_count, $b->total_price, $b->status,
            ]));
    }

    /**
     * GET /admin/reports/bookings.pdf — Booking Report PDF export.
     */
    public function exportBookingsPdf()
    {
        $bookings = Booking::with(['user', 'yacht'])->latest()->limit(200)->get();

        $pdf = Pdf::loadView('reports.bookings-pdf', ['bookings' => $bookings]);

        return $pdf->download('bookings-report.pdf');
    }

    /**
     * GET /admin/reports/revenue — Revenue Report: paid amounts grouped by month,
     * plus totals for the selected range.
     */
    public function revenue(Request $request)
    {
        $range = $this->range($request);

        $byMonth = Payment::selectRaw("DATE_FORMAT(created_at, '%Y-%m') as month, SUM(amount) as total, COUNT(*) as payments_count")
            ->where('payment_status', 'paid')
            ->whereBetween('created_at', $range)
            ->groupBy('month')
            ->orderBy('month')
            ->get();

        $paid = Payment::where('payment_status', 'paid')->whereBetween('created_at', $range);

        return Inertia::render('Admin/Reports/Revenue', [
            'byMonth' => $byMonth,
            'totals' => [
                'revenue' => (clone $paid)->sum('amount'),
                'payments' => (clone $paid)->count(),
                'averageOrderValue' => round((clone $paid)->avg('amount') ?? 0, 2),
            ],
            'filters' => $request->only(['from', 'to']),
        ]);
    }

    /**
     * GET /admin/reports/revenue.csv — Revenue Report export.
     */
    public function exportRevenueCsv(): StreamedResponse
    {
        $payments = Payment::with('booking.yacht')->where('payment_status', 'paid')->latest()->get();

        return $this->csv('revenue-report.csv', ['Transaction', 'Date', 'Customer', 'Yacht', 'Amount', 'Method', 'Status'],
            $payments->map(fn ($p) => [
                $p->transaction_id, $p->created_at->toDateString(), $p->user->name,
                $p->booking?->yacht?->name, $p->amount, $p->payment_method, $p->payment_status,
            ]));
    }

    /**
     * GET /admin/reports/customers — Customer Report: booking count, total
     * spend, and last activity per customer.
     */
    public function customers(Request $request)
    {
        $customers = User::whereHas('role', fn ($q) => $q->where('slug', 'customer'))
            ->withCount('bookings')
            ->withSum(['payments as total_spent' => fn ($q) => $q->where('payment_status', 'paid')], 'amount')
            ->when($request->filled('q'), function ($q) use ($request) {
                $term = $request->string('q');
                $q->where(fn ($w) => $w->where('name', 'like', "%{$term}%")->orWhere('email', 'like', "%{$term}%"));
            })
            ->orderByDesc('bookings_count')
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('Admin/Reports/Customers', [
            'customers' => $customers,
            'filters' => $request->only('q'),
        ]);
    }

    /**
     * GET /admin/reports/customers.csv — Customer Report export.
     */
    public function exportCustomersCsv(): StreamedResponse
    {
        $customers = User::whereHas('role', fn ($q) => $q->where('slug', 'customer'))
            ->withCount('bookings')
            ->withSum(['payments as total_spent' => fn ($q) => $q->where('payment_status', 'paid')], 'amount')
            ->orderByDesc('bookings_count')
            ->get();

        return $this->csv('customer-report.csv', ['Name', 'Email', 'Phone', 'Bookings', 'Total Spent', 'Joined'],
            $customers->map(fn ($c) => [
                $c->name, $c->email, $c->phone, $c->bookings_count,
                $c->total_spent ?? 0, $c->created_at->toDateString(),
            ]));
    }

    /**
     * GET /admin/reports/marinas — Marina Report: yachts, bookings, and
     * revenue generated per marina.
     */
    public function marinas(Request $request)
    {
        $marinas = Marina::withCount('yachts')
            ->get()
            ->map(function ($marina) {
                $marina->bookings_count = Booking::whereHas('yacht', fn ($q) => $q->where('marina_id', $marina->id))->count();
                $marina->revenue = Payment::where('payment_status', 'paid')
                    ->whereHas('booking.yacht', fn ($q) => $q->where('marina_id', $marina->id))
                    ->sum('amount');

                return $marina;
            })
            ->sortByDesc('revenue')
            ->values();

        return Inertia::render('Admin/Reports/Marinas', ['marinas' => $marinas]);
    }

    /**
     * GET /admin/reports/marinas.csv — Marina Report export.
     */
    public function exportMarinasCsv(): StreamedResponse
    {
        $marinas = Marina::withCount('yachts')->get()->map(function ($marina) {
            $marina->bookings_count = Booking::whereHas('yacht', fn ($q) => $q->where('marina_id', $marina->id))->count();
            $marina->revenue = Payment::where('payment_status', 'paid')
                ->whereHas('booking.yacht', fn ($q) => $q->where('marina_id', $marina->id))
                ->sum('amount');

            return $marina;
        });

        return $this->csv('marina-report.csv', ['Marina', 'City', 'Yachts', 'Bookings', 'Revenue'],
            $marinas->map(fn ($m) => [$m->name, $m->city, $m->yachts_count, $m->bookings_count, $m->revenue]));
    }

    /**
     * Shared date-range helper: defaults to the last 30 days.
     */
    private function range(Request $request): array
    {
        return [
            $request->date('from') ?? now()->subDays(30),
            $request->date('to') ?? now(),
        ];
    }

    /**
     * Shared CSV streamer used by every export method above.
     */
    private function csv(string $filename, array $header, $rows): StreamedResponse
    {
        return response()->streamDownload(function () use ($header, $rows) {
            $handle = fopen('php://output', 'w');
            fputcsv($handle, $header);

            foreach ($rows as $row) {
                fputcsv($handle, $row);
            }

            fclose($handle);
        }, $filename, ['Content-Type' => 'text/csv']);
    }
}
