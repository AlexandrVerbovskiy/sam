<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class ClientSecretMail extends Mailable
{
    use Queueable, SerializesModels;

    public $clientSecret;

    public function __construct($clientSecret)
    {
        $this->clientSecret = $clientSecret;
    }

    public function build()
    {
        return $this->view('email-clientSecret')
            ->with([
                'clientSecret' => $this->clientSecret,
            ]);
    }
}
