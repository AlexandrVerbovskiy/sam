@extends('layouts.header')
@section('content')
    <div style="color: white" class="user-wrapper">
        <div class="companyInfo">
            <h2>Logs</h2>

            <div class="container container-table-cabinet" style="overflow: auto !important;">
                <div style="z-index: 100; position: relative" class="mt-3 row col-12 d-flex justify-content-between align-items-end">
                    <form id="searchForm" class="mb-1 col-4">
                        <div>
                            <label for="searchBuilder" class="form-label mb-1">Search</label>
                            <input type="text" class="form-control search-table" name="search"
                                   value="" placeholder="Search...">
                        </div>
                    </form>
                </div>
                <table class="table text-center mt-4" style="color: white">
                    <thead>
                    <th class="projectId" data-name="id">
                        {{__("ID")}}
                        <i class="fa-solid fa-sort"></i>
                    </th>
                    <th class="projectName" data-name="name">

                        {{__("Name")}}
                        <i class="fa-solid fa-sort"></i>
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
{{--                    @foreach($projects as $project)--}}
{{--                        <div class="modal fade" id="delete_{{$project->id}}" tabindex="-1"--}}
{{--                             aria-labelledby="exampleModalLabel_delete_{{$project->id}}" aria-hidden="true"--}}
{{--                             style="color: black">--}}
{{--                            <div class="modal-dialog">--}}
{{--                                <div class="modal-content">--}}
{{--                                    <div class="modal-header">--}}
{{--                                        <h5 class="modal-title fs-5" id="exampleModalLabel_delete_{{$project->id}}">--}}
{{--                                            Confirm delete</h5>--}}
{{--                                        <button type="button" class="btn-close" data-bs-dismiss="modal"--}}
{{--                                                aria-label="Close">--}}
{{--                                        </button>--}}
{{--                                    </div>--}}
{{--                                    <div class="modal-body">--}}
{{--                                        Are you sure you want to DELETE the project {{$project->name}}?--}}
{{--                                    </div>--}}
{{--                                    <div class="modal-footer">--}}
{{--                                        <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"--}}
{{--                                                aria-label="Close">Reject--}}
{{--                                        </button>--}}
{{--                                        <form id="deleteProject"--}}
{{--                                              action="{{ route("delete_project", ['companyId' => $company->id, "projectId" => $project->id]) }}"--}}
{{--                                              method="POST">--}}
{{--                                            @csrf--}}
{{--                                            @method('DELETE')--}}
{{--                                            <button type="submit" class="btn btn-disable">Delete</button>--}}
{{--                                        </form>--}}

{{--                                    </div>--}}
{{--                                </div>--}}
{{--                            </div>--}}
{{--                        </div>--}}


{{--                        <tr>--}}
{{--                            <td data-label="ID" class="text-center">--}}
{{--                                {{$project->id}}--}}
{{--                            </td>--}}
{{--                            <td data-label="Name" class="text-center">--}}
{{--                                <a href="{{route("dashboards_by_projects", ["projectId" => $project->id])}}"--}}
{{--                                   class="project-link">--}}
{{--                                    {{$project->name}}--}}
{{--                                </a>--}}
{{--                            </td>--}}
{{--                            <td data-label="Created" class="text-center">--}}
{{--                                {{ date('Y-m-d H:i:s', strtotime($project->created_at)) }}--}}
{{--                            </td>--}}

{{--                            <td class="text-center companies-btn-table user-table-cabinet"--}}
{{--                                style="vertical-align: middle;">--}}
{{--                                <a href="{{route("view_users", ["projectId" => $project->id])}}"--}}
{{--                                   class="btn btn-view mx-2 mb-0" type="button">{{__("API Users")}}</a>--}}

{{--                                <a href="{{route("form_update_project", ['companyId' => $company->id, "projectId" => $project->id])}}"--}}
{{--                                   class="btn btn-edit mx-2 mb-0" type="button">{{__("Edit")}}</a>--}}
{{--                                <button data-bs-toggle="modal" data-bs-target="#delete_{{$project->id}}"--}}
{{--                                        class="btn btn-disable mx-2" id="deleteModal" type="button">{{__("Delete")}}</button>--}}
{{--                            </td>--}}
{{--                        </tr>--}}

{{--                    @endforeach--}}
                    </tbody>
                </table>
            </div>
{{--            <div class=" d-flex justify-content-center" id="pagination">--}}
{{--                {{ $projects->links("pagination::bootstrap-4") }}--}}
{{--            </div>--}}
        </div>
    </div>
@endsection
