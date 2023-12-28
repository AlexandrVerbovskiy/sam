<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<title>{{ config('app.name') }}</title>
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<style>
@media only screen and (max-width: 600px) {
.inner-body {
width: 100% !important;
}

.footer {
width: 100% !important;
}
}

@media only screen and (max-width: 500px) {
.button {
width: 100% !important;
}
}
</style>
</head>
<body style="color: #434343 !important;
    height: 100%;
    line-height: 1 !important;
    margin: 0;
    padding: 0px 40px !important;
    width: 100%!important;
    background-color: #f9f9fa;">
<div>
    {{ $header ?? '' }}
    <!-- Email Body -->
</div>
<div>
    {{ Illuminate\Mail\Markdown::parse($slot) }}
    {{ $subcopy ?? '' }}
</div>
<div>

    {{ $footer ?? '' }}
</div>
</body>
</html>
