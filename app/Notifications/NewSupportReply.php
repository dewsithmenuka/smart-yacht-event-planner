<?php

namespace App\Notifications;

use App\Models\SupportTicketReply;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;
use Illuminate\Notifications\Messages\MailMessage;

class NewSupportReply extends Notification
{
    use Queueable;

    public function __construct(public SupportTicketReply $reply)
    {
    }

    public function via($notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toDatabase($notifiable): array
    {
        return [
            'title' => 'New reply on your support ticket',
            'body' => $this->reply->message,
            'ticket_id' => $this->reply->support_ticket_id,
            'url' => route('support.show', $this->reply->support_ticket_id),
        ];
    }

    public function toMail($notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('New reply on your support ticket')
            ->line($this->reply->message)
            ->action('View ticket', route('support.show', $this->reply->support_ticket_id));
    }
}
