@extends("admin.main")
@section('title')
    Companies
{{--    <a href="{{route("form_add_company")}}" class="btn btn-success rounded-pill float-right"--}}
{{--       type="button">{{__("Add Company")}}</a>--}}
    <a href="{{route("form_add_company")}}" class="btn add-user"
       type="button">
        <div class="btn-plus-img-wrapper">
            <div class="btn-plus-img"></div>
        </div>
        <span class="add-user-text-link">Add Company</span>
    </a>
@endsection
@section('content')
    <table class="table text-center">
        <thead>
        <tr>
            <th>
                {{__("Name")}}
            </th>
            <th>
                {{__("Vat number")}}
            </th>
            <th>
                {{__("Address")}}
            </th>
            <th>
                {{__("City")}}
            </th>
            <th>
                {{__("Zipcode")}}
            </th>
            <th>
                {{__("Company Admin")}}
            </th>
            <th>
                {{__("Active")}}
            </th>
            <th></th>
        </tr>
        </thead>

        @foreach($companies as $company)
            <div id="confirm-delete-modal-{{$company->id}}" class="modal fade" tabindex="-1" role="dialog"
                 aria-labelledby="confirm-delete-modal-label" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="confirm-delete-modal-label">Confirm disable</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to DISABLE company {{$company->name}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-cancel" data-dismiss="modal">Reject</button>
                            <form action="{{ route("disable_company", ['id' => $company->id]) }}" method="POST">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-disable">Disable</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div id="confirm-enable-modal-{{$company->id}}" class="modal fade" tabindex="-1" role="dialog"
                 aria-labelledby="confirm-enable-modal-label" aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="confirm-enable-modal-label">Confirm enable</h5>
                            <button type="button" class="close" data-dismiss="modal" aria-hidden="true">&times;</button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to ENABLE company {{$company->name}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-cancel" data-dismiss="modal">Reject</button>
                            <form action="{{ route("enable_company", ['id' => $company->id]) }}" method="POST">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-view">Enable</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <tr>
                <td data-label="Name" class="align-middle">
                    {{$company->name}}
                </td>
                <td data-label="Vat number" class="align-middle">
                    {{$company->vat}}
                </td>
                <td data-label="Address" class="align-middle">
                    {{$company->address}}
                </td>
                <td data-label="City" class="align-middle">
                    {{$company->city}}
                </td>
                <td data-label="Zipcode" class="align-middle">
                    {{$company->zipcode}}
                </td>
                <td data-label="Company Admin" class="align-middle">
                    @php  $us = new App\Models\User(); echo $us->getUser($company->company_admin)
                    ? $us->getUser($company->company_admin)->email : "" @endphp
                </td>
                <td data-label="Status" class="align-middle">
                    {{$company->active ? "+" : "-"}}
                </td>
                <td class="align-middle companies-btn-table">
                    @if($company->active)
                        <a href="{{route("form_edit_company", ['id' => $company->id])}}"
                           class="btn btn-edit mx-2 my-1" type="button">{{__("Edit")}}</a>
                        <button data-toggle="modal"
                                data-target="#confirm-delete-modal-{{$company->id}}"
                                class="btn btn-disable my-1" type="button">{{__("Disable")}}</button>
                    @else
                        <button data-toggle="modal"
                           data-target="#confirm-enable-modal-{{$company->id}}"
                           class="btn btn-view my-1" type="button">{{__("Enable")}}</button>
                    @endif
                </td>
            </tr>
        @endforeach
    </table>
    <div class="container d-flex justify-content-center pagination-table">
        {{ $companies->links("pagination::bootstrap-4") }}
    </div>
@endsection
