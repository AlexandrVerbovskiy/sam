@extends('layouts.app')

@section('content')
    <div class="container">
        {{--    <div class="row justify-content-center">--}}
        {{--        <div class="col-md-8">--}}
        {{--            <div class="card">--}}
        {{--                <div class="card-header">{{ __('Reset Password') }}</div>--}}

        {{--                <div class="card-body">--}}
        <div class="big_text">Welcome back!</div>
        <div class="small_text">Need help? Contact our support team.</div>
        <div class="area-eclipses">
            <div class="circle-left"></div>
            <div class="circle-right"></div>
        </div>
        <div class="recover-block">

            <h1 class="reset-label">Recover password</h1>
            <div class="form">
                <form method="POST" class="reg-form" action="{{ route('password.update') }}">
                    @csrf

                    <input type="hidden" name="token" value="{{ $token }}">
                    <input type="hidden" name="email" value="{{ $email }}">

                    <div class="row mb-3" style="width: 100%; margin: 0;">
                        <div class="col-md-10 offset-1 reset-field justify-content-center">
                            <input id="password" type="password"
                                   class="field @error('password') is-invalid @enderror" name="password" required
                                   autocomplete="new-password" placeholder="Password">
                            <i class="toggle-password fa-regular fa-eye-slash"></i>
                            @error('password')
                            <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                            @enderror
                        </div>
                    </div>

                    <div class="row mb-3" style="width: 100%; margin: 0;">

                        <div class="col-md-10 offset-1 reset-field justify-content-center">
                            <input id="password-confirm" type="password" class="field"
                                   name="password_confirmation" required autocomplete="new-password"
                            placeholder="Confirm Password">
                            <i class="toggle-password fa-regular fa-eye-slash"></i>
                        </div>
                    </div>
                    <ul id="password-validator">
                        <li data-val-regex="^.{8,20}$">
                            <i class="fa-solid fa-check"></i>
                            Between 8 and 20 characters long.
                        </li>
                        <li data-val-regex="[A-Z]">
                            <i class="fa-solid fa-check"></i>
                            Contain at least one uppercase letter.
                        </li>
                        <li data-val-regex="[a-z]">
                            <i class="fa-solid fa-check"></i>
                            Contain at least one lowercase letter.
                        </li>
                        <li data-val-regex="[0-9]">
                            <i class="fa-solid fa-check"></i>
                            Contain at least one number.
                        </li>
                        <li data-val-regex="[^A-Za-z0-9_]">
                            <i class="fa-solid fa-check"></i>
                            Contain at least one special character.
                        </li>
                    </ul>

                    <div class="row mb-0" style="width: 100%; margin: 0;">
                        <div class="col-md-10" style="display: flex; margin: auto;">
                            <button type="submit" class="reg btn reset-btn reg-disabled">
                                {{ __('Reset Password') }}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
    {{--    </div>--}}
    {{--</div>--}}
@endsection
