@extends('layouts.app')

@section('content')
    <h3 style="color: lightgrey">Edit {{$userEdit->name}}</h3>
    <div class="container mx-5" style="color: lightgrey">
        <form method="post" enctype="multipart/form-data" action="{{route("edit_user_cabinet", ["id" => $userEdit->id])}}">
            @csrf
            <div class="mb-3">
                <label for="name" class="form-label">{{__("Name")}}</label>
                <input type="text" class="form-control @error('name') is-invalid @enderror" id="name" name="name"
                       value="{{$userEdit->name}}" required>
            </div>
            @error("name")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="email" class="form-label">{{__("Email")}}</label>
                <input class="form-control @error('email') is-invalid @enderror" id="email" name="email"
                       value="{{$userEdit->email}}" required>
            </div>
            @error("email")
            <p class="text-red">{{$message}}</p>
            @enderror
            <button type="submit" class="btn btn-success">{{__("Update")}}</button>
        </form>
    </div>
@endsection
