<?php

namespace App\Notifications;

use App\Models\Booking;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

/**
 * Booking Cancelled Notification — sent to the customer whenever a booking
 * ends up in the "cancelled" state, whether they cancelled it themselves or
 * a fleet manager/admin cancelled it on their behalf.
 */
class BookingCancelled extends Notification
{
    use Queueable;

    public function __construct(public Booking $booking, public string $cancelledBy = 'customer')
    {
    }

    public function via($notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toDatabase($notifiable): array
    {
        return [
            'title' => "Booking {$this->booking->reference} cancelled",
            'body' => "Your booking for {$this->booking->yacht->name} has been cancelled.",
            'booking_id' => $this->booking->id,
            'url' => route('bookings.show', $this->booking),
        ];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject("Booking {$this->booking->reference} cancelled")
            ->greeting("Hi {$notifiable->name},")
            ->line("Your booking for **{$this->booking->yacht->name}** ({$this->booking->reference}) has been cancelled.")
            ->when($this->booking->is_paid, fn ($mail) => $mail->line('If a payment was already made, our team will follow up about a refund.'))
            ->action('View booking', route('bookings.show', $this->booking))
            ->line('If this was a mistake, feel free to submit a new booking any time.');
    }
}
