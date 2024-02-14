@extends('layouts.header')

@section('content')
    <div class="container user-wrapper add-user-form-block" style="color: lightgrey; margin: auto; margin-top: 3%">
        <h3 style="color: #fff; font-size: 30px;
    line-height: 2;
    letter-spacing: 0.09em;">Edit Company</h3>
        <form method="post" style="width: 100%;" enctype="multipart/form-data" action="{{route("edit_company_cabinet", ["id" => $company->id, "userId" => $userId])}}">
            @csrf
            <div class="mb-3">
                <label for="name" class="form-label">{{__("Name")}}</label>
                <input type="text" class="form-control" id="name" name="name" value="{{$company->name}}" required>
            </div>
            @error("name")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="vat" class="form-label">{{__("Vat number")}}</label>
                <input class="form-control" id="vat" name="vat" min="0" value="{{$company->vat}}" required>
            </div>
            @error("vat")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="address" class="form-label">{{__("Address")}}</label>
                <input class="form-control" id="address" name="address" value="{{$company->address}}" required>
            </div>
            @error("address")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="city" class="form-label">{{__("City")}}</label>
                <input class="form-control" id="city" name="city" value="{{$company->city}}" required>
            </div>
            @error("city")
            <p class="text-red">{{$message}}</p>
            @enderror
            <div class="mb-3">
                <label for="zipcode" class="form-label">{{__("Zipcode")}}</label>
                <input type="text" class="form-control" id="zipcode" value="{{$company->zipcode}}" name="zipcode" alt="" required>
            </div>
            @error("zipcode")
            <p class="text-red">{{$message}}</p>
            @enderror
{{--            <div class="mb-3">--}}
{{--                <label for="company_admin" class="form-label">{{__("Company Admin ")}}</label>--}}
{{--                <select class="form-select" aria-label="Default select example" name="company_admin">--}}
{{--                    <option selected value="0">Open this select menu</option>--}}
{{--                    @foreach($users as $item)--}}
{{--                        <option value="{{$item->id}}" @php if($item->email == $company->company_admin) echo "selected" @endphp>{{$item->email}}</option>--}}
{{--                    @endforeach--}}
{{--                </select>--}}
{{--            </div>--}}
{{--            @error("company_admin")--}}
{{--            <p class="text-red">{{$message}}</p>--}}
{{--            @enderror--}}
            {{--            <div class="mb-3">--}}
            {{--                <label for="company_users" class="form-label">{{__("Company Users ")}}--}}
            {{--                    <select class="form-control" multiple name="company_users[]">--}}
            {{--                        @foreach($users as $item)--}}
            {{--                            <option value="{{$item->email}}" @php if($item->email == $company->company_admin) echo "selected" @endphp>{{$item->email}}</option>--}}
            {{--                        @endforeach--}}
            {{--                    </select>--}}
            {{--                </label>--}}
            {{--            </div>--}}
            {{--            @error("company_users")--}}
            {{--            <p class="text-red">{{$message}}</p>--}}
            {{--            @enderror--}}
            <button type="submit" class="btn btn-view user-add-form-btn">{{__("Update")}}</button>
        </form>
    </div>
@endsection
