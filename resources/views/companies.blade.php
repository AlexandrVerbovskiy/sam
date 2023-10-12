@extends('layouts.header')
@section('content')
    @php $request = new App\Models\Request(); @endphp
    <h3 style="color: #fff; font-size: 30px;
    line-height: 2; text-align: center;
    letter-spacing: 0.09em;">Companies</h3>
<div class="cards-users-block" style="max-width: 1920px;">

    @foreach($companies as $company)
        <div class="modal fade" id="apply_{{$company->id}}" tabindex="-1"
             aria-labelledby="exampleModalLabel_apply_{{$company->id}}" aria-hidden="true" style="position:absolute; color: black">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title fs-5" id="exampleModalLabel_apply_{{$company->id}}">
                            Confirm apply</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"
                                aria-label="Close">
                        </button>
                    </div>
                    <div class="modal-body">
                        Are you sure you want to APPLY to company {{$company->name}}?
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                aria-label="Close">Reject
                        </button>
                        <form action="{{ route("apply_company", ['id' => $company->id, "userId" => $userId]) }}">
                            @csrf
                            @method('GET')
                            <button type="submit" class="btn btn-view">Yes</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <div class="card-user">
            <div class="card-user-header" style="color: #fff; margin-top: 25px;">
                <h3 class="card-user-name">
                    <span style="font-size: 13px; font-weight: 600;">Name:</span> {{$company->name}}</h3>
                <p class="card-user-name" style="overflow-wrap: break-word;">
                    <span style="font-size: 13px;
                       font-weight: 600;">Address:
                    </span>
                    {{$company->address}}</p>
                <p class="card-user-name">
                    <span style="font-size: 13px;
                    font-weight: 600;">City:</span>
                    {{$company->city}}</p>
            </div>
            <div class="card-user-btn-wrapper">
                @if(in_array(sprintf("%d", $userId), explode(",", str_replace(["[", "]"], "", $company->company_users)))
|| $company->company_admin == $userId)
                    <span style="color: #ffc107;
                       border: 1px solid #fff;
                       padding: 6px 10px;
                       font-size: 12px;
                       border-radius: 10px;">
                        You are already a member of this company</span>
                @elseif($request->checkRequest($company->id, $userId))
                    <span style="color: #ffc107;
                       border: 1px solid #fff;
                       padding: 3px 10px;
                       border-radius: 10px;">
                        Request has been sent</span>
                @else
                    <button
                            data-bs-toggle="modal" data-bs-target="#apply_{{$company->id}}"
                            class="btn btn-view" type="button"
                            style="white-space: nowrap; width: 65%">{{__("Apply to company")}}</button>

                @endif
            </div>
        </div>
        <div>

        </div>
        {{--            <tr>--}}
        {{--                <td class="align-middle">--}}
        {{--                    {{$user->name}}--}}
        {{--                </td>--}}
        {{--                <td class="align-middle">--}}
        {{--                    {{$user->email}}--}}
        {{--                </td>--}}
        {{--                <td class="align-middle">--}}
        {{--                    {{$user->status}}--}}
        {{--                </td>--}}
        {{--                <td class="align-middle">--}}
        {{--                    @if($user->status == "active")--}}
        {{--                        <a href="{{route("form_edit_user", ['id' => $user->id])}}"--}}
        {{--                           class="btn btn-warning rounded-pill mx-2" type="button">{{__("Edit")}}</a>--}}
        {{--                        <button data-toggle="modal"--}}
        {{--                                data-target="#confirm-delete-modal-{{$user->id}}"--}}
        {{--                                class="btn btn-danger rounded-pill" type="button">{{__("Block")}}</button>--}}
        {{--                    @else--}}
        {{--                        <button data-toggle="modal"--}}
        {{--                           data-target="#confirm-enable-modal-{{$user->id}}"--}}
        {{--                           class="btn btn-success rounded-pill" type="button">{{__("Unblock")}}</button>--}}
        {{--                    @endif--}}
        {{--                </td>--}}
        {{--            </tr>--}}
    @endforeach
</div>



{{--    <table class="table text-center text-white">--}}
{{--        <thead>--}}
{{--        <tr>--}}
{{--            <th>--}}
{{--                {{__("Name")}}--}}
{{--            </th>--}}
{{--            <th>--}}
{{--                {{__("Address")}}--}}
{{--            </th>--}}
{{--            <th>--}}
{{--                {{__("City")}}--}}
{{--            </th>--}}
{{--            <th></th>--}}
{{--        </tr>--}}
{{--        </thead>--}}
{{--        @foreach($companies as $company)--}}
{{--            <div class="modal fade" id="apply_{{$company->id}}" tabindex="-1"--}}
{{--                 aria-labelledby="exampleModalLabel_apply_{{$company->id}}" aria-hidden="true"--}}
{{--                 style="color: black">--}}
{{--                <div class="modal-dialog">--}}
{{--                    <div class="modal-content">--}}
{{--                        <div class="modal-header">--}}
{{--                            <h5 class="modal-title fs-5" id="exampleModalLabel_apply_{{$company->id}}">--}}
{{--                                Confirm apply</h5>--}}
{{--                            <button type="button" class="btn-close" data-bs-dismiss="modal"--}}
{{--                                    aria-label="Close">--}}
{{--                            </button>--}}
{{--                        </div>--}}
{{--                        <div class="modal-body">--}}
{{--                            Are you sure you want to APPLY to company {{$company->name}}?--}}
{{--                        </div>--}}
{{--                        <div class="modal-footer">--}}
{{--                            <button type="button" class="btn btn-cancel" data-dismiss="modal">Cancel--}}
{{--                            </button>--}}
{{--                            <form action="{{ route("apply_company", ['id' => $company->id, "userId" => $userId]) }}">--}}
{{--                                @csrf--}}
{{--                                @method('GET')--}}
{{--                                <button type="submit" class="btn btn-success">Yes</button>--}}
{{--                            </form>--}}
{{--                        </div>--}}
{{--                    </div>--}}
{{--                </div>--}}
{{--            </div>--}}
{{--            <tr>--}}
{{--                <td data-label="Name" class="align-middle">--}}
{{--                    {{$company->name}}--}}
{{--                </td>--}}
{{--                <td data-label="Address" class="align-middle">--}}
{{--                    {{$company->address}}--}}
{{--                </td>--}}
{{--                <td data-label="City" class="align-middle">--}}
{{--                    {{$company->city}}--}}
{{--                </td>--}}
{{--                <td class="align-middle companies-btn-table">--}}
{{--                    @if(!in_array(sprintf("%d", $userId), explode(",", str_replace(["[", "]"], "", $company->company_users))) && !$request->checkRequest($company->id, $userId))--}}
{{--                        <button--}}
{{--                                data-bs-toggle="modal" data-bs-target="#apply_{{$company->id}}"--}}
{{--                                class="btn btn-success rounded-pill" type="button"--}}
{{--                                style="white-space: nowrap; width: 35%">{{__("Apply to company")}}</button>--}}
{{--                    @endif--}}
{{--                </td>--}}
{{--            </tr>--}}
{{--        @endforeach--}}
{{--    </table>--}}
    <div class="container d-flex justify-content-center pagination-table">
        {{ $companies->links("pagination::bootstrap-4") }}
    </div>
@endsection
