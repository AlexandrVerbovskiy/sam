<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email</title>
    <style>
        p, h3 {
            font-family: "Arial", sans-serif;
            font-size: 14px;
            color: #41444a;
            line-height: 1.5;
        }
    </style>
</head>
<body>
<img src="{{ asset('img/logo.png') }}" alt="Image" style="display: flex; margin: 10px auto 15px auto; width: 30%">
<h3>
    Dear, {{ $name }}!
</h3>
<p style="">
    @if($password)
        Admin has added you for {{ env('APP_NAME') }}.
    @else
        Thank you for signing up for  {{ env('APP_NAME') }}.
    @endif
    <br>
    To verify your email address and activate your account,
    please click the link below:
    <a href="{{ $verificationUrl }}" style="color: #2a4783 !important;  text-decoration: none !important;">
        Verified email
    </a>
    <br>
    Once you've verified your email, you'll be all set to start using our services.
    <br>
    @if($password)
        Your password: {{$password}}
    @else
        If you didn't request this registration, please ignore this email.
    @endif
    <br>

</p>
<p>
    Thank you for using Dashboard builder. <br>Best regards,<br>De Meyer Consultancy
</p>
</body>
</html>
