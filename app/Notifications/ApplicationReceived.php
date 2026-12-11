<?php

namespace App\Notifications;

use App\Models\OddjobApplication;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ApplicationReceived extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct(public OddjobApplication $application)
    {
        //
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['database', 'mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $application = $this->application->loadMissing(['user', 'oddJob']);
        return (new MailMessage)
            ->subject('New application for '.$application->oddJob->title)
            ->greeting('You have a new application, '.$notifiable->name.'.')
            ->line($application->user->name.' applied for “'.$application->oddJob->title.'”.')
            ->line($application->message)
            ->action('Review application', route('oddjobs.show', $application->oddJob))
            ->line('Sign in to accept or reject this application.');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type'           => 'application_received',
            'message'        => "{$this->application->user->name} applied to \"{$this->application->oddJob->title}\"",
            'oddjob_uuid'    => $this->application->oddJob->uuid,
            'application_id' => $this->application->getKey(),
            'url'            => route('oddjobs.show', $this->application->oddJob),
        ];
    }
}
