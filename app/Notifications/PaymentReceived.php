<?php

namespace App\Notifications;

use App\Models\Payment;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class PaymentReceived extends Notification
{
    use Queueable;

    public function __construct(public Payment $payment)
    {
    }

    public function via($notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toDatabase($notifiable): array
    {
        return [
            'title' => 'Payment received',
            'body' => "We received your payment of \${$this->payment->amount} for booking {$this->payment->booking->reference}.",
            'booking_id' => $this->payment->booking_id,
            'url' => route('bookings.index'),
        ];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('Payment received')
            ->greeting("Hi {$notifiable->name},")
            ->line("We've received your payment of \${$this->payment->amount}.")
            ->action('View invoice', route('bookings.index'))
            ->line('Fair winds!');
    }
}
