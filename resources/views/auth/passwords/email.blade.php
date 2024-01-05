@extends('layouts.app')

@section('content')
    <div class="container">
        @if (session('status'))
            <div class="notif-email">
                <div class="alert-success" role="alert">
                    <i class="fa-solid fa-xmark close-notif-email"></i>
                    {{--                            {{ session('status') }}--}}
                    We have sent you an email containing instructions to reset your password.
                    Please check your inbox and follow the provided steps to create a new password.
                    If you don't see the email, please check your spam folder.
                    <span class="text-center">Thank you!</span>
                </div>
            </div>

        @endif
        <div class="big_text">Welcome back!</div>
        <div class="small_text">Need help? Contact our support team.</div>
        <div class="area-eclipses">
            <div class="circle-left"></div>
            <div class="circle-right"></div>
        </div>
        <div class="reset-block">
            <h1 class="reset-label">Recover password</h1>
            <div class="reset-back"  title="back to login">
                <a href="/">
                    <i class="fa-solid fa-arrow-right-to-bracket fa-lg" style="color: #fff"></i>
                </a>
            </div>
            <div class="form-reset">
                <form method="POST" action="{{ route('password.email') }}">
                    @csrf

                    <div class="row mb-3">
{{--                        <label for="email" class="col-md-2 col-form-label text-md-end"></label>--}}

                        <div class="col-md-10 offset-1 reset-field">
                            <input id="email" type="email" class="reset-field field @error('email') is-invalid @enderror"
                                   name="email" value="{{ old('email') }}" required autocomplete="email" autofocus
                                   placeholder="Email">

                            @error('email')
                            <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                            @enderror
                        </div>
                    </div>

                    <div class="row mb-0">
                        <div class="mt-3 col-md-10 offset-1">
                            <button type="submit" class="reg btn sent-btn">
                                {{ __('Send Password Reset Link') }}
                            </button>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    </div>
    {{--        </div>--}}
    {{--    </div>--}}
    {{--</div>--}}
@endsection
