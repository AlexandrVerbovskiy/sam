@extends('layouts.header')

@section('title')
    Add Project to {{$company->name}}
@endsection

@section('content')
    <div id="notif"></div>
    <div class="box-builder loader-hidden">
        <div class="loader-item"></div>
    </div>
    <div class="container add-user-form-block add-project-form-block">
        <form method="post" enctype="multipart/form-data" style="width: 90%; margin: auto;" id="addProject"
              action="{{ route('add_project', ['companyId' => $company->id]) }}">
            @csrf
            <div class="mb-3">
                <label for="name" class="form-label">{{ __("Project Name") }}</label>
                <input type="text" class="form-control" id="name" name="name" value="{{ old('name') }}" required>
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
                            <input id="select-all-option"  value="" type="checkbox" class="msd_options_checkbox select-all-checkbox js-msdCheck">
                        </label>
                        <div class="msd_options">
                            @foreach($dashboards as $dashboard)
                                <label for="{{ $dashboard->id }}-option" class="msd_options_option">{{ $dashboard->name }}
                                    <input id="{{ $dashboard->id }}-option" type="checkbox" name="dashboards[]" value="{{ $dashboard->id }}"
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
            <button type="submit" class="btn btn-view project-add-form-btn add-project-btn">{{ __("Add Project") }}</button>
        </form>
    </div>
@endsection
