<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email</title>
    <style>
        p, h3 {
            font-family: "Arial",sans-serif;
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
    Thank you for signing up for  {{ env('APP_NAME') }}.
    <br>
    We have received a request to reset your password for your account on {{ env('APP_NAME') }}.
    To complete the password reset process, please click on the following link:
    <a href="{{$resetUrl}}"  style="color: #2a4783 !important;  text-decoration: none !important;">
        Password Reset Link
    </a>
    <br>
    If you did not request a password reset, please ignore this email. Your account security is important to us.
    <br>
    Once you click the link above, you will be directed to a page where you can create a new password for your account.
    Please make sure to choose a strong and secure password to keep your account safe.
    <br>

</p>
<p>
    Thank you for using {{ env('APP_NAME') }}.
    <br>
    Best regards, <br> {{ env('APP_NAME') }}
</p>
</body>
</html>
