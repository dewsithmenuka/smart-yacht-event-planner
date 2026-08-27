<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Payment;
use App\Models\User;
use App\Models\Yacht;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * GET /dashboard — role-aware landing page.
     */
    public function index()
    {
        $user = auth()->user();

        return match ($user->role?->slug) {
            'admin' => $this->adminDashboard(),
            'fleet_manager' => $this->managerDashboard($user),
            default => $this->customerDashboard($user),
        };
    }

    private function customerDashboard(User $user)
    {
        return Inertia::render('Dashboard/Customer', [
            'upcomingBookings' => $user->bookings()
                ->with('yacht.coverImage')
                ->whereIn('status', ['pending', 'approved'])
                ->orderBy('start_date')
                ->limit(5)
                ->get(),
            'favoriteYachts' => $user->favoriteYachts()->with('coverImage')->limit(6)->get(),
        ]);
    }

    private function managerDashboard(User $user)
    {
        $bookingIds = Booking::whereHas('yacht', fn ($q) => $q->where('manager_id', $user->id));

        return Inertia::render('Dashboard/Manager', [
            'pendingApprovals' => (clone $bookingIds)->where('status', 'pending')
                ->with(['yacht', 'user'])->latest()->limit(10)->get(),
            'managedYachts' => $user->managedYachts()->withCount('bookings')->get(),
        ]);
    }

    private function adminDashboard()
    {
        return Inertia::render('Dashboard/Admin', [
            'stats' => [
                'totalUsers' => User::count(),
                'totalYachts' => Yacht::count(),
                'totalBookings' => Booking::count(),
                'revenue' => Payment::where('payment_status', 'paid')->sum('amount'),
                'pendingApprovals' => Booking::where('status', 'pending')->count(),
            ],
            'recentBookings' => Booking::with(['user', 'yacht'])->latest()->limit(8)->get(),
        ]);
    }
}
