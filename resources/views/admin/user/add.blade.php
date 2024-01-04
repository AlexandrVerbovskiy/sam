@extends("admin.main")
@section('title')
    Create User
@endsection
@section('content')
    <div class="container add-user-form-block reg-form">
        <form method="POST" action="{{ route('add_user') }}" style="width: 90%;
    margin: auto;">
            @csrf

            <div class="mb-3">
                <label for="name" class="form-label">{{__("Name")}}</label>
                <input type="text" class="form-control @error('name') is-invalid @enderror" id="name" name="name"
                       value="{{old("Name")}}" required>
            </div>
            @error("name")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="email" class="form-label">{{__("Email")}}</label>
                <input class="form-control @error('email') is-invalid @enderror" id="email" name="email"
                       value="{{old("email")}}" required>
            </div>
            @error("email")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="password" class="form-label">{{__("Password")}}</label>
                <input type="password" class="form-control @error('email') is-invalid @enderror" id="password"
                       name="password" value="{{old("password")}}" required>
            </div>
            @error("password")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="password_confirmation" class="form-label">{{__("Confirm Password")}}</label>
                <input type="password" class="form-control @error('password_confirmation') is-invalid @enderror"
                       id="password_confirmation" name="password_confirmation" value="{{old("password_confirmation")}}"
                       required>
            </div>
            @error("password_confirmation")
            <p class="text-red">{{$message}}</p>
            @enderror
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
            <button type="submit" class="btn btn-view user-add-form-btn reg-disabled">{{__("Add")}}</button>

        </form>
    </div>
@endsection
