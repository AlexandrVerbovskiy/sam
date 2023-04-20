@extends('layouts.app')

@section('content')
    <div style="color: white">
        <div class="nav-item dropdown">
            <a id="navbarDropdown" class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false" v-pre>
                {{ Auth::user()->name }}
            </a>

            <div class="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown"
                 style="position:absolute;
                                             background: #2E2E2E;
                                             border: 1px solid #fff;"
            >
                <a class="dropdown-item" href="{{ route('logout') }}"
                   onclick="event.preventDefault();
                                                     document.getElementById('logout-form').submit();">
                    {{ __('Logout') }}
                </a>

                <form id="logout-form" action="{{ route('logout') }}" method="POST" class="d-none">
                    @csrf
                </form>
            </div>
        </div>
        <div class="userInfo">
            <h2>User Info</h2>
            <div class="container mx-5">
                <h3>Name: {{$user->name}}</h3>
                <h3>Email: {{$user->email}}</h3>
                <a href="{{route("edit_user_cabinet", ["id" => $user->id])}}" class="btn btn-warning">Edit</a>
            </div>
        </div>
        <div class="companyInfo">
            <h2>User companies</h2>
            <div class="container mx-5">
                <table class="table text-center" style="color: white">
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
                                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel
                                        </button>
                                        <form action="{{ route("leave_user", ['userId' => $user->id, 'companyId' => $company->id,]) }}">
                                            @csrf
                                            @method('GET')
                                            <button type="submit" class="btn btn-danger">Leave</button>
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
                                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel
                                        </button>
                                        <form action="{{ route("disable_company_cabinet", ['id' => $company->id, 'userId' => $user->id]) }}">
                                            @csrf
                                            @method('GET')
                                            <button type="submit" class="btn btn-danger">Disable</button>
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
                                        <button type="button" class="btn btn-secondary" data-dismiss="modal">Cancel
                                        </button>
                                        <form action="{{ route("enable_company_cabinet", ['id' => $company->id, 'userId' => $user->id]) }}">
                                            @csrf
                                            @method('GET')
                                            <button type="submit" class="btn btn-success">Enable</button>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <tr>
                            <td class="align-middle">
                                {{$company->name}}
                            </td>
                            <td class="align-middle">
                                {{$company->vat}}
                            </td>
                            <td class="align-middle">
                                {{$company->address}}
                            </td>
                            <td class="align-middle">
                                {{$company->city}}
                            </td>
                            <td class="align-middle">
                                {{$company->zipcode}}
                            </td>
                            <td class="align-middle">
                                @php  $us = new App\Models\User(); echo $us->getUser($company->company_admin)->email @endphp
                            </td>
                            <td class="align-middle">
                                {{$company->active ? "+" : "-"}}
                            </td>
                            <td class="align-middle">
                                @if($user->id == $company->company_admin)
                                    @if($company->active)
                                        <a href="{{route("view_company", ['companyId' => $company->id, "userId" => $user->id])}}"
                                           class="btn btn-success rounded-pill mx-2" type="button">{{__("View")}}</a>
                                        <a href="{{route("form_edit_company_cabinet", ['id' => $company->id, "userId" => $user->id])}}"
                                           class="btn btn-warning rounded-pill mx-2" type="button">{{__("Edit")}}</a>
                                        <button data-bs-toggle="modal" data-bs-target="#disable_{{$company->id}}"
                                                class="btn btn-danger rounded-pill"
                                                type="button">{{__("Disable")}}</button>
                                    @else
                                        <button data-bs-toggle="modal" data-bs-target="#enable_{{$company->id}}"
                                                class="btn btn-success rounded-pill"
                                                type="button">{{__("Enable")}}</button>
                                    @endif
                                @else
                                    <button data-bs-toggle="modal" data-bs-target="#leave_{{$company->id}}"
                                            class="btn btn-danger rounded-pill" type="button">{{__("Leave")}}</button>
                                @endif
                            </td>
                        </tr>
                    @endforeach
                </table>
            </div>
        </div>
    </div>
@endsection
