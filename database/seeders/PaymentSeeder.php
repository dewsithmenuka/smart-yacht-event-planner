<?php

namespace Database\Seeders;

use App\Models\Booking;
use App\Models\Payment;
use Illuminate\Database\Seeder;

/**
 * Optional: seeds a payment for each approved/completed booking so
 * Payments/History and the invoice flow have data to show out of the box.
 * Depends on BookingSeeder having run first.
 */
class PaymentSeeder extends Seeder
{
    public function run(): void
    {
        $payable = Booking::whereIn('status', ['approved', 'completed'])->get();

        if ($payable->isEmpty()) {
            $this->command?->warn('PaymentSeeder: run BookingSeeder first (no approved/completed bookings found).');

            return;
        }

        foreach ($payable as $booking) {
            $payment = Payment::firstOrCreate(
                ['booking_id' => $booking->id],
                [
                    'user_id' => $booking->user_id,
                    'amount' => $booking->total_price,
                    'currency' => 'USD',
                    'payment_method' => 'card',
                    'payment_status' => 'paid',
                ]
            );

            if ($payment->wasRecentlyCreated) {
                $booking->forceFill([
                    'is_paid' => true,
                    'paid_at' => $booking->updated_at,
                ])->saveQuietly();
            }
        }
    }
}
