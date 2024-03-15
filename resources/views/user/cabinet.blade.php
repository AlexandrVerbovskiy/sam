@extends('layouts.header')
@section('content')
    <div style="color: white" class="user-wrapper">
        <div class="userInfo">
{{--            <h5>User Info</h5>--}}
            <div class="card-user card-user-cabinet">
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
                    <p class="card-user-name">{{$user->email}}</p>
                </div>
                <div class="card-user-info">
                    <div>
                    </div>
                </div>
                <div class="card-user-btn-wrapper">
                        <a href="{{route("edit_user_cabinet", ["id" => $user->id])}}" class="btn btn-edit">Edit</a>
                </div>
            </div>
{{--            <div class="container mx-5">--}}
{{--                <h3>Name: {{$user->name}}</h3>--}}
{{--                <h3>Email: {{$user->email}}</h3>--}}
{{--                <a href="{{route("edit_user_cabinet", ["id" => $user->id])}}" class="btn btn-warning">Edit</a>--}}
{{--            </div>--}}
        </div>
        <div class="companyInfo">
            <h2>Your companies</h2>
            <div class="container container-table-cabinet" style="overflow: auto !important;">
                <table class="table text-center" style="color: white">
                    <thead>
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
                    </thead>
                    <tbody>
                    @foreach($companies as $company)
                        <div class="modal fade" id="leave_{{$company->id}}" tabindex="-1"
                             aria-labelledby="exampleModalLabel_leave_{{$company->id}}" aria-hidden="true"
                             style="color: black">
                            <div class="modal-dialog">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title fs-5" id="exampleModalLabel_leave_{{$company->id}}">
                                            Confirm leave</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal"
                                                aria-label="Close">
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        Are you sure you want to LEAVE the company {{$company->name}}?
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                                aria-label="Close">Reject
                                        </button>
                                        <form action="{{ route("leave_user", ['userId' => $user->id, 'companyId' => $company->id,]) }}">
                                            @csrf
                                            @method('GET')
                                            <button type="submit" class="btn btn-disable">Leave</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="modal fade" id="disable_{{$company->id}}" tabindex="-1"
                             aria-labelledby="exampleModalLabel_disable_{{$company->id}}" aria-hidden="true"
                             style="color: black">
                            <div class="modal-dialog">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="exampleModalLabel_disable_{{$company->id}}">Confirm
                                            disable</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal"
                                                aria-label="Close">
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        Are you sure you want to DISABLE company {{$company->name}}?
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                                aria-label="Close">Reject
                                        </button>
                                        <form action="{{ route("disable_company_cabinet", ['id' => $company->id, 'userId' => $user->id]) }}">
                                            @csrf
                                            @method('GET')
                                            <button type="submit" class="btn btn-disable">Disable</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="modal fade" id="enable_{{$company->id}}" tabindex="-1"
                             aria-labelledby="exampleModalLabel_enable_{{$company->id}}" aria-hidden="true"
                             style="color: black">
                            <div class="modal-dialog">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title" id="exampleModalLabel_enable_{{$company->id}}">Confirm
                                            enable</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal"
                                                aria-label="Close">
                                        </button>
                                    </div>
                                    <div class="modal-body">
                                        Are you sure you want to ENABLE company {{$company->name}}?
                                    </div>
                                    <div class="modal-footer">
                                        <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                                aria-label="Close">Reject
                                        </button>
                                        <form action="{{ route("enable_company_cabinet", ['id' => $company->id, 'userId' => $user->id]) }}">
                                            @csrf
                                            @method('GET')
                                            <button type="submit" class="btn btn-view">Enable</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <tr>
                            <td  data-label="Name" class="text-center">
                                {{$company->name}}
                            </td>
                            <td data-label="Vat number" class="text-center">
                                {{$company->vat}}
                            </td>
                            <td data-label="Address" class="text-center">
                                {{$company->address}}
                            </td>
                            <td data-label="City" class="text-center">
                                {{$company->city}}
                            </td>
                            <td data-label="Zipcode" class="text-center">
                                {{$company->zipcode}}
                            </td>
                            <td data-label="Company Admin" class="text-center">
                                @php  $us = new App\Models\User(); echo $us->getUser($company->company_admin)->email @endphp
                            </td>
                            <td data-label="Status" class="text-center">
                                {{$company->active ? "+" : "-"}}
                            </td>
                            <td class="text-center companies-btn-table user-table-cabinet"
                            style="vertical-align: middle;">
                                @if($user->id == $company->company_admin)
                                    @if($company->active)
                                        <a href="{{route("view_company", ['companyId' => $company->id, "userId" => $user->id])}}"
                                           class="btn mx-2 btn-view mb-1" type="button">{{__("View")}}</a>
                                        <a href="{{ route('view_projects', ['companyId' => $company->id]) }}" class="btn mx-2 btn-project mb-1"
                                           type="button">{{ __("Projects") }}</a>
                                        <a href="{{route("form_edit_company_cabinet", ['id' => $company->id, "userId" => $user->id])}}"
                                           class="btn btn-edit mx-2 mb-1" type="button">{{__("Edit")}}</a>
                                        <button data-bs-toggle="modal" data-bs-target="#disable_{{$company->id}}"
                                                class="mx-2 btn btn-disable"
                                                type="button">{{__("Disable")}}</button>
                                    @else
                                        <button data-bs-toggle="modal" data-bs-target="#enable_{{$company->id}}"
                                                class="mx-2 btn btn-view"
                                                type="button">{{__("Enable")}}</button>
                                    @endif
                                @else
                                    <button data-bs-toggle="modal" data-bs-target="#leave_{{$company->id}}"
                                            class="btn btn-disable mx-2" type="button">{{__("Leave")}}</button>
                                @endif
                            </td>
                        </tr>

                    @endforeach
                        </tbody>
                </table>
            </div>
        </div>
    </div>
@endsection
