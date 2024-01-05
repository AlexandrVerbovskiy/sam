@extends('layouts.header')
@section('content')
    @php $request = new App\Models\Request(); @endphp
    <h3 style="color: #fff; font-size: 30px;
    line-height: 2; text-align: center;
    letter-spacing: 0.09em;">Companies</h3>
    <div class="cards-users-block" style="max-width: 1920px;">

        @foreach($companies as $company)
            <div class="modal fade" id="apply_{{$company->id}}" tabindex="-1"
                 aria-labelledby="exampleModalLabel_apply_{{$company->id}}" aria-hidden="true"
                 style="position:absolute; color: black">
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
                <div class="card-user-header" style="margin-top: 15px;">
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
                <div class="card-user-btn-wrapper" style="flex-direction: column;  align-items: center">
                    {{--                @if(in_array(sprintf("%d", $userId), explode(",", str_replace(["[", "]"], "", $company->company_users)))--}}
                    {{--                    || $company->company_admin == $userId)--}}
                    {{--                    <span  class="request-sent-member">--}}
                    {{--                        You are already a member of this company--}}
                    {{--                    </span>--}}
                    {{--                @elseif($request->checkRequest($company->id, $userId))--}}
                    {{--                    <span class="request-sent">--}}
                    {{--                        Request has been sent</span>--}}
                    {{--                @else--}}
                    {{--                    <button--}}
                    {{--                            data-bs-toggle="modal" data-bs-target="#apply_{{$company->id}}"--}}
                    {{--                            class="btn btn-view" type="button"--}}
                    {{--                            style="white-space: nowrap; width: 65%">{{__("Apply to company")}}</button>--}}

                    {{--                @endif--}}

                    @if (!$request->checkRequest($company->id, $userId))
                        <button
                                data-bs-toggle="modal" data-bs-target="#apply_{{$company->id}}"
                                class="btn btn-view mb-1" type="button"
                                style="white-space: nowrap; width: 65%">{{__("Apply to company")}}
                        </button>

                    @elseif($request->checkRequest($company->id, $userId) === 'accept')
                        <span class="request-sent-member">
                            You are already a member of this company
                        </span>
                    @elseif($request->checkRequest($company->id, $userId) === 'decline')
                        <span class="request-reject">
                              Request was rejected
                        </span>
                        <button
                                data-bs-toggle="modal" data-bs-target="#apply_{{$company->id}}"
                                class="btn btn-view mb-1" type="button"
                                style="white-space: nowrap; width: 65%">{{__("Apply to company")}}</button>
                    @else
                        <span class="request-sent">
                              Request has been sent
                        </span>

                    @endif
                </div>
            </div>
            <div>
            </div>
        @endforeach
    </div>

    <div class="container d-flex justify-content-center pagination-table" id="pagination">
        {{ $companies->links("pagination::bootstrap-4") }}
    </div>
@endsection
