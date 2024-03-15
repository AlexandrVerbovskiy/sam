@extends('layouts.header')

@section('title')
    Add API User to {{$project->name}}
@endsection

@section('content')
    <div id="notif"></div>
    <div class="box-builder loader-hidden">
        <div class="loader-item"></div>
    </div>
    <div class="container add-user-form-block add-project-form-block">
        <form method="post" enctype="multipart/form-data" style="width: 90%; margin: auto;" id="addApiUser"
              action="{{ route('add_api_user', ['projectId' => $project->id]) }}">
            @csrf
            <div class="mb-3">
                <label for="email" class="form-label">{{ __("Email") }}</label>
                <input type="email" class="form-control" id="email" name="email" value="{{ old('email') }}" required>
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
                                <label for="{{ $dashboard->id }}|+|{{$dashboard->tenant ?: ""}}-option"
                                       class="msd_options_option">{{ $dashboard->name }}{{$dashboard->tenant ? "($dashboard->tenant)" : ""}}
                                    <input id="{{ $dashboard->id }}|+|{{$dashboard->tenant ?: ""}}-option" type="checkbox" name="dashboards[]"
                                           value="{{ $dashboard->id }}|+|{{$dashboard->tenant ?: ""}}"
                                           class="msd_options_checkbox js-msdCheck">

                                </label>
                            @endforeach
                        </div>
                    </div>
                </div>
            </div>
            @error('dashboard')
            <p class="text-red">{{ $message }}</p>
            @enderror
            <button type="submit"
                    class="btn btn-view project-add-form-btn add-project-btn">{{ __("Add API User") }}</button>
        </form>
    </div>
@endsection
