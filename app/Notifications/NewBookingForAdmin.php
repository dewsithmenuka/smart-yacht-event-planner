<?php

namespace App\Notifications;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

/**
 * Admin Notification — sent to every administrator whenever a customer
 * submits a new booking, so admins/fleet managers know a request is
 * waiting for review even before they open the dashboard.
 */
class NewBookingForAdmin extends Notification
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
            'title' => "New booking {$this->booking->reference}",
            'body' => "{$this->booking->user->name} requested {$this->booking->yacht->name} for {$this->booking->start_date->toDateString()} → {$this->booking->end_date->toDateString()}.",
            'booking_id' => $this->booking->id,
            'url' => route('dashboard'),
        ];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("New booking request: {$this->booking->reference}")
            ->greeting("Hi {$notifiable->name},")
            ->line("{$this->booking->user->name} just submitted a new booking request.")
            ->line("Yacht: {$this->booking->yacht->name}")
            ->line("Dates: {$this->booking->start_date->toFormattedDateString()} → {$this->booking->end_date->toFormattedDateString()}")
            ->line("Guests: {$this->booking->guest_count}")
            ->action('Review in dashboard', route('dashboard'))
            ->line('It is awaiting fleet-manager approval.');
    }
}
