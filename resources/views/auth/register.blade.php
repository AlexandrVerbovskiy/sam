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
{{--                    <div class="row mt-0">--}}
{{--                        --}}{{--                        <label for="vat" class="col-md-2 col-form-label text-md-end"></label>--}}

{{--                        <div class="col-md-10 input-wrapper-reg" style="display: flex;--}}
{{--    margin: auto;">--}}
{{--                            <input id="vat" type="text" class="field @error('vat') is-invalid @enderror"--}}
{{--                                   name="vat" value="{{ old('vat') }}" required placeholder="VAT Number">--}}

{{--                            @error('vat')--}}
{{--                            <span class="invalid-feedback" role="alert">--}}
{{--                                        <strong>{{ $message }}</strong>--}}
{{--                                    </span>--}}
{{--                            @enderror--}}
{{--                        </div>--}}
{{--                    </div>--}}
{{--                    <div class="row">--}}
{{--                        --}}{{--                        <label for="address" class="col-md-2 col-form-label text-md-end"></label>--}}

{{--                        <div class="col-md-10 input-wrapper-reg" style="display: flex;--}}
{{--    margin: auto;">--}}
{{--                            <input id="address" type="text" class="field @error('address') is-invalid @enderror"--}}
{{--                                   name="address" value="{{ old('address') }}" required placeholder="Address">--}}
{{--                            @error('address')--}}
{{--                            <span class="invalid-feedback" role="alert">--}}
{{--                                        <strong>{{ $message }}</strong>--}}
{{--                                    </span>--}}
{{--                            @enderror--}}
{{--                        </div>--}}
{{--                    </div>--}}
{{--                    <div class="row ms-4 col-md-10 small-input-reg-wrapper" style="display: flex;--}}
{{--    margin: auto;">--}}
{{--                        <div class="row mt-0 col-6 p-0 input-city">--}}
{{--                            --}}{{--                            <label for="address" class="col-md-2 col-form-label text-md-end"></label>--}}

{{--                            <div class="col-md-10">--}}
{{--                                <input id="city" type="text" class="field @error('city') is-invalid @enderror ms-3"--}}
{{--                                       name="city" value="{{ old('city') }}" required placeholder="City">--}}
{{--                                @error('city')--}}
{{--                                <span class="invalid-feedback" role="alert">--}}
{{--                                        <strong>{{ $message }}</strong>--}}
{{--                                    </span>--}}
{{--                                @enderror--}}
{{--                            </div>--}}
{{--                        </div>--}}
{{--                        <div class="row mt-0 col-6 p-0 input-zip">--}}
{{--                            <div class="col-md-10 me-1">--}}
{{--                                <input id="zipcode" type="text" class="field @error('zipcode') is-invalid @enderror"--}}
{{--                                       name="zipcode" value="{{ old('zipcode') }}" required placeholder="Zipcode"--}}
{{--                                       style="width: 100%;">--}}
{{--                                @error('zipcode')--}}
{{--                                <span class="invalid-feedback" role="alert">--}}
{{--                                        <strong>{{ $message }}</strong>--}}
{{--                                    </span>--}}
{{--                                @enderror--}}
{{--                            </div>--}}
{{--                        </div>--}}
{{--                    </div>--}}

                    <div class="row mt-0">
                        {{--                        <label for="email" class="col-md-2 col-form-label text-md-end"></label>--}}

                        <div class="col-md-10 input-wrapper-reg" style="display: flex;
    margin: auto;">
                            <input id="email" type="email" class="field @error('email') is-invalid @enderror"
                                   name="email" value="{{ old('email') }}" required autocomplete="email"
                                   placeholder="Email">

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

                            @error('password')
                            <span class="invalid-feedback" role="alert" style="display: block">
                                        <strong>{{ $message }}</strong>
                                    </span>
                            @enderror
                        </div>
                    </div>

                    <div class="row mt-0">
                        {{--                        <label for="password-confirm"--}}
                        {{--                               class="col-md-2 col-form-label text-md-end"></label>--}}

                        <div class="col-md-10 input-wrapper-reg" style="display: flex;
    margin: auto;">
                            <input id="password-confirm" type="password" class="field"
                                   name="password_confirmation"
                                   required autocomplete="new-password" placeholder="Confirm Password">
                        </div>
                    </div>
                    <div class="row mb-0">
                        <div class="col-md-10 sign-up-block" style="display: flex;
    margin: auto;     justify-content: center;
  width: 84%;
    margin-left: 36px;">
                            <button type="submit" class="btn reg">
                                {{ __('Sign up') }}
                            </button>
                        </div>
                    </div>
                    <div class="row mt-1">
                        <div class="col-md-10" style="display: flex;
    margin: auto;">
                            <div class="or">OR</div>
                        </div>
                    </div>
                    <div class="row mb-0">
                        <div class="col-md-10" style="display: flex;
    margin: auto;">
                            <a href="{{route("google")}}"
                               class="social-button" id="google-connect">
                                {{ __('Sign up with google') }}
                            </a>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
@endsection
