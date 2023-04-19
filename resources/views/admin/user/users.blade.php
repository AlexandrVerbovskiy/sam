@extends("admin.main")
@section('title')
    Users
    <a href="{{route("form_add_user")}}" class="btn btn-success rounded-pill float-right"
       type="button">{{__("Add User")}}</a>
@endsection
@section('content')
    <table class="table text-center">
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
            <div id="confirm-delete-modal-{{$user->id}}" class="modal fade" tabindex="-1" role="dialog"
                 aria-labelledby="confirm-delete-modal-label" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="confirm-delete-modal-label">Confirm block</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to BLOCK user {{$user->name}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel</button>
                            <form action="{{ route("disable_user", ['id' => $user->id]) }}" method="POST">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-danger">Block</button>
                            </form>
                        </div>
                    </div>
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
                            <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel</button>
                            <form action="{{ route("enable_user", ['id' => $user->id]) }}" method="POST">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-success">Unblock</button>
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
                    @if($user->status == "active")
                        <a href="{{route("form_edit_user", ['id' => $user->id])}}"
                           class="btn btn-warning rounded-pill mx-2" type="button">{{__("Edit")}}</a>
                        <button data-toggle="modal"
                                data-target="#confirm-delete-modal-{{$user->id}}"
                                class="btn btn-danger rounded-pill" type="button">{{__("Block")}}</button>
                    @else
                        <button data-toggle="modal"
                           data-target="#confirm-enable-modal-{{$user->id}}"
                           class="btn btn-success rounded-pill" type="button">{{__("Unblock")}}</button>
                    @endif
                </td>
            </tr>
        @endforeach
    </table>
    <div class="container d-flex justify-content-center">
        {{ $users->links() }}
    </div>
@endsection
