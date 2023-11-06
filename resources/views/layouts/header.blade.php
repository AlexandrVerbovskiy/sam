<!doctype html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <!-- CSRF Token -->
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Laravel') }}</title>

    <!-- Fonts -->
    <link rel="dns-prefetch" href="//fonts.gstatic.com">
    <link href="https://fonts.bunny.net/css?family=Nunito" rel="stylesheet">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/css/bootstrap.min.css"
          rel="stylesheet" integrity="sha384-KK94CHFLLe+nY2dmCWGMq91rCGa5gtU4mk92HdvYe+M/SXH301p5ILy+dN9+nJOZ" crossorigin="anonymous">


    <link rel="stylesheet" href="{{asset("plugins/bootstrap/css/bootstrap.min.css")}}">

    <script src="{{asset("plugins/jquery/jquery.min.js")}}"></script>
    <script src="{{asset("plugins/bootstrap/js/bootstrap.bundle.min.js")}}"></script>



    <!-- Scripts -->

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/js/bootstrap.bundle.min.js"
            integrity="sha384-ENjdO4Dr2bkBIFxQpeoTz1HIcje39Wm4jDKdf19U8gI4ddQ3GYNS7NTKfAdVQSZe" crossorigin="anonymous"></script>
    <script src="{{ asset('/js/libs/html2canvas.min.js') }}" defer></script>

    <link href="{{asset('css/app.css')}}" rel="stylesheet">
    <link href="{{asset('css/mobile.css')}}" rel="stylesheet">
    <link href="{{asset('css/users.css')}}" rel="stylesheet">
    <link href="{{asset('css/table.css')}}" rel="stylesheet">
    <link href="{{asset('css/dashboard.css')}}" rel="stylesheet">
    <link href="{{asset('css/builder.css')}}" rel="stylesheet">
    <link href="{{asset('css/request-blocks.css')}}" rel="stylesheet">
{{--    <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js"></script>--}}
{{--    <script src="https://code.jquery.com/jquery-1.11.1.min.js"></script>--}}

{{--    <script src="https://code.jquery.com/ui/1.11.1/jquery-ui.min.js"></script>--}}

    <script src="{{ asset('/js/dashboard.js') }}" defer></script>
    <script src="{{ asset('/js/libs/code.jquery.com_jquery-3.6.0.min.js') }}" defer></script>
    <script src="{{ asset('/js/libs/code.jquery.com_ui_1.12.1_jquery-ui.js') }}" defer></script>
    <script src="{{ asset('/js/libs/all.min.js') }}" defer></script>
    <script src="{{ asset('/js/libs/spectrum.min.js') }}" defer></script>
{{--    <script src="https://code.jquery.com/jquery-3.6.0.min.js"></script>--}}
{{--    <script src="https://code.jquery.com/ui/1.13.0/jquery-ui.min.js"></script>--}}
    <link rel="stylesheet" href="https://code.jquery.com/ui/1.13.0/themes/base/jquery-ui.css">
    <link href="{{asset('css/libs/spectrum.min.css')}}" rel="stylesheet">
    <link href="{{asset('css/libs/all.min.css')}}" rel="stylesheet">
    <script src="{{ asset('/js/card-elem.js') }}" defer></script>
    <script src="{{ asset('/js/dashboard.js') }}" defer></script>
    <script src="{{ asset('/js/builder-functions.js') }}" defer></script>
    <script src="{{ asset('/js/chart-function.js') }}" defer></script>
    <script src="{{ asset('/js/image-function.js') }}" defer></script>
    <script src="{{ asset('/js/table-function.js') }}" defer></script>
    <script src="{{ asset('/js/builder.js') }}" defer></script>
    <script src="{{ asset('/js/text-button-editor.js') }}" defer></script>
    <script src="{{ asset('/js/save-builder.js') }}" defer></script>
    <script src="{{ asset('/js/libs/chartJS.js') }}" defer></script>
    <script src="{{ asset('/js/download-files.js') }}" defer></script>

    <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2 " defer></script>

{{--    <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>--}}
{{--    <script src="https://cdn.jsdelivr.net/npm/chartjs-plugin-datalabels@2.0.0"></script>--}}
    <script src="{{ asset('/js/chart-elem.js') }}" defer></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jszip/3.1.5/jszip.min.js"></script>

    @stack('styles')
    @stack('scripts')
</head>

<body>
<div id="app">
    <div class="area-eclipses">
        <div class="circle-left"></div>
        <div class="circle-right" style="bottom:0"></div>
    </div>
    <nav class="navbar navbar-expand-md shadow-sm" style="background: #2e2e2e4d">
        <div class="container-nav">
            <a class="navbar-brand" href="{{ url('/') }}">
                {{ config('app.name', 'Laravel') }}
            </a>
            <div>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="{{ __('Toggle navigation') }}">
                    <span class="navbar-toggler-icon"></span>
                </button>

                <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <!-- Left Side Of Navbar -->
                    <ul class="navbar-nav me-auto">

                    </ul>

                    <!-- Right Side Of Navbar -->
                    <ul class="navbar-nav ms-auto">
                        <!-- Authentication Links -->

                        <li class="nav-item dropdown">
                            <a id="navbarDropdown" class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" v-pre>
                                {{ Auth::user()->name }}
                            </a>

                            <div class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown"
                                 style="position:absolute;
                                             background: #2E2E2E;
                                             border: 1px solid #fff;z-index: 9999;">

                                <a class="dropdown-item" href="/cabinet/{{ Auth::user()->id }}">
                                    My companies
                                </a>

{{--                                <a class="dropdown-item" href="/dashboard">--}}
{{--                                    Companies Blocks--}}
{{--                                </a>--}}

                                <a class="dropdown-item" href="/companies">
                                    All companies
                                </a>
                                <a class="dropdown-item" href="/builder">
                                    Builder
                                </a>
                                <a class="dropdown-item" href="/my_builder">
                                    Available Dashboards
                                </a>
                                <div>
                                    <a class="dropdown-item" href="{{ route('logout') }}"
                                       onclick="event.preventDefault();
                                                     document.getElementById('logout-form').submit();">
                                        {{ __('Logout') }}
                                    </a>

                                    <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
                                        @csrf
                                    </form>
                                </div>

                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </nav>
    <section class="content-header">
        <div class="container-fluid">
            <div class="row mb-2">
                <div class="col-sm-12">
                    <h1 class="title-form">@yield('title')</h1>
                </div>
            </div>
        </div>
    </section>
    @yield('content')
</div>
</body>
</html>

