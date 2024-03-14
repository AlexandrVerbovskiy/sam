@extends('layouts.header')

@section('content')
    <div class="container user-wrapper add-user-form-block" style="color: lightgrey; margin: auto; margin-top: 3%">
        <h3 style="color: #fff; font-size: 30px;
    line-height: 1.3;
    text-align: center;
    letter-spacing: 0.09em;">Edit Project ({{$project->name}})</h3>
        <div id="notif"></div>

        <form method="post" enctype="multipart/form-data" style="width: 90%; margin: auto;"
              action="{{route("update_project", ["companyId" => $company->id, "projectId" => $project->id])}}">
            <input type="text" name="company_id" value="{{ $company->id }}"
                   style="height: 0px !important; width: 0px; margin: 0; opacity: 0;padding: 0;"/>
            @csrf
            <div class="mb-3">
                <label for="name" class="form-label">{{ __("Project Name") }}</label>
                <input type="text" class="form-control" id="name" name="name" value="{{ $project->name }}" required>
            </div>

            @if($errors->has('message'))
                <div class="m-0 p-0" style="color: red;">
                    {{ $errors->first('message') }}
                </div>
            @endif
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
                                @php
                                    $isChecked = $selected_dashboards->contains('id', $dashboard->id);
                                @endphp
                                <label for="{{ $dashboard->id }}-option" class="msd_options_option {{ $isChecked ? 'msd_options_option-check' : '' }}">
                                    {{ $dashboard->name }}
                                    <input id="{{ $dashboard->id }}-option" type="checkbox" name="dashboards[]" value="{{ $dashboard->id }}" class="msd_options_checkbox js-msdCheck" {{ $isChecked ? 'checked' : '' }}>
                                </label>
                            @endforeach

                        </div>
                    </div>
                </div>
            </div>
            @error('dashboard')
            <p class="text-red">{{ $message }}</p>
            @enderror
            <button type="submit" id="updateProject" class="btn btn-view project-add-form-btn add-project-btn">
                {{ __("Update Project") }}
            </button>
        </form>
    </div>
@endsection
