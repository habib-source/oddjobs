<?php

namespace App\Notifications;

use App\Models\OddjobApplication;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ApplicationAccepted extends Notification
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
        $job = $this->application->oddJob->loadMissing('client');
        $client = $job->client;

        return (new MailMessage)
            ->subject('Your application was accepted: '.$job->title)
            ->greeting('Congratulations, '.$notifiable->name.'!')
            ->line('Your application for “'.$job->title.'” has been accepted.')
            ->line('Client: '.$client->name)
            ->line('Client email: '.$client->email)
            ->line('Client phone: '.($client->phone ?: 'Not provided'))
            ->action('View job details', route('oddjobs.show', $job))
            ->line('Please contact the client to coordinate the work.');
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            'type'        => 'application_accepted',
            'message'     => "You got the job: \"{$this->application->oddJob->title}\"",
            'oddjob_uuid' => $this->application->oddJob->uuid,
            'url'         => route('oddjobs.show', $this->application->oddJob),
        ];
    }
}
