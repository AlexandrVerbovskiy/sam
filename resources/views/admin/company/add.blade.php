@extends("admin.main")
@section('title')
    Add Companies
@endsection
@section('content')
    <div class="container add-user-form-block">
        <form method="post" enctype="multipart/form-data" style="width: 90%; margin: auto;" action="{{route("add_company")}}">
            @csrf
            <div class="mb-3">
                <label for="name" class="form-label">{{__("Name")}}</label>
                <input type="text" class="form-control" id="name" name="name" value="{{old("Name")}}" required>
            </div>
            @error("name")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="vat" class="form-label">{{__("Vat number")}}</label>
                <input class="form-control" id="vat" name="vat" min="0" value="{{old("vat")}}" required>
            </div>
            @error("vat")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="address" class="form-label">{{__("Address")}}</label>
                <input class="form-control" id="address" name="address" value="{{old("address")}}" required>
            </div>
            @error("address")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="city" class="form-label">{{__("City")}}</label>
                <input class="form-control" id="city" name="city" value="{{old("city")}}" required>
            </div>
            @error("city")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="zipcode" class="form-label">{{__("Zipcode")}}</label>
                <input type="text" class="form-control" id="zipcode" name="zipcode" alt="" required>
            </div>
            @error("zipcode")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="company_admin" class="form-label">{{__("Company Admin ")}}
                    <select class="form-select" style="margin-top: 9px;" aria-label="Default select example" name="company_admin"
                            onfocus='this.size=5;' onblur='this.size=5;' onfocusout='this.size=null;'
                            onchange='this.size=5; this.blur();'>
{{--                        <option style="padding: 4px 10px; font-size: 16px" selected>Open this select menu</option>--}}
                        @foreach($users as $item)
                            <option style="padding: 4px 10px; font-size: 16px" value="{{$item->id}}">{{$item->email}}</option>
                        @endforeach
                    </select>
                </label>
            </div>
            @error("company_admin")
            <p class="text-red">{{$message}}</p>
            @enderror
{{--            <div class="mb-3">--}}
{{--                <label for="company_users" class="form-label">{{__("Company Users ")}}--}}
{{--                    <select class="form-control" multiple name="company_users[]">--}}
{{--                        @foreach($users as $item)--}}
{{--                            <option value="{{$item->email}}">{{$item->email}}</option>--}}
{{--                        @endforeach--}}
{{--                    </select>--}}
{{--                </label>--}}
{{--            </div>--}}
{{--            @error("company_users")--}}
{{--            <p class="text-red">{{$message}}</p>--}}
{{--            @enderror--}}
            <button type="submit" class="btn btn-view user-add-form-btn">{{__("Submit")}}</button>
        </form>
    </div>
@endsection
