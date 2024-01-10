@extends('layouts.app')

@section('content')
    <div class="container">
        <div class="right-side">
            <div class="big_text">Join our community</div>
            <div class="small_text">Join thousands of other users who have already signed up!</div>
            <div class="area-eclipses">
                <div class="circle-left"></div>
                <div class="circle-right"></div>
            </div>
        </div>
        <div class="reg-block">
            <div class="mt-4">
                <a href="{{route("login")}}" class="sgn text-decoration-none">Sign In</a>
                <a href="{{route("register")}}" class="register text-decoration-none">Register</a>
            </div>
            <div class="line_reg" style="margin-top: -6%; margin-left: 2%"></div>
            <div class="form" style="margin-top: -20px">
                <form method="POST" action="{{ route('register') }}" class="reg-form">
                    @csrf
                    <div class="row mt-0">
                        {{--                        <label for="name" class="col-md-2 col-form-label text-md-end"></label>--}}

                        <div class="col-md-10 input-wrapper-reg" style="display: flex; margin: auto;">
                            <input id="name" type="text" class="field @error('name') is-invalid @enderror"
                                   name="name" value="{{ old('name') }}" required autocomplete="name" autofocus
                                   placeholder="Name">
                            @error('name')
                            <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                            @enderror
                        </div>

                    </div>
                    <div class="row mt-0">
                        {{--                        <label for="email" class="col-md-2 col-form-label text-md-end"></label>--}}
                        <div class="col-md-10 input-wrapper-reg" style="display: flex; flex-direction: column; margin: auto;">
                            <input id="email" type="email" class="field @error('email') is-invalid @enderror"
                                   name="email" value="{{ old('email') }}" required autocomplete="email"
                                   placeholder="Email" style="margin: auto">
                            @error('email')
                            <span class="invalid-feedback" role="alert">
                                        <strong>{{ $message }}</strong>
                                    </span>
                            @enderror
                        </div>
                    </div>

                    <div class="row mt-0">
                        {{--                        <label for="password" class="col-md-2 col-form-label  text-md-end"></label>--}}

                        <div class="col-md-10 input-wrapper-reg" style="display: flex;
    margin: auto;    justify-content: center;
    flex-direction: column;
    align-items: center;">
                            <input id="password" type="password"
                                   class="field @error('password') is-invalid @enderror" name="password" required
                                   autocomplete="new-password" placeholder="Password">
                            <i class="toggle-password fa-regular fa-eye-slash"></i>
                        </div>
                        @error('password')
                        <span class="invalid-feedback" role="alert" style="display: block">
                                        <strong>{{ $message }}</strong>
                                    </span>
                        @enderror
                    </div>

                    <div class="row mt-0">
                        {{--                        <label for="password-confirm"--}}
                        {{--                               class="col-md-2 col-form-label text-md-end"></label>--}}

                        <div class="col-md-10 input-wrapper-reg" style="display: flex;
    margin: auto;">
                            <input id="password-confirm" type="password" class="field"
                                   name="password_confirmation"
                                   required autocomplete="new-password" placeholder="Confirm Password">
                            <i class="toggle-password fa-regular fa-eye-slash"></i>
                        </div>

{{--                    <div class="row mt-1">--}}
{{--                        <label for="remember-me" class="label-input-reg">--}}
{{--                            <input type="checkbox" id="remember-me" class="settings-checkbox-reg" name="remember">--}}
{{--                            <span class="label-reg">Remember me</span>--}}
{{--                        </label>--}}
{{--                    </div>--}}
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
                    <div class="row">
                        <label for="terms" class="label-input-reg justify-content-start label-input-terms">
                            <input type="checkbox" id="terms" class="settings-checkbox-reg" name="checkbox-group" value="false">
                            <span class="label-reg">I agree to the
                                <a class="reg-link" href="/terms-and-conditions">Terms and conditions</a>
                            </span>
                        </label>
                        <label for="privacy-policy" class="label-input-reg justify-content-start label-input-terms">
                            <input type="checkbox" id="privacy-policy" class="settings-checkbox-reg" name="checkbox-group" value="false">
                            <span class="label-reg">I accept all
                                <a class="reg-link" href="/privacy-policy">Privacy policy</a>
                            </span>
                        </label>
                    </div>
                    <div class="row mb-0">
                        <div class="col-md-10 sign-up-block"
                             style="display: flex;margin: auto;justify-content: center;width: 84%;margin-left: 36px;">
                            <button type="submit" class="btn reg reg-disabled">
                                {{ __('Sign up') }}
                            </button>
                        </div>
                    </div>
{{--                    <div class="row mt-1">--}}
{{--                        <div class="col-md-10" style="display: flex;margin: auto;">--}}
{{--                            <div class="or">OR</div>--}}
{{--                        </div>--}}
{{--                    </div>--}}
{{--                    <div class="row mb-0">--}}
{{--                        <div class="col-md-10" style="display: flex;--}}
{{--    margin: auto;">--}}
{{--                            <a href="{{route("google")}}"--}}
{{--                               class="social-button" id="google-connect">--}}
{{--                                {{ __('Sign up with google') }}--}}
{{--                            </a>--}}
{{--                        </div>--}}
{{--                    </div>--}}
                </form>
            </div>
        </div>
    </div>
@endsection
