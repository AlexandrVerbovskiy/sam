@extends('layouts.header')

@section('content')
    <div class="container user-wrapper add-user-form-block" style="color: lightgrey; margin: auto; margin-top: 3%">
        <h3 style="color: #fff; font-size: 30px;
    line-height: 1.3;
    text-align: center;
    letter-spacing: 0.09em;">Edit API User ({{$user->id}})</h3>


        <form method="post" enctype="multipart/form-data" style="width: 90%; margin: auto;" id="updateUser"
              action="{{route("update_user", ["userId" => $user->id, "projectId" => $project->id])}}">
            <input type="text" name="user_id" value="{{ $user->id}}"
                   style="height: 0px !important; width: 0px; margin: 0; opacity: 0;padding: 0;"/>
            @csrf
            <div class="mb-3">
                <label for="email" class="form-label">{{ __("Email") }}</label>
                <input type="email" class="form-control" id="email" name="email" value="{{ $user->email }}"
                       style="opacity: 0.9" required readonly>
                @if($errors->has('message'))
                    <div class="m-0 p-0" style="color: red;">
                        {{ $errors->first('message') }}
                    </div>
                @endif
            </div>

            <div class="mb-3">
                <label for="dashboard" class="form-label">{{ __("Select Dashboard") }}</label>
                <div class="msd">
                    <label class="msd_label js-msd">Select dashboards
                        <i class="fa-solid fa-angle-down"></i> </label>
                    <div class="msd_options_container js-msds">
                        <input type="text" class="filter-input" placeholder="Filter dashboards">
                        <label for="select-all-option" class="msd_options_option">
                            Select All
                            <input id="select-all-option" value="" type="checkbox"
                                   class="msd_options_checkbox select-all-checkbox js-msdCheck">
                        </label>
                        <div class="msd_options">
                            @foreach($dashboards as $dashboard)
                                @php
                                    $isChecked = false;
                                    foreach ($selected_dashboards as $item) {
                                        if ($item->builder_id == $dashboard->id) {
                                            if ($dashboard->tenant) {
                                                if ($item->tenants->contains("tenant",$dashboard->tenant )) {
                                                      $isChecked = true;
                                                      break;
                                                }
                                            } else {
                                              $isChecked = true;
                                              break;
                                            }
                                        }
                                    }
                                @endphp
                                <label for="{{ $dashboard->id }}|+|{{$dashboard->tenant ?: ""}}-option"
                                       class="msd_options_option {{ $isChecked ? 'msd_options_option-check' : '' }}">
                                    {{ $dashboard->name }}{{$dashboard->tenant ? "($dashboard->tenant)" : ""}}
                                    <input id="{{ $dashboard->id }}|+|{{$dashboard->tenant ?: ""}}-option"
                                           type="checkbox" name="dashboards[]"
                                           value="{{ $dashboard->id }}|+|{{$dashboard->tenant ?: ""}}"
                                           class="msd_options_checkbox js-msdCheck" {{ $isChecked ? 'checked' : '' }}>
                                </label>
                            @endforeach

                        </div>
                    </div>
                </div>
            </div>
            <button type="submit"
                    class="btn btn-view project-add-form-btn add-project-btn">{{ __("Update User") }}</button>
        </form>
    </div>
@endsection
