<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Client secret</title>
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
<p style="">
    Your client_secret for access to api:
    <br>
    <i>{{ $clientSecret }}</i>
    <br>
</p>
<p>
    Thank you for using Dashboard builder. <br>Best regards,<br>De Meyer Consultancy
</p>
</body>
</html>
