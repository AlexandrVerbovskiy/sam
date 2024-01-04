@extends("admin.main")
@section('title')
    Edit User {{$userEdit->name}}
@endsection
@section('content')
    <div class="container add-user-form-block">
        <form method="post" enctype="multipart/form-data" style="width: 90%; margin: auto;" action="{{route("edit_user", ["id" => $userEdit->id])}}">
            @csrf
            <div class="mb-3">
                <label for="name" class="form-label">{{__("Name")}}</label>
                <input type="text" class="form-control @error('name') is-invalid @enderror" id="name" name="name" value="{{$userEdit->name}}" required>
            </div>
            @error("name")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="email" class="form-label">{{__("Email")}}</label>
                <input disabled class="form-control @error('email') is-invalid @enderror"
                       id="email" name="email" value="{{$userEdit->email}}">
            </div>
            @error("email")
            <p class="text-red">{{$message}}</p>
            @enderror
            <button type="submit" class="btn btn-view user-add-form-btn">{{__("Update")}}</button>
        </form>
    </div>
@endsection
