@extends('layouts.header')

@section('content')
    <div class="user-wrapper container" style="margin: auto; margin-top: 3%;">
        <h2 class="user-request-title">Signup requests to Demec.io</h2>
        <h3 class="user-request-subtitle" style="">Requests {{$company->name}}</h3>
        <div class="cards-users-block" style="width: 100%; max-width: 100% !important">
            @for($i = 0; $i < count($requests); $i++)
                <div class="modal fade" id="accept_{{$users[$i]->id}}" tabindex="-1"
                     aria-labelledby="exampleModalLabel_accept_{{$users[$i]->id}}" aria-hidden="true"
                     style="color: black">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title fs-5" id="exampleModalLabel_accept_{{$users[$i]->id}}">
                                    Confirm accept</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"
                                        aria-label="Close">
                                </button>
                            </div>
                            <div class="modal-body">
                                Are you sure you want to APPLY to company {{$users[$i]->name}}?
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-secondary" data-bs-dismiss="modal"
                                        aria-label="Close">Reject
                                </button>
                                <form action="{{ route("accept_request", ['userId' => auth()->user()->id, 'companyId' => $company->id, "user" => $users[$i]->id]) }}">
                                    @csrf
                                    @method('GET')
                                    <button type="submit" class="btn btn-accept">Accept</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal fade" id="decline_{{$users[$i]->id}}" tabindex="-1"
                     aria-labelledby="exampleModalLabel_decline_{{$users[$i]->id}}" aria-hidden="true"
                     style="color: black">
                    <div class="modal-dialog">
                        <div class="modal-content">
                            <div class="modal-header">
                                <h5 class="modal-title fs-5" id="exampleModalLabel_decline_{{$users[$i]->id}}">
                                    Confirm decline</h5>
                                <button type="button" class="btn-close" data-bs-dismiss="modal"
                                        aria-label="Close">
                                </button>
                            </div>
                            <div class="modal-body">
                                Are you sure you want to DECLINE to company {{$users[$i]->name}}?
                            </div>
                            <div class="modal-footer">
                                <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                        aria-label="Close">Reject
                                </button>
                                <form action="{{ route("decline_request", ['userId' => auth()->user()->id, 'companyId' => $company->id, "user" => $users[$i]->id]) }}">
                                    @csrf
                                    @method('GET')
                                    <button type="submit" class="btn btn-disable">Decline</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                        <div class="card-user card-request-user" style="animation: none; opacity: 1; transform: scale(1);">
                            <div class="card-user-header">
                                <h3 class="card-user-name card-request-name">{{$users[$i]->name}}</h3>
                            </div>
                            <div class="card-request-user-portfolio">
                                <a href="#">Portfolio<span style="color:blue">&#65125;</span></a>
                            </div>
                            <div class="card-user-info">
                                <div>
                                </div>
                            </div>
                            <div class="card-user-btn-wrapper" style="flex-direction: column;justify-content: center;
                                align-items: center;">
                                <button data-bs-toggle="modal" data-bs-target="#accept_{{$users[$i]->id}}"
                                        class="btn card-request-approve" type="button">Approve &#10003;</button>
                                <button data-bs-toggle="modal" data-bs-target="#decline_{{$users[$i]->id}}"

                                        class="btn card-request-cancel" type="button">Reject</button>
                            </div>
                        </div>

        @endfor
        </div>
    </div>
@endsection
