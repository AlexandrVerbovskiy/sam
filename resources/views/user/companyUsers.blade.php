@extends('layouts.app')

@section('content')
    <h3 style="color: lightgrey">Company {{$company->name}}</h3>
    <table style="color: lightgrey" class="table text-center">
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
        @foreach($users as $user)
            @if($user)
            <div class="modal fade" id="leave_{{$company->id}}" tabindex="-1"
                 aria-labelledby="exampleModalLabel_leave_{{$company->id}}" aria-hidden="true"
                 style="color: black">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title fs-5" id="exampleModalLabel_leave_{{$company->id}}">
                                Confirm kick</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"
                                    aria-label="Close">
                            </button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to KICK from company {{$company->name}} {{$user->name}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel
                            </button>
                            <form action="{{ route("kick_user", ['userId' => $userId, 'companyId' => $company->id, "user" => $user->id]) }}">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-danger">Kick</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <tr>
                <td class="align-middle">
                    {{$user->name}}
                </td>
                <td class="align-middle">
                    {{$user->email}}
                </td>
                <td class="align-middle">
                    {{$user->status}}
                </td>
                <td class="align-middle">
                    <button data-bs-toggle="modal" data-bs-target="#leave_{{$company->id}}"
                            class="btn btn-danger rounded-pill" type="button">{{__("Kick")}}</button>
                </td>
            </tr>
            @endif
        @endforeach
    </table>
@endsection
