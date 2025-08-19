@extends('layouts.header')
@section('title')
    <div class="mt-4 mb-4" id="my-builder-header" style="height: max-content; word-break: break-word">
        <div class="col-xl-3 col-md-6 mb-1 d-flex justify-content-end">
            <a href="/projects" type="button" class="return-btn return-link">
                <i class="fa-solid fa-rotate-left"></i>
                Return to the projects
            </a>
        </div>
        Dashboards of project - {{$project->name}}
        @php $company = new \App\Models\Company();@endphp
        @if(count($company->getUserCompanies(auth()->id())))
            <a href="/builder?project={{$project->id}}" class="btn add-builder add-project-dashboard"
               style="top: auto; position: absolute; right: 15px;"
               type="button">
                <div class="btn-plus-img-wrapper">
                    <div class="btn-plus-img"></div>
                </div>
                <span class="add-user-text-link">New<br/>Dashboard</span>
            </a>
        @endif
    </div>
@endsection
@section('content')

    {{--    <div style="color:#fff">--}}
    {{--        {{$builders}}--}}
    {{--    </div>--}}
    <div class="container-nav mt-4" style="flex-direction: column">
        <div class="row col-12 d-flex justify-content-between align-items-end" style="z-index: 1">
            <div class="mb-1 col-xl-4 col-md-6">
                <label for="searchBuilder" class="form-label mb-1">Search by id</label>
                <input type="text" class="form-control" id="searchBuilder" name="searchBuilder" value=""
                       placeholder="Search by id...">
            </div>

        </div>
        <table style="color: lightgrey; margin-top: 20px;" class="table text-center table-dashboard">
            <thead>
            <tr>
                <th>
                    {{__("Board ID")}}
                </th>
                <th>
                    {{__("Preview")}}
                </th>
                <th>
                    {{__("Name")}}
                </th>
                <th>
                    {{__("Company")}}
                </th>
                <th>
                    {{__("Create data")}}
                </th>
                <th>
                    {{__("Update data")}}
                </th>
                <th>
                    {{__("Settings")}}
                </th>
                {{--                <th>--}}
                {{--                    {{__("Copy design")}}--}}
                {{--                </th>--}}
                <th>
                    {{__("Download File")}}
                </th>
                <th>
                    {{__("Update")}}
                </th>
                <th>
                    {{__("Delete")}}
                </th>
                <th>
                    {{__("Add Tenant")}}
                </th>
            </tr>
            </thead>

            @foreach($dashboards as $builder)
                <div id="delete-modal-builder-{{$builder->id}}" class="modal fade" tabindex="-1" role="dialog"
                     aria-labelledby="confirm-delete-modal-label" aria-hidden="true">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title" id="confirm-delete-modal-label">Confirm disable</h5>
                                <button type="button" class="close fa fa-close" data-dismiss="modal"
                                        aria-hidden="true"></button>
                            </div>
                            <div class="modal-body">
                                Are you sure you want to DISABLE company {{$builder->name}}?
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-cancel" aria-label="Close" data-dismiss="modal">
                                    Reject
                                </button>
                                <button type="submit" class="btn btn-disable" id="delete-builder" data-dismiss="modal"
                                        data-id="{{$builder->id}}">Delete
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                <tr>
                    <td data-label="Board ID" class="align-middle">
                        {{$builder->id}}
                    </td>
                    <td data-label="Name" class="align-middle">
                        <div class="preview-img-block">
                            <div class="close-preview"><i class="fa fa-close"></i></div>
                            <div class="download-preview"><i class="fa-solid fa-download"></i></div>
                            <img class="preview-img" src="{{$builder->preview}}" data-name="{{$builder->name}}"/>
                        </div>
                    </td>
                    <td data-label="Name" class="align-middle">
                        {{$builder->name}}
                    </td>
                    <td data-label="Company" class="align-middle">
                        {{$builder->company->name}}
                    </td>
                    <td data-label="Create data" class="align-middle">
                        {{$builder->created_at}}
                    </td>
                    <td data-label="Update data" class="align-middle">
                        {{$builder->updated_at}}
                    </td>

                    <td data-label="Settings" class="text-center setting-link">
                        <a href="{{ route('advanced-settings', ['id' => $builder->id]) }}">Advanced Settings</a>
                    </td>

                    {{--                    <td data-label="Copy Design" class="align-middle">--}}
                    {{--                        <button class="btn btn-copy"--}}
                    {{--                                data-obj="{{json_encode($builder->json)}}" data-design="{{$builder->data}}"--}}
                    {{--                                type="button">{{__("Copy Design")}}</button>--}}
                    {{--                    </td>--}}
                    <td data-label="Download" class="align-middle">
                        <a
                                href="/builder/export?id={{$builder->id}}"
                                target="_blank"
                                class="btn btn-edit"
                                id="downloadZip"
                                data-name="{{$builder->name}}"
                                data-design="{{$builder->data}}"
                                type="button">{{__("Download")}}
                        </a>
                    </td>
                    <td data-label="Update" class="align-middle">
                        <a href="/update-builder/{{$builder->id}}" class="btn btn-view"
                           type="button">{{__("Update")}}</a>
                    </td>
                    <td data-label="Delete" class="align-middle">
                        <button data-toggle="modal"
                                data-target="#delete-modal-builder-{{$builder->id}}"
                                class="btn btn-disable" type="button">{{__("Delete")}}</button>
                    </td>
                    <td data-label="Add Tenant" class="align-middle">
                        <button type="button" class="btn btn-view add-tenant-btn"
                                data-builder-id="{{$builder->id}}">
                            {{__("Add Tenant")}}
                        </button>
                    </td>
                </tr>
            @endforeach
        </table>
        <!-- Add Tenant Modal -->
        <div class="modal fade" id="addTenantModal" tabindex="-1" role="dialog"
             aria-labelledby="addTenantModalLabel" aria-hidden="true">
            <div class="modal-dialog" role="document">
                <form id="addTenantForm">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="addTenantModalLabel">Create New Tenant</h5>
                            <button type="button" class="btn close fs-5" data-dismiss="modal" id="close-tenant-btn" aria-label="Close">
                                <span aria-hidden="true" class="fs-5">&times;</span>
                            </button>

                        </div>
                        <div class="modal-body">
                            <p>You are about to create a new tenant. Please enter the tenant name.</p>
                            <input type="hidden" id="builderIdInput" name="builder_id" />
                            <div class="form-group">
                                <label for="tenantName">Tenant Name</label>
                                <input type="text" class="form-control" id="tenantName" name="tenantName" />
                            </div>
                            <div id="tenantFormError" class="text-danger" style="display:none;"></div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-secondary reject-tenant" data-dismiss="modal">Reject</button>
                            <button type="submit" class="btn btn-primary">Create</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    </div>
    <div id="notif"></div>
    <div class=" d-flex justify-content-center" id="pagination">
        {{ $dashboards->links("pagination::bootstrap-4") }}
    </div>
@endsection
