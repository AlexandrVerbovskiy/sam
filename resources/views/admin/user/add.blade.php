@extends("admin.main")
@section('title')
    Add Companies
@endsection
@section('content')
    <div class="container add-user-form-block">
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
            <button type="submit" class="btn btn-success user-add-form-btn">{{__("Add")}}</button>

        </form>
    </div>
@endsection
