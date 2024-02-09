<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Config;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class CustomVerifyEmail extends Notification
{
    use Queueable;

    protected $password;

    /**
     * Create a new notification instance.
     */
    public function __construct($password = null)
    {
        Log::info("3", ['pass' => $password]);
        $this->password = $password;
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail($notifiable)
    {
        $verificationUrl = $this->verificationUrl($notifiable);
        $data = [
            'name' => $notifiable->name,
            'verificationUrl' => $verificationUrl,
            'password' => $this->password
        ];
        return (new MailMessage)
            ->view(
                'verify-mail',
                $data
            )
            ->subject(env("APP_NAME"));
//        if ($this->password) {
//            return (new MailMessage)
//                ->subject('Email Verification for ' . env('app_name'))
//                ->greeting('Dear, ' . $notifiable->name . '!')
//                ->view('verify-mail', ['name' => $notifiable->name, 'verificationUrl' => $verificationUrl])
//                ->line("Admin has added you for " . env('app_name') . ". To verify your email address and activate your account, please click the link below:")
//                ->action("Verified email", $verificationUrl)
//                ->line("Once you've verified your email, you'll be all set to start using our services.")
//                ->line("Your password" . $this->password)
//                ->line("Best regards, " . env('app_name'));
//        } else {
//            return (new MailMessage)
//                ->subject('Email Verification for ' . env('app_name'))
//                ->greeting('Dear, ' . $notifiable->name . '!')
//                ->view('verify-mail', ['name' => $notifiable->name, 'verificationUrl' => $verificationUrl])
//                ->line("Thank you for signing up for " . env('app_name') . ". To verify your email address and activate your account, please click the link below:")
//                ->action("Verified email", $verificationUrl)
//                ->line("Once you've verified your email, you'll be all set to start using our services.")
//                ->line("If you didn't request this registration, please ignore this email.")
//                ->line("Best regards, " . env('app_name'));
//        }
    }

    protected function verificationUrl($notifiable)
    {
        return URL::temporarySignedRoute(
            'verification.verify',
            Carbon::now()->addMinutes(Config::get('auth.verification.expire', 60)),
            [
                'id' => $notifiable->getKey(),
                'hash' => sha1($notifiable->getEmailForVerification()),
            ]
        );
    }


    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
