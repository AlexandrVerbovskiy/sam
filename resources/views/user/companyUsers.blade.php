
@extends('layouts.header')

@section('content')
    <div class="user-wrapper container" style="margin: auto; margin-top: 3%;">
        <h3 style="color: #fff; font-size: 30px;
    line-height: 2;
    letter-spacing: 0.09em;">Company {{$company->name}}</h3>
        <div style="display: flex; gap: 30px">
            <a class="btn btn-view" style="z-index: 999"
               href="{{route("view_requests", ["companyId" => $company->id, "userId" => auth()->user()->id])}}">{{__("Requests Users")}}</a>
            <a class="btn btn-view" style="z-index: 999"
               href="{{route("view_requests_blocks", ["companyId" => $company->id, "userId" => auth()->user()->id])}}">{{__("Requests Blocks")}}</a>
        </div>
        <table style="color: lightgrey" class="table text-center">
            <thead>
            <tr>
                <th>
                    {{__("Name")}}
                </th>
                <th>
                    {{__("Email")}}
                </th>
                <th>
                    {{__("Active")}}
                </th>
                <th></th>
            </tr>
            </thead>
            <tbody>

            @foreach($users as $user)
                @if($user)
                    <div class="modal fade" id="leave_{{$company->id}}" tabindex="-1"
                         aria-labelledby="exampleModalLabel_leave_{{$company->id}}" aria-hidden="true"
                         style="color: black">
                        <div class="modal-dialog">
                            <div class="modal-content">
                                <div class="modal-header">
                                    <h5 class="modal-title fs-5" id="exampleModalLabel_leave_{{$company->id}}">
                                        Confirm to remove from company</h5>
                                    <button type="button" class="btn-close" data-bs-dismiss="modal"
                                            aria-label="Close">
                                    </button>
                                </div>
                                <div class="modal-body">
                                    Are you sure you want to REMOVE from company {{$company->name}} {{$user->name}}?
                                </div>
                                <div class="modal-footer">
                                    <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                            aria-label="Close">Reject
                                    </button>
                                    <form action="{{ route("kick_user", ['userId' => $userId, 'companyId' => $company->id, "user" => $user->id]) }}">
                                        @csrf
                                        @method('GET')
                                        <button type="submit" class="btn btn-disable">Remove from company</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>

                    <tr>
                        <td data-label="Name" class="align-middle">
                            {{$user->name}}
                        </td>
                        <td data-label="Email" class="align-middle">
                            {{$user->email}}
                        </td>
                        <td data-label="Status" class="align-middle">
                            {{$user->status}}
                        </td>
                        <td class="align-middle companies-btn-table">
                            <button data-bs-toggle="modal" data-bs-target="#leave_{{$company->id}}"
                                    style="width: max-content"
                                    class="btn btn-disable" type="button">Remove from company
                            </button>
                        </td>
                    </tr>
                @endif
            @endforeach
            </tbody>
        </table>
    </div>
@endsection
