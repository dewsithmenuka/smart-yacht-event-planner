<?php

namespace App\Notifications;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class BookingStatusUpdated extends Notification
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
            'title' => "Booking {$this->booking->reference} {$this->booking->status}",
            'body' => "Your booking for {$this->booking->yacht->name} is now {$this->booking->status}.",
            'booking_id' => $this->booking->id,
            'url' => route('bookings.index'),
        ];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("Booking {$this->booking->reference} update")
            ->greeting("Hi {$notifiable->name},")
            ->line("Your booking for {$this->booking->yacht->name} is now **{$this->booking->status}**.")
            ->action('View booking', route('bookings.index'))
            ->line('Thanks for choosing Smart Yacht Event Planner.');
    }
}
