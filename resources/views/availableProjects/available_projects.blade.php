@extends('layouts.header')
@section('title')
    <div class="mt-4 mb-4" id="my-builder-header">
        Available Projects

        @php $company = new \App\Models\Company();@endphp
{{--        @if(count($company->getUserCompanies(auth()->id())))--}}
{{--            <form action="{{ route('form_add_project', ['companyId' => $company->id]) }}">--}}
{{--                <button type="submit" class="btn add-projects" style="top: 85px;">--}}
{{--                    <div class="btn-plus-img-wrapper">--}}
{{--                        <div class="btn-plus-img"></div>--}}
{{--                    </div>--}}
{{--                    <span class="add-user-text-link">Add Project</span>--}}
{{--                </button>--}}
{{--            </form>--}}
    </div>

@endsection
@section('content')

    <div class="container-nav" style="flex-direction: column">
        <div style="z-index: 100; position: relative" class="mt-3">
            <form id="searchForm">
                <div class="mb-1 col-4">
                    <label for="searchBuilder" class="form-label mb-1">Search by name</label>
                    <input type="text" class="form-control search-table" name="search"
                           value="" placeholder="Enter name and press Enter...">
                </div>
            </form>
        </div>
        <table style="color: lightgrey; margin-top: 20px;" class="table text-center table-dashboard">
            <thead>
            <tr>
                <th class="projectId" data-name="id">
                    {{__("Project ID")}}
                    <i class="fa-solid fa-sort"></i>
                </th>
                <th class="projectName" data-name="name">
                    {{__("Name")}}
                    <i class="fa-solid fa-sort"></i>
                </th>
                <th>
                    {{__("Company")}}
                </th>
                <th class="projectAvCreated" data-name="created_at">
                    {{__("Create data")}}
                    <i class="fa-solid fa-sort"></i>
                </th>
{{--                <th>--}}
{{--                    {{__("Actions")}}--}}
{{--                </th>--}}
            </tr>
            </thead>

            @foreach($projects as $project)
                <div id="delete-modal-project-{{$project->id}}" class="modal fade" tabindex="-1" role="dialog"
                     aria-labelledby="confirm-delete-modal-label" aria-hidden="true">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="confirm-delete-modal-label">Confirm delete</h5>
                                <button type="button" class="close fa fa-close" data-dismiss="modal"
                                        aria-hidden="true"></button>
                            </div>
                            <div class="modal-body">
                                Are you sure you want to Delete project {{$project->name}}?
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-cancel" aria-label="Close" data-dismiss="modal">
                                    Reject
                                </button>
                                <form id="deleteProject"
                                      action="{{ route("delete_project", ['companyId' => $project->company_id, "projectId" => $project->id]) }}"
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
                    <td data-label="Project ID" class="align-middle">
                        {{$project->id}}
                    </td>
                    <td data-label="name" class="align-middle">
                        <a href="{{route("dashboards_by_projects", ["projectId" => $project->id])}}"
                           class="project-link">
                        {{$project->name}}
                        </a>
                    </td>
                    <td data-label="company" class="align-middle">
                        {{$project->company->name}}
                    </td>
                    <td data-label="Create data" class="align-middle">
                        {{$project->created_at}}
                    </td>

{{--                    <td data-label="actions" class="align-middle">--}}
{{--                        <a href="{{route("form_update_project", ['companyId' => $project->company_id, "projectId" => $project->id])}}"--}}
{{--                           class="btn btn-edit mx-2" type="button">{{__("Edit")}}</a>--}}
{{--                        <button data-toggle="modal"--}}
{{--                                data-target="#delete-modal-project-{{$project->id}}"--}}
{{--                                class="btn btn-disable" type="button">{{__("Delete")}}--}}
{{--                        </button>--}}
{{--                    </td>--}}
                </tr>
            @endforeach
        </table>

    </div>
    <div id="notif"></div>
    <div class=" d-flex justify-content-center" id="pagination">
        {{ $projects->links("pagination::bootstrap-4") }}
    </div>
@endsection
