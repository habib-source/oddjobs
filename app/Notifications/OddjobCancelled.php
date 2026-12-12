<?php

namespace App\Notifications;

use App\Models\Oddjob;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class OddjobCancelled extends Notification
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
            ->subject('Job cancelled: '.$this->oddJob->title)
            ->greeting('Hello '.$notifiable->name.',')
            ->line('The job “'.$this->oddJob->title.'” has been cancelled by the client.')
            ->action('View job', route('oddjobs.show', $this->oddJob));
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type' => 'oddjob_cancelled',
            'message' => "Job cancelled: \"{$this->oddJob->title}\"",
            'oddjob_uuid' => $this->oddJob->uuid,
            'url' => route('oddjobs.show', $this->oddJob),
        ];
    }
}
