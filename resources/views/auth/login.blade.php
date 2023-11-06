@extends('layouts.app')

@section('content')
    <div class="container">
        <div class="big_text">Welcome back!</div>
        <div class="small_text">Need help? Contact our support team.</div>
        <div class="area-eclipses">
            <div class="circle-left"></div>
            <div class="circle-right"></div>
        </div>
        <div class="auth-block">
            <div class="mt-4 login-title-wrapper">
                <a href="{{route("login")}}" class="sgn text-decoration-none">Sign In</a>
                <a href="{{route("register")}}" class="register text-decoration-none">Register</a>
            </div>
            <div class="line_sgn"></div>
            <div class="form">
                @if(session('message'))
                    <div class="alert alert-danger">
                        {{ session('message') }}
                    </div>
                @endif
                <form method="POST" action="{{ route('login') }}">
                    @csrf

                    <div class="row mb-3">
{{--                        <label for="email" class="col-md-2 col-form-label text-md-end"></label>--}}

                        <div class="col-md-10 input-wrapper-reg" style="display: flex; margin: auto;
                            flex-direction: column; align-items: center;">
                            <input id="email" type="email" class="field  @error('email') is-invalid @enderror"
                                   name="email" value="{{ old('email') }}" required autocomplete="email" autofocus
                                   placeholder="Email">

                            @error('email')
                            <span class="invalid-feedback" role="alert">
                                                <strong>{{ $message }}</strong>
                                            </span>
                            @enderror
                        </div>
                    </div>

                    <div class="row mb-3">
{{--                        <label for="password" class="col-md-2 col-form-label text-md-end"></label>--}}

                        <div class="col-md-10 input-wrapper-reg" style="display: flex; margin: auto; flex-direction: column; align-items: center;">
                            <input id="password" type="password"
                                   class="field  @error('password') is-invalid @enderror" name="password" required
                                   autocomplete="current-password" placeholder="Password">

                            @error('password')
                            <span class="invalid-feedback" role="alert">
                                                <strong>{{ $message }}</strong>
                                            </span>
                            @enderror
                        </div>
                    </div>

                    <div class="row mb-0">
                        <div class="col-md-4 offset-6">
                            @if (Route::has('password.request'))
                                <a class="forgot text-decoration-none" href="{{ route('password.request') }}">
                                    {{ __('Recover Password?') }}
                                </a>
                            @endif
                        </div>
                    </div>
                    <div class="row mb-0">
                        <div class="col-md-10" style="display: flex; margin: auto; margin-top: 20px; align-items: center; justify-content: center;">
                            <button type="submit" class="login btn btn-primary">
                                {{ __('Sign in') }}
                            </button>
                        </div>
                    </div>
                    <div class="row mt-2">
                        <div class="col-md-10 mt-2 mb-2" style="display: flex; margin: auto; flex-direction: column">
                            <div class="or">OR</div>
                        </div>
                    </div>
                    <div class="row mb-0">
                        <div class="col-md-10" style="display: flex; margin: auto; align-items: center; justify-content: center;">
                            <a href="{{route("google")}}"
                               class="social-button" id="google-connect" >
                                {{ __('Sign up with google') }}
                            </a>
                        </div>
                    </div>
                </form>
            </div>
            {{--    <div class="row justify-content-center">--}}
            {{--        <div class="col-md-8">--}}
            {{--            <div class="card">--}}
            {{--                <div class="card-header">{{ __('Login') }}</div>--}}

            {{--                <div class="card-body">--}}
            {{--                    <form method="POST" action="{{ route('login') }}">--}}
            {{--                        @csrf--}}

            {{--                        <div class="row mb-3">--}}
            {{--                            <label for="email" class="col-md-4 col-form-label text-md-end">{{ __('Email Address') }}</label>--}}

            {{--                            <div class="col-md-6">--}}
            {{--                                <input id="email" type="email" class="form-control @error('email') is-invalid @enderror" name="email" value="{{ old('email') }}" required autocomplete="email" autofocus>--}}

            {{--                                @error('email')--}}
            {{--                                    <span class="invalid-feedback" role="alert">--}}
            {{--                                        <strong>{{ $message }}</strong>--}}
            {{--                                    </span>--}}
            {{--                                @enderror--}}
            {{--                            </div>--}}
            {{--                        </div>--}}

            {{--                        <div class="row mb-3">--}}
            {{--                            <label for="password" class="col-md-4 col-form-label text-md-end">{{ __('Password') }}</label>--}}

            {{--                            <div class="col-md-6">--}}
            {{--                                <input id="password" type="password" class="form-control @error('password') is-invalid @enderror" name="password" required autocomplete="current-password">--}}

            {{--                                @error('password')--}}
            {{--                                    <span class="invalid-feedback" role="alert">--}}
            {{--                                        <strong>{{ $message }}</strong>--}}
            {{--                                    </span>--}}
            {{--                                @enderror--}}
            {{--                            </div>--}}
            {{--                        </div>--}}

            {{--                        <div class="row mb-3">--}}
            {{--                            <div class="col-md-6 offset-md-4">--}}
            {{--                                <div class="form-check">--}}
            {{--                                    <input class="form-check-input" type="checkbox" name="remember" id="remember" {{ old('remember') ? 'checked' : '' }}>--}}

            {{--                                    <label class="form-check-label" for="remember">--}}
            {{--                                        {{ __('Remember Me') }}--}}
            {{--                                    </label>--}}
            {{--                                </div>--}}
            {{--                            </div>--}}
            {{--                        </div>--}}

            {{--                        <div class="row mb-0">--}}
            {{--                            <div class="col-md-8 offset-md-4">--}}
            {{--                                <button type="submit" class="btn btn-primary">--}}
            {{--                                    {{ __('Login') }}--}}
            {{--                                </button>--}}

            {{--                                @if (Route::has('password.request'))--}}
            {{--                                    <a class="btn btn-link" href="{{ route('password.request') }}">--}}
            {{--                                        {{ __('Forgot Your Password?') }}--}}
            {{--                                    </a>--}}
            {{--                                @endif--}}
            {{--                            </div>--}}
            {{--                        </div>--}}
            {{--                        <div class="row mb-0">--}}
            {{--                            <div class="col-md-8 offset-md-4">--}}
            {{--                                <a href="{{route("google")}}" class="btn btn-success">Google</a>--}}
            {{--                            </div>--}}
            {{--                        </div>--}}
            {{--                    </form>--}}
            {{--                </div>--}}
            {{--            </div>--}}
            {{--        </div>--}}
            {{--    </div>--}}
        </div>
@endsection
