@extends("admin.main")
@section('title')
    <div class="user-title-wrapper">
        <div class="big_text user-big-text">Welcome to Demec.io</div>
        <div class="small_text user-small-text" style="margin: auto">You can create users here</div>
    </div>
    <a href="{{route("form_add_user")}}" class="btn add-user"
       type="button">
        <div class="btn-plus-img-wrapper">
            <div class="btn-plus-img"></div>
        </div>
        <span class="add-user-text-link">Add new user</span>
    </a>
@endsection
@section('content')

    <div class="cards-users-block">


{{--    <table class="table text-center">--}}
{{--        <tr>--}}
{{--            <th>--}}
{{--                {{__("Name")}}--}}
{{--            </th>--}}
{{--            <th>--}}
{{--                {{__("Email")}}--}}
{{--            </th>--}}
{{--            <th>--}}
{{--                {{__("Active")}}--}}
{{--            </th>--}}
{{--            <th></th>--}}
{{--        </tr>--}}
        @foreach($users as $user)
            <div id="confirm-delete-modal-{{$user->id}}" class="modal fade" tabindex="-1" role="dialog"
                 aria-labelledby="confirm-delete-modal-label" aria-hidden="true" style="position:absolute;">
                <div class="modal-dialog">
                    <div class="modal-content" style="position:relative;">
                        <div class="modal-header">
                            <h5 class="modal-title" id="confirm-delete-modal-label">Confirm block</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to BLOCK user {{$user->name}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-cancel" data-dismiss="modal">Reject</button>
                            <form action="{{ route("disable_user", ['id' => $user->id]) }}" method="POST">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-disable">Block</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card-user">
                <div class="card-user-header">
                    <div class="card-user-status">
                        @if($user->status == "active")
                            <span style="color: #00bc8c; border: 1px solid #00bc8c;
                                  border-radius: 10px; ">active</span>
                        @else
                            <span style="color: #e74c3c; border: 1px solid #e74c3c; border-radius: 10px;">{{$user->status}}</span>
                        @endif
                    </div>
                    <div class="card-user-ava">
                    </div>
                    <h3 class="card-user-name">{{$user->name}}</h3>
                    <p class="card-user-name" style="overflow-wrap: break-word !important; text-align: center; width: 100%;padding: 0px 10px;">
                        {{$user->email}}</p>
                </div>
                <div class="card-user-info">
                    <div>
                    </div>
                </div>
                <div class="card-user-btn-wrapper">
                    @if($user->status == "active")
                        <a href="{{route("form_edit_user", ['id' => $user->id])}}"
                           class="btn btn-edit mx-2" type="button">Edit</a>
                        <button data-toggle="modal"
                                data-target="#confirm-delete-modal-{{$user->id}}"
                                class="btn btn-disable" type="button">Block</button>
                    @else
                        <button data-toggle="modal"
                                data-target="#confirm-enable-modal-{{$user->id}}"
                                class="btn btn-view" type="button">Unblock</button>
                    @endif
                </div>
            </div>
            <div id="confirm-enable-modal-{{$user->id}}" class="modal fade" tabindex="-1" role="dialog"
                 aria-labelledby="confirm-enable-modal-label" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="confirm-enable-modal-label">Confirm unblock</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to UNBLOCK user {{$user->name}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-cancel" data-dismiss="modal">Reject</button>
                            <form action="{{ route("enable_user", ['id' => $user->id]) }}" method="POST">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-view">Unblock</button>
                            </form>
                        </div>
                    </div>
                </div>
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
{{--                           class="btn btn-warning mx-2" type="button">{{__("Edit")}}</a>--}}
{{--                        <button data-toggle="modal"--}}
{{--                                data-target="#confirm-delete-modal-{{$user->id}}"--}}
{{--                                class="btn btn-danger" type="button">{{__("Block")}}</button>--}}
{{--                    @else--}}
{{--                        <button data-toggle="modal"--}}
{{--                           data-target="#confirm-enable-modal-{{$user->id}}"--}}
{{--                           class="btn btn-success" type="button">{{__("Unblock")}}</button>--}}
{{--                    @endif--}}
{{--                </td>--}}
{{--            </tr>--}}
        @endforeach
{{--    </table>--}}
    </div>
    <div class="container d-flex justify-content-center pagination-table">
        {{ $users->links("pagination::bootstrap-4") }}
    </div>

@endsection
