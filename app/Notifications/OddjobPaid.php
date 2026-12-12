<?php

namespace App\Notifications;

use App\Models\Oddjob;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OddjobPaid extends Notification
{
    use Queueable;

    public function __construct(public Oddjob $oddJob)
    {
        //
    }

    /**
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    public function toMail(object $notifiable): MailMessage
    {
        return (new MailMessage)
            ->subject('You have been paid: '.$this->oddJob->title)
            ->greeting('Payday, '.$notifiable->name.'!')
            ->line('The client has marked “'.$this->oddJob->title.'” as paid.')
            ->action('View job', route('oddjobs.show', $this->oddJob));
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'oddjob_paid',
            'message' => "Payment confirmed for: \"{$this->oddJob->title}\"",
            'oddjob_uuid' => $this->oddJob->uuid,
            'url' => route('oddjobs.show', $this->oddJob),
        ];
    }
}
