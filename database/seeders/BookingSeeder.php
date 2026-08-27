<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\User;
use App\Models\Yacht;
use Illuminate\Database\Seeder;

/**
 * Optional: seeds a few sample bookings so Bookings/Index, the Manager
 * approve/reject dashboard, and the Admin stats dashboard have data to show
 * out of the box. Depends on CustomerSeeder and YachtSeeder having run first.
 */
class BookingSeeder extends Seeder
{
    public function run(): void
    {
        $customers = User::whereHas('role', fn ($q) => $q->where('slug', 'customer'))->get();
        $yachts = Yacht::all();

        if ($customers->isEmpty() || $yachts->isEmpty()) {
            $this->command?->warn('BookingSeeder: run CustomerSeeder and YachtSeeder first.');

            return;
        }

        $bookings = [
            ['days_from_now' => 10, 'nights' => 1, 'guests' => 6, 'status' => 'approved', 'event_type' => 'birthday'],
            ['days_from_now' => 25, 'nights' => 2, 'guests' => 15, 'status' => 'pending', 'event_type' => 'corporate'],
            ['days_from_now' => -15, 'nights' => 1, 'guests' => 8, 'status' => 'completed', 'event_type' => 'anniversary'],
            ['days_from_now' => -5, 'nights' => 1, 'guests' => 4, 'status' => 'cancelled', 'event_type' => 'birthday'],
        ];

        foreach ($bookings as $i => $b) {
            $customer = $customers[$i % $customers->count()];
            $yacht = $yachts[$i % $yachts->count()];
            $start = now()->addDays($b['days_from_now'])->startOfDay();
            $end = $start->copy()->addDays($b['nights'] - 1);

            Booking::firstOrCreate(
                [
                    'user_id' => $customer->id,
                    'yacht_id' => $yacht->id,
                    'start_date' => $start->toDateString(),
                ],
                [
                    'end_date' => $end->toDateString(),
                    'start_time' => '10:00',
                    'end_time' => '18:00',
                    'guest_count' => $b['guests'],
                    'event_type' => $b['event_type'],
                    'special_requests' => null,
                    'total_price' => $yacht->daily_price * $b['nights'],
                    'status' => $b['status'],
                ]
            );
        }
    }
}
