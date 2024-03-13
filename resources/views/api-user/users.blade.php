@extends('layouts.header')
@section('content')
    <div style="color: white" class="user-wrapper">
        <div id="notif"></div>
        <div class="box-builder loader-hidden">
            <div class="loader-item"></div>
        </div>
        <div class="companyInfo">
            <h2>API Users for project - {{$project->name}}</h2>
            <form action="{{ route('form_add_api_user', ['projectId' => $project->id]) }}">
                <button type="submit" class="btn add-projects" style="top: 85px;">
                    <div class="btn-plus-img-wrapper">
                        <div class="btn-plus-img"></div>
                    </div>
                    <span class="add-user-text-link">Add API User</span>
                </button>
            </form>


            <div class="container container-table-cabinet" style="overflow: auto !important;">
                <div style="z-index: 100" class="mt-3">
                    <form id="searchForm">
                        <div class="mb-1 col-4">
                            <label for="searchBuilder" class="form-label mb-1">Search by name</label>
                            <input type="text" class="form-control search-table" name="search"
                                   value="" placeholder="Search users...">
                        </div>
                    </form>
                </div>
                <table class="table text-center mt-4" style="color: white">
                    <thead>
                    <th class="projectId" data-name="id">
                        {{__("ID")}}
                        <i class="fa-solid fa-sort"></i>
                    </th>
                    <th class="projectEmail" data-name="email">
                        {{__("Email")}}
                        <i class="fa-solid fa-sort"></i>
                    </th>

                    <th data-name="client_secret">
                        {{__("Client secret")}}
                    </th>
                    <th data-name="dashboards">
                        {{__("Dashboards")}}
                    </th>

                    <th class="projectCreated" data-name="created_at">
                        {{__("Created")}}
                        <i class="fa-solid fa-sort"></i>
                    </th>

                    <th>
                        {{__("Actions")}}
                    </th>
                    </thead>
                    <tbody>
                    @foreach($users as $user)
                        <div class="modal fade" id="delete_{{$user->id}}" tabindex="-1"
                             aria-labelledby="exampleModalLabel_delete_{{$user->id}}" aria-hidden="true"
                             style="color: black">
                            <div class="modal-dialog">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title fs-5" id="exampleModalLabel_delete_{{$user->id}}">
                                            Confirm delete</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal"
                                                aria-label="Close">
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        Are you sure you want to DELETE the user {{$user->id}}?
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                                aria-label="Close">Reject
                                        </button>
                                        <form id="deleteUser"
                                              action="{{ route("delete_user", ["projectId" => $project->id, "userId" => $user->id]) }}"
                                              method="POST">
                                            @csrf
                                            @method('DELETE')
                                            <button type="submit" class="btn btn-disable">Delete</button>
                                        </form>

                                    </div>
                                </div>
                            </div>
                        </div>


                        <tr>
                            <td data-label="ID" class="text-center">
                                {{$user->id}}
                            </td>
                            <td data-label="Email" class="text-center">
                                {{$user->email}}
                            </td>
                            <td data-label="client_secret" class="text-center">
                                {{$user->client_secret}}
                            </td>
                            <td data-label="dashboards" class="text-center">
                                @foreach($user->dashboardsApiUsers as $builder)
                                    <div>id: {{$builder->builder->id}} - name: {{$builder->builder->name}}</div>
                                @endforeach
                            </td>
                            <td data-label="Created" class="text-center">
                                {{ date('Y-m-d H:i:s', strtotime($user->created_at)) }}
                            </td>

                            <td class="text-center companies-btn-table user-table-cabinet"
                                style="vertical-align: middle;">

                                <a href="{{route("form_update_user", ["projectId" => $project->id, "userId" => $user->id])}}"
                                   class="btn btn-edit mx-2 mb-1" type="button">{{__("Edit")}}</a>
                                <button data-bs-toggle="modal" data-bs-target="#delete_{{$user->id}}"
                                        class="btn btn-disable" id="deleteUserModal" type="button">{{__("Delete")}}</button>
                            </td>
                        </tr>

                    @endforeach
                    </tbody>
                </table>
            </div>
            <div class=" d-flex justify-content-center" id="pagination">
                {{ $users->links("pagination::bootstrap-4") }}
            </div>
        </div>
    </div>
@endsection
