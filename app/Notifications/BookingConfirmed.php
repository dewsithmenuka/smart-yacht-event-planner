<?php

namespace App\Notifications;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

/**
 * Booking Confirmation — sent to the customer as soon as they submit a
 * booking request. This confirms *receipt* of the request (still "pending"
 * fleet-manager approval); BookingStatusUpdated later tells them once it's
 * approved/rejected.
 */
class BookingConfirmed extends Notification
{
    use Queueable;

    public function __construct(public Booking $booking)
    {
    }

    public function via($notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toDatabase($notifiable): array
    {
        return [
            'title' => "Booking {$this->booking->reference} received",
            'body' => "We've received your booking request for {$this->booking->yacht->name}. You'll be notified once the fleet manager reviews it.",
            'booking_id' => $this->booking->id,
            'url' => route('bookings.show', $this->booking),
        ];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("Booking {$this->booking->reference} confirmed")
            ->greeting("Hi {$notifiable->name},")
            ->line("Thanks for booking **{$this->booking->yacht->name}**! Here's a quick summary:")
            ->line("Reference: {$this->booking->reference}")
            ->line("Dates: {$this->booking->start_date->toFormattedDateString()} → {$this->booking->end_date->toFormattedDateString()}")
            ->line("Total: \${$this->booking->total_price}")
            ->action('View booking', route('bookings.show', $this->booking))
            ->line('Your booking is now awaiting fleet-manager approval — we\'ll email you as soon as it\'s reviewed.');
    }
}
