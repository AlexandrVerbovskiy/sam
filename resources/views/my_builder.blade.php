@extends('layouts.header')
@section('title')
    <div class="mt-4 mb-4" id="my-builder-header">
        Available Dashboards
        {{--    <a href="{{route("form_add_company")}}" class="btn btn-success rounded-pill float-right"--}}
        {{--       type="button">{{__("Create builder")}}</a>--}}
        @php $company = new \App\Models\Company();@endphp
        @if(count($company->getUserCompanies(auth()->id())))
            <a href="/builder" class="btn add-user add-builder" style="top: auto;"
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
    <div class="container-nav" style="flex-direction: column">
        <div class="row" style="z-index: 1">
            <div class="mb-1 col-4">
                <label for="searchBuilder" class="form-label mb-1">Search</label>
                <input type="text" class="form-control" id="searchBuilder" name="search" value="" placeholder="Search...">
            </div>
        </div>
        <table style="color: lightgrey; margin-top: 20px;" class="table text-center table-dashboard">
            <thead>
            <tr>
                <th class="dashboardId" data-name="id">
                    {{__("Board ID")}}
                    <i class="fa-solid fa-sort"></i>
                </th>
                <th>
                    {{__("Preview")}}
                </th>
                <th class="dashboardName" data-name="name">
                    {{__("Name")}}
                    <i class="fa-solid fa-sort"></i>
                </th>
                <th>
                    {{__("Company")}}
                </th>
                <th class="dashboardCreated" data-name="created_at">
                    {{__("Create data")}}
                    <i class="fa-solid fa-sort"></i>
                </th>
                <th class="dashboardUpdated" data-name="updated_at">
                    {{__("Update data")}}
                    <i class="fa-solid fa-sort"></i>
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
            </tr>
            </thead>

            @foreach($builders as $builder)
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
                </tr>
            @endforeach
        </table>

    </div>
    <div id="notif"></div>
    <div class=" d-flex justify-content-center" id="pagination">
        {{ $builders->links("pagination::bootstrap-4") }}
    </div>
@endsection
