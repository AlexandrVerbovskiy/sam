<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Laravel') }}</title>
    <link rel="shortcut icon" href="{{ asset('img/DMC.svg') }}">

    <!-- Fonts -->
    <link rel="dns-prefetch" href="//fonts.gstatic.com">
    <link href="https://fonts.bunny.net/css?family=Nunito" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-KK94CHFLLe+nY2dmCWGMq91rCGa5gtU4mk92HdvYe+M/SXH301p5ILy+dN9+nJOZ" crossorigin="anonymous">
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css">
    <!-- Scripts -->

  <script src="{{ asset('/js/bootstrap.min.js') }}" defer></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
          integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA=="
          crossorigin="anonymous" referrerpolicy="no-referrer" />

{{--    <script src="{{asset("/js/libs/bootstrap.min.js")}}"></script>--}}
{{--    <script src="{{asset("/js/libs/bootstrap.bundle.min.js")}}"></script>--}}

{{--  <script src="{{ asset('/js/bootstrap.min.js') }}" defer></script>--}}
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.2/css/all.min.css"
          integrity="sha512-z3gLpd7yknf1YoNbCzqRKc4qyor8gaKU1qmn+CShxbuBusANI9QpRohGBreCFkKxLhei6S9CQXFEbbKuqLg0DA=="
          crossorigin="anonymous" referrerpolicy="no-referrer" />


    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/js/bootstrap.min.js"
            integrity="sha384-Y4oOpwW3duJdCWv5ly8SCFYWqFDsfob/3GkgExXKV4idmbt98QcxXYs9UoXAB7BZ" crossorigin="anonymous"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/js/bootstrap.bundle.min.js"
            integrity="sha384-ENjdO4Dr2bkBIFxQpeoTz1HIcje39Wm4jDKdf19U8gI4ddQ3GYNS7NTKfAdVQSZe" crossorigin="anonymous"></script>

    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/0.5.0/html2canvas.min.js"></script>

{{--    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2canvas/0.5.0/html2canvas.min.js"></script>--}}

    {{--    @vite(['resources/sass/app.scss', 'resources/js/app.js'])--}}
    <link href="{{asset('css/app.css')}}" rel="stylesheet">
    <link href="{{asset('css/mobile.css')}}" rel="stylesheet">
    <link href="{{asset('css/chart.css')}}" rel="stylesheet">
    <link href="{{asset('css/users.css')}}" rel="stylesheet">
    <link href="{{asset('css/request-blocks.css')}}" rel="stylesheet">
    <link href="{{asset('css/other-pages.css')}}" rel="stylesheet">

{{--    <script src="https://ajax.googleapis.com/ajax/libs/jquery/3.6.4/jquery.min.js"></script>--}}
    <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js"></script>
    <script src="https://code.jquery.com/jquery-1.11.1.min.js"></script>
{{--    <script src="{{ asset('/js/libs/code.jquery.com_jquery-3.6.0.min.js') }}" defer></script>--}}
{{--    <script src="{{ asset('/js/libs/code.jquery.com_ui_1.12.1_jquery-ui.js') }}" defer></script>--}}

{{--    <script src="https://code.jquery.com/ui/1.12.1/jquery-ui.js"></script>--}}

    <script src="{{ asset('/js/main.js') }}" defer></script>

    <script src="{{ asset('/js/dashboard.js') }}" defer></script>
    
{{--    <script src="{{ asset('/js/builder-functions.js') }}" defer></script>--}}
{{--    <script src="{{ asset('/js/builder.js') }}" defer></script>--}}
{{--    <script src="{{ asset('/js/save-builder.js') }}" defer></script>--}}
    @stack('styles')
</head>

<body>
<script>
    let theme = localStorage.getItem('theme');
    if (theme == null || theme == 'true') {
        localStorage.setItem('theme', 'true');
        document.documentElement.setAttribute('theme', 'DARK');
    } else if (theme == 'false') {
        document.documentElement.setAttribute('theme', 'LIGHT');
        localStorage.setItem('theme', 'false');
    }
</script>
    <div id="app">
            @yield('content')
    </div>
</body>
</html>
