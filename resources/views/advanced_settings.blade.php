@extends('layouts.header')
@push('styles')
    <link href="{{ asset('css/select-checkbox.css')}}" rel="stylesheet" type="text/css">
@endpush
@push('scripts')
    <script src="{{ asset('/js/data-source.js') }}" defer></script>
    <script src="{{ asset('/js/data-sets.js') }}" defer></script>
@endpush

@section('content')
    <div class="container-nav mt-4" style="flex-direction: column; position: relative; z-index: 1;">
        <div class="user-wrapper">
            <div id="notif"></div>
            <div class="box-builder loader-hidden">
                <div class="loader-item"></div>
            </div>
            <h2>Manage Data Source Columns</h2>

            <!-- Bootstrap Tabs -->
            <ul class="nav nav-tabs w-100" id="myTab" role="tablist">
                <li class="nav-item" role="presentation">
                    <button class="nav-link active" id="dataSource-tab" data-bs-toggle="tab"
                            data-bs-target="#dataSource" type="button" role="tab" aria-controls="dataSource"
                            aria-selected="true">DataSource
                    </button>
                </li>
                <li class="nav-item" role="presentation">
                    <button class="nav-link" id="dataSets-tab" data-bs-toggle="tab" data-bs-target="#dataSets"
                            type="button"
                            role="tab" aria-controls="dataSets" aria-selected="false">DataSets
                    </button>
                </li>
            </ul>
            <div class="tab-content" id="myTabContent">
                <!-- DataSource Tab -->
                <div class="tab-pane fade show active" id="dataSource" role="tabpanel" aria-labelledby="dataSource-tab">
                    <div class="d-flex justify-content-end flex-wrap">
                        @if ($dataSource && is_string($dataSource->columns) && strlen($dataSource->columns) > 0)
                            <button class="btn btn-view mt-2 me-2" id="exportDataBtn" data-bs-toggle="modal"
                                    data-bs-target="#fileUploadModal">Export Data
                            </button>
                        @endif
                        <button class="btn btn-project mt-2 me-2" data-bs-toggle="modal"
                                data-bs-target="#addColumnModal">Add Column
                        </button>
                        @if ($dataSource && is_string($dataSource->columns) && strlen($dataSource->columns) > 0)
                            <button id="clearDataSourceBtn" class="btn btn-disable mt-2">Clear Data Source</button>
                        @endif

                    </div>

                    <div class="table-datasource" data-id="{{$dataSource->id}}" data-builder="{{$builder->id}}">
                        @if ($dataSource && is_string($dataSource->columns) && strlen($dataSource->columns) > 0)
                            @php
                                $columnArray = explode(',', $dataSource->columns);
                            @endphp
                            <table class="table table-striped">
                                <thead>
                                <tr>
                                    <th class="text-center">Column Name</th>
                                    <th class="text-center">Actions</th>
                                </tr>
                                </thead>
                                <tbody>
                                @foreach ($columnArray as $column)
                                    @if (strlen($column) > 0)
                                        <tr class="text-center">
                                            <td class="text-center">{{ $column }}</td>
                                            <td class="text-center">
                                                <button class="btn btn-edit mx-2 btn-sm update-column-btn"
                                                        data-column="{{ $column }}" data-bs-toggle="modal"
                                                        data-bs-target="#updateColumnModal">Update
                                                </button>
                                                <button class="mx-2 btn btn-disable btn-sm delete-column-btn"
                                                        data-column="{{ $column }}" data-bs-toggle="modal"
                                                        data-bs-target="#deleteColumnModal">Delete
                                                </button>
                                            </td>
                                        </tr>
                                    @endif
                                @endforeach
                                </tbody>
                            </table>
                        @else
                            <p class="text-center">No columns found for this data source.</p>
                        @endif
                    </div>
                </div>

                <!-- DataSets Tab -->

                <div class="tab-pane fade" id="dataSets" role="tabpanel" aria-labelledby="dataSets-tab">
                    @if ($dataSource && is_string($dataSource->columns) && strlen($dataSource->columns) > 0)
                        @php
                            $columnArray = explode(',', $dataSource->columns);
                        @endphp

                        <form id="filterForm">
                            @if ($tenants && count($tenants) > 0)
                                <div class="form-group mt-2">
                                    <h6 class="label-white">Select Tenant</h6>
                                    <select class="form-control tenantSelect" id="tenantSelect">
                                        <option value="none" selected>none</option>
                                        @foreach ($tenants as $tenant)
                                            <option value="{{ $tenant->tenant }}">{{ $tenant->tenant }}</option>
                                        @endforeach
                                    </select>
                                </div>
                            @endif

                            <div class="form-group mt-3">
                                <h6 class="label-white">Select Element ID</h6>
                                <select class="form-control elementIdSelect" id="elementIdSelect">
                                    @foreach ($builder->elements as $element)
                                        @if ((strpos($element->custom_id, 'table') === 0 || strpos($element->custom_id, 'myChart') === 0) && $element->tenant === null)
                                            <option value="{{ $element->custom_id }}">{{ $element->custom_id }}</option>
                                        @endif
                                    @endforeach
                                </select>
                            </div>

                            <div class="mt-3 d-flex align-items-end" id="datasetsWrapper">
                                <div class="form-group">
                                    <h6 for="datasets" class="label-white">Select Option</h6>
                                    <select id="datasets" class="form-control" name="datasets">
                                    </select>
                                </div>
                                <button id="deleteOptionBtn" class="btn btn-danger mt-2 d-none lh-1 ms-2"
                                        style="padding: 10px;">
                                    <i class="fa-solid fa-trash"></i></button>
                            </div>

                            <div class="form-group mt-3">
                                <h6 class="label-white">Options Name</h6>
                                <input type="text" id="variable_name" class="form-control"
                                       placeholder="Enter options name">
                                <small class="text-danger my-1 errorOptionField"></small>
                            </div>

                            {{--                            <ul class="nav nav-tabs mt-4" id="queryTypeTabs" role="tablist">--}}
                            {{--                                <li class="nav-item" role="presentation">--}}
                            {{--                                    <button class="nav-link active" id="values-tab" data-bs-toggle="tab"--}}
                            {{--                                            data-bs-target="#values" type="button" role="tab">Values--}}
                            {{--                                    </button>--}}
                            {{--                                </li>--}}
                            {{--                                <li class="nav-item" role="presentation">--}}
                            {{--                                    <button class="nav-link" id="sql-tab" data-bs-toggle="tab" data-bs-target="#sql"--}}
                            {{--                                            type="button" role="tab">Custom SQL--}}
                            {{--                                    </button>--}}
                            {{--                                </li>--}}
                            {{--                            </ul>--}}

                            {{--                            <div class="tab-content pt-3" id="queryTabsContent">--}}
                            {{--                                <div class="tab-pane fade show active" id="values" role="tabpanel">--}}
                            <div class="mt-2 d-none isTable flex-wrap justify-content-center">
                                <div class="form-group mt-3" style="min-width: 330px;">
                                    <h6 class="label-white">Select Columns (show/hide)</h6>
                                    <div class="msd">
                                        <label class="msd_label show-columns js-msd">Select columns</label>
                                        <div class="msd_options_container js-msds">
                                            <input type="text" class="filter-input"
                                                   placeholder="Filter columns">
                                            <div class="msd_options">
                                                <label class="msd_options_option msd_options_option-check">
                                                    <input id="js-selectAll" type="checkbox"
                                                           class="msd_options_checkbox" checked>
                                                    Select All
                                                </label>
                                                @foreach ($columnArray as $column)
                                                    <label class="msd_options_option msd_options_option-check">
                                                        {{ $column }}
                                                        <input id="column-{{ $column }}" type="checkbox"
                                                               name="selectedColumns[]" value="{{ $column }}"
                                                               class="msd_options_checkbox js-msdCheck" checked>
                                                    </label>
                                                @endforeach
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <h4 class="title-cols text-center">Columns</h4>
                                <div class="column-select-container">
                                    <div class="form-group mt-3 me-3 sort-block-col-padding block-column-wrapper"
                                         style="min-width: 330px;">
                                        <div class="mt-2">
                                            <h4 class="title-cols text-center">Sort Columns</h4>
                                            <h6 class="label-white mt-2">Select Column</h6>
                                            <select id="sort_column" class="form-control">
                                                <option value="">Select Column</option>
                                                @foreach ($columnArray as $column)
                                                    <option value="{{ $column }}">{{ $column }}</option>
                                                @endforeach
                                            </select>
                                        </div>
                                        <div class="mt-3">
                                            <h6 class="label-white mt-2">Sort Direction</h6>
                                            <select id="sort_direction" class="form-control">
                                                <option value="">None</option>
                                                <option value="ascending">Ascending</option>
                                                <option value="descending">Descending</option>
                                            </select>
                                        </div>
                                    </div>
                                    @foreach ($columnArray as $column)
                                        @php
                                            $formattedColumn = str_replace(' ', '', $column);
                                        @endphp
                                        <div class="form-group mt-3 me-3 block-column-wrapper">
                                            <h6 for="column-{{ $formattedColumn }}"
                                                class="label-white fs-5">{{ $column }}</h6>
                                            <!-- new Radio Btns -->
                                            <div class="mt-3 form-group mt-1 input-group-text p-0 px-2 w-100">
                                                <div class="form-check form-check-inline d-flex align-items-center">
                                                    <input class="form-check-input" type="radio"
                                                           name="column-type-{{ $formattedColumn }}"
                                                           id="text-value-input-{{ $formattedColumn }}"
                                                           value="text">
                                                    <label class="form-check-label"
                                                           for="text-value-input-{{ $formattedColumn }}">Text
                                                        Value Input</label>
                                                </div>
                                                <div class="form-check form-check-inline d-flex align-items-center">
                                                    <input class="form-check-input" type="radio"
                                                           name="column-type-{{ $formattedColumn }}"
                                                           id="text-value-number-{{ $formattedColumn }}"
                                                           value="number">
                                                    <label class="form-check-label"
                                                           for="text-value-number-{{ $formattedColumn }}">Number
                                                        Value Input</label>
                                                </div>
                                                <div class="form-check form-check-inline d-flex align-items-center">
                                                    <input class="form-check-input" type="radio"
                                                           name="column-type-{{ $formattedColumn }}"
                                                           id="none-{{ $formattedColumn }}" value="none">
                                                    <label class="form-check-label"
                                                           for="text-value-number-{{ $formattedColumn }}">None</label>
                                                </div>
                                            </div>
                                            <div class="mt-2">
                                                <h6 class="label-white mt-2">Select rule</h6>
                                                <select id="column-{{ $formattedColumn }}"
                                                        class="form-control column-select"
                                                        data-column="{{ $column }}">
                                                    <option value="none">none</option>
                                                    <option value="Group">Group</option>
                                                    <option value="Min">Min</option>
                                                    <option value="Max">Max</option>
                                                    <option value="Sum">Sum</option>
                                                    <option value="Average">Average</option>
                                                    <option value="Count">Count</option>
                                                </select>
                                            </div>
                                            <div class="mt-2">
                                                <h6 class="label-white mt-2">Filter column</h6>
                                                <input type="text" id="filter-{{ $formattedColumn }}"
                                                       class="form-control column-filter-input"
                                                       data-column="{{ $column }}"
                                                       placeholder="Search...">
                                                <h6 class="label-white mt-2">Filter option</h6>
                                                <div class="input-group-append">
                                                    <div class="input-group-text py-0 mt-2">
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input filter-option"
                                                                   type="radio"
                                                                   name="filter-{{ $formattedColumn }}"
                                                                   id="exact-{{ $formattedColumn }}"
                                                                   value="exact">
                                                            <label class="form-check-label mt-1"
                                                                   for="exact-{{ $formattedColumn }}">Exact</label>
                                                        </div>
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input filter-option"
                                                                   type="radio"
                                                                   name="filter-{{ $formattedColumn }}"
                                                                   id="contains-{{ $formattedColumn }}"
                                                                   value="contains" checked>
                                                            <label class="form-check-label mt-1"
                                                                   for="contains-{{ $formattedColumn }}">Contains</label>
                                                        </div>
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input filter-option"
                                                                   type="radio"
                                                                   name="filter-{{ $formattedColumn }}"
                                                                   id="start-with-{{ $formattedColumn }}"
                                                                   value="start_with">
                                                            <label class="form-check-label mt-1"
                                                                   for="start-with-{{ $formattedColumn }}">Start
                                                                with</label>
                                                        </div>
                                                        <div class="form-check form-check-inline">
                                                            <input class="form-check-input filter-option"
                                                                   type="radio"
                                                                   name="filter-{{ $formattedColumn }}"
                                                                   id="between-{{ $formattedColumn }}"
                                                                   value="between">
                                                            <label class="form-check-label mt-1"
                                                                   for="between-{{ $formattedColumn }}">Between</label>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <div id="between-inputs-{{ $formattedColumn }}"
                                                 style="display: none;">
                                                <h6 class="label-white mt-2">From</h6>
                                                <input type="text" id="from-{{ $formattedColumn }}"
                                                       class="form-control mt-1"
                                                       placeholder="From">
                                                <h6 class="label-white mt-2">To</h6>
                                                <input type="text" id="to-{{ $formattedColumn }}"
                                                       class="form-control mt-1"
                                                       placeholder="To">
                                            </div>
                                        </div>
                                    @endforeach
                                </div>

                            </div>
                            <div class="form-group mt-3 d-none isChart w-100">
                                <h4 class="title-cols mt-3 text-center">Chart setting</h4>
                                <div class="d-flex flex-wrap justify-content-center align-items-center">
                                    <fieldset class="me-4">
                                        <legend>Order by</legend>
                                        <div id="orderByWrapper" class="form-group mt-3">
                                            <!-- Label for selecting the field to sort by -->
                                            <label for="orderByChartField" class="label-white">Choose field to
                                                order by:</label>
                                            <select id="orderByChartField" class="form-control mb-2">
                                                @foreach ($columnArray as $column)
                                                    <option value="{{ $column }}">{{ $column }}</option>
                                                @endforeach
                                            </select>

                                            <!-- Label for selecting the sorting direction -->
                                            <label for="orderByChartDirection" class="label-white mt-3">Select
                                                sort direction:</label>
                                            <select id="orderByChartDirection" class="form-control">
                                                <option value="none">None</option>
                                                <option value="asc">Ascending (A → Z / 0 → 9)</option>
                                                <option value="desc">Descending (Z → A / 9 → 0)</option>
                                            </select>
                                        </div>
                                    </fieldset>

                                    <fieldset class="me-4">
                                        <legend>Datasets</legend>
                                        <!-- New Radio Btns dataset -->
                                        <div class="mt-2 form-group mt-1 input-group-text p-0 px-2 w-100">
                                            <div class="form-check form-check-inline d-flex align-items-center">
                                                <input class="form-check-input" type="radio" name="dataset-type"
                                                       id="text-value-input-dataset" value="text">
                                                <label class="form-check-label" for="text-value-input-dataset">Text
                                                    Value Input</label>
                                            </div>
                                            <div class="form-check form-check-inline d-flex align-items-center">
                                                <input class="form-check-input" type="radio" name="dataset-type"
                                                       id="text-value-number-dataset" value="number">
                                                <label class="form-check-label" for="text-value-number-dataset">Number
                                                    Value Input</label>
                                            </div>
                                            <div class="form-check form-check-inline d-flex align-items-center">
                                                <input class="form-check-input" type="radio" name="dataset-type"
                                                       id="dropdownColumn"
                                                       value="dropdown">
                                                <label class="form-check-label" for="dropdownColumn">Dropdown</label>
                                            </div>
                                            <div class="form-check form-check-inline d-flex align-items-center">
                                                <input class="form-check-input" type="radio" name="dataset-type"
                                                       id="none-input-dataset" value="none">
                                                <label class="form-check-label"
                                                       for="text-value-number-dataset">None</label>
                                            </div>
                                        </div>
                                        <div class="form-group mt-3 w-100">
                                            <label for="datasets-col" class="label-white">Select Datasets
                                                Column</label>
                                            <select id="datasets-col" class="form-control" name="datasets">
                                                @foreach ($columnArray as $column)
                                                    <option value="{{ $column }}">{{ $column }}</option>
                                                @endforeach
                                            </select>
                                        </div>

                                        <div class="msd form-group mt-3 mb-0 w-100 d-none" id="dropdownWrapper">
                                            <h6 class="label-white">Select Dropdown Filter Values</h6>
                                            <label class="msd_label dropdown-label js-msd">Select Dropdown Filter
                                                Values</label>
                                            <div class="msd_options_container js-msds">
                                                <input type="text" class="filter-input" placeholder="Filter values">
                                                <div class="msd_options" id="customMultiSelectList">
                                                </div>
                                            </div>
                                        </div>

                                        <div class="form-group mt-3 w-100">
                                            <h6 class="label-white">Dataset Query Values</h6>
                                            <input type="text" id="dataset_query" class="form-control"
                                                   placeholder="Enter values separated by commas">
                                        </div>
                                        <label class="label-white mt-2">Dataset Operator</label>
                                        <div class="form-group mt-1 input-group-text w-100">
                                            <div class="form-check">
                                                <input class="form-check-input" type="radio"
                                                       name="dataset_operator"
                                                       id="dataset_operator_where_in" value="where_in" checked>
                                                <label class="form-check-label mt-1 me-3"
                                                       for="dataset_operator_where_in">where_in</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="radio"
                                                       name="dataset_operator"
                                                       id="dataset_operator_where_not_in" value="where_not_in">
                                                <label class="form-check-label mt-1 me-3"
                                                       for="dataset_operator_where_not_in">where_not_in</label>
                                            </div>
                                        </div>
                                    </fieldset>
                                    <fieldset class="me-4">
                                        <legend>Y-axis</legend>
                                        <div class="form-group w-100">
                                            <h6 for="labels" class="label-white">Select Labels Column</h6>
                                            <select id="labels" class="form-control" name="labels">
                                                @foreach ($columnArray as $column)
                                                    <option value="{{ $column }}">{{ $column }}</option>
                                                @endforeach
                                            </select>
                                        </div>

                                        <div class="form-group mt-3 w-100">
                                            <h6 class="label-white">Label Operator</h6>
                                            <select id="label_operator" class="form-control">
                                                <option value="none">none</option>
                                                <option value="Min">Min</option>
                                                <option value="Max">Max</option>
                                                <option value="Sum">Sum</option>
                                                <option value="Average">Average</option>
                                                <option value="Count">Count</option>
                                            </select>
                                        </div>
                                    </fieldset>
                                    <fieldset class="me-4">
                                        <legend>X-axis</legend>
                                        <!-- New Radio Btns x -->
                                        <div class="mt-3 form-group mt-1 input-group-text p-0 px-2 w-100">
                                            <div class="form-check form-check-inline d-flex align-items-center">
                                                <input class="form-check-input" type="radio" name="x-axis-type"
                                                       id="text-value-input-x-axis" value="text">
                                                <label class="form-check-label" for="text-value-input-x-axis">Text
                                                    Value Input</label>
                                            </div>
                                            <div class="form-check form-check-inline d-flex align-items-center">
                                                <input class="form-check-input" type="radio" name="x-axis-type"
                                                       id="text-value-number-x-axis" value="number">
                                                <label class="form-check-label" for="text-value-number-x-axis">Number
                                                    Value Input</label>
                                            </div>
                                            <div class="form-check form-check-inline d-flex align-items-center">
                                                <input class="form-check-input" type="radio" name="x-axis-type"
                                                       id="none-input-x-axis" value="none">
                                                <label class="form-check-label"
                                                       for="text-value-number-x-axis">None</label>
                                            </div>
                                        </div>
                                        <div class="form-group w-100 mt-3">
                                            <h6 class="label-white">Select X-axis Column</h6>
                                            <select id="x-axis" class="form-control" name="x-axis">
                                                @foreach ($columnArray as $column)
                                                    <option value="{{ $column }}">{{ $column }}</option>
                                                @endforeach
                                            </select>
                                        </div>

                                        <div class="form-group mt-3 w-100" id="x-axis-query-wrapper">
                                            <h6 class="label-white">X-axis Query Values</h6>
                                            <input type="text" id="x-axis_query" class="form-control"
                                                   placeholder="Enter values separated by commas">
                                        </div>
                                        {{--  New fields when "where" radio is cheked--}}
                                        @php
                                            $timeRanges = [
                                               'hours' => 'Hours',
                                                'days' => 'Days',
                                                'months' => 'Months',
                                                'year' => 'Year',
                                                'last hour' => 'Last Hour',
                                                'last day' => 'Last Day',
                                                'last week' => 'Last Week',
                                                'last month' => 'Last Month',
                                                'last year' => 'Last Year',
                                                'today' => 'Today',
                                                'current week' => 'Current Week',
                                                'current month' => 'Current Month',
                                                'current year' => 'Current Year',
                                            ];
                                        @endphp
                                        <div class="form-group mt-3 w-100" id="time-range-wrapper"
                                             style="display:none;">
                                            <h6 class="label-white">Select Time Range</h6>
                                            <select id="time-range" class="form-control">
                                                <option value="none">Select Time Range</option>
                                                @foreach ($timeRanges as $value => $label)
                                                    <option value="{{ $value }}">{{ $label }}</option>
                                                @endforeach
                                            </select>
                                            <p id="errorTimeRange" class="text-danger my-1"></p>
                                        </div>

                                        <div class="form-group mt-3 w-100 align-items-center justify-content-between flex-wrap"
                                             id="from-to-wrapper" style="display:none;">
                                            <div>
                                                <h6 class="label-white">From</h6>
                                                <input type="number" id="from" class="form-control">
                                            </div>
                                            <div>
                                                <h6 class="label-white">To</h6>
                                                <input type="number" id="to" class="form-control">
                                            </div>
                                        </div>
                                        <p id="errorFromTo" style="display:none;" class="text-danger my-1 basic-100"></p>
                                        <h6 class="label-white mt-3">X-axis Operator</h6>
                                        <div class="form-group mt-1 input-group-text w-100">
                                            <div class="form-check">
                                                <input class="form-check-input" type="radio"
                                                       name="x_axis_operator"
                                                       id="x_axis_operator_where_in" value="where_in" checked>
                                                <label class="form-check-label mt-1 me-3"
                                                       for="x_axis_operator_where_in">where_in</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="radio"
                                                       name="x_axis_operator"
                                                       id="x_axis_operator_where_not_in" value="where_not_in">
                                                <label class="form-check-label mt-1 me-3"
                                                       for="x_axis_operator_where_not_in">where_not_in</label>
                                            </div>
                                            <div class="form-check">
                                                <input class="form-check-input" type="radio"
                                                       name="x_axis_operator"
                                                       id="x_axis_operator_where" value="where">
                                                <label class="form-check-label mt-1 me-3"
                                                       for="x_axis_operator_where">where</label>
                                            </div>
                                        </div>
                                    </fieldset>
                                </div>

                            </div>
                            {{--                                </div>--}}
                            {{--                            </div>--}}
                            {{--                                --}}{{-- SQL Textarea--}}
                            {{--                                <div class="tab-content pt-3" id="queryTabsContent">--}}
                            {{--                                    <div class="tab-pane fade" id="sql" role="tabpanel">--}}
                            {{--                                        <textarea id="customSqlQuery" class="form-control" rows="4" placeholder="Write your SQL function here..." style="resize: none"></textarea>--}}
                            {{--                                    </div>--}}
                            {{--                                </div>--}}

                            {{--Alert block--}}
                            <div class="alert alert-danger d-none" id="error-apply" role="alert"
                                 style="width: max-content; margin: auto; margin-top: 10px;">
                            </div>
                            <button type="submit" class="btn btn-primary mt-4 apply-filter">Apply Filter</button>
                        </form>
                    @else
                        <p class="text-center label-white">Unfortunately, there are no columns in this data source.
                            Please add the necessary columns for dataset configuration.</p>
                    @endif
                </div>

            </div>
        </div>
    </div>

    <!-- Modal for Adding a Column -->
    <div class="modal fade" id="addColumnModal" tabindex="-1" aria-labelledby="addColumnModalLabel" aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header flex-column">
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    <h5 class="modal-title" id="addColumnModalLabel">Add New Column</h5>
                    @if($dataSource->data)
                        <span class="text-warning text-center">
                                <strong>Warning!</strong>
                       The new column will only populate after loading a new dataset. If the dataset has already been loaded, this column will remain empty.
                        </span>
                    @endif

                </div>
                <div class="modal-body">
                    <input type="text" id="newColumn" class="form-control" placeholder="New Column" required>
                </div>
                <span class="text-danger text-center pt-0 pb-2 d-block fw-bold error-add-column"></span>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" id="addColumnBtn" class="btn btn-primary">Add Column</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal for Updating a Column -->
    <div class="modal fade" id="updateColumnModal" tabindex="-1" aria-labelledby="updateColumnModalLabel"
         aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="updateColumnModalLabel">Update Column Name</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <input type="text" id="oldColumn" class="form-control" placeholder="Old Column" readonly>
                    <input type="text" id="newColumnUpdate" class="form-control mt-2" placeholder="New Column Name"
                           required>
                </div>
                <span class="text-danger text-center pt-0 pb-2 d-block fw-bold error-update-column"></span>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" id="updateColumnBtn" class="btn btn-primary">Update Column</button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal for Deleting a Column -->
    <div class="modal fade" id="deleteColumnModal" tabindex="-1" aria-labelledby="deleteColumnModalLabel"
         aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="deleteColumnModalLabel">Delete Column</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Are you sure you want to delete the column: <strong id="columnToDeleteName"></strong>?
                    Warning: Deleting this column will also remove all datasets that contain it.
                    <input type="hidden" id="columnToDelete">
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" id="deleteColumnBtn" class="btn btn-danger">Delete Column</button>
                </div>
            </div>
        </div>
    </div>

    <div class="modal fade" id="fileUploadModal" tabindex="-1" aria-labelledby="fileUploadModalLabel"
         aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="fileUploadModalLabel">File Upload</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <form id="uploadForm" enctype="multipart/form-data">
                        <div>
                            <label for="upload" class="btn btn-primary">
                                Upload File
                                <input type="file" id="upload" style="display: none;">
                            </label>
                            <small class="text-end d-block pt-2">
                                Supported formats: JSON, CSV, XLS, XLSX.<br>
                                Maximum file size: <strong>15 MB</strong> for XLS and XLSX.<br>
                                Maximum file size: <strong>100 MB</strong> for JSON and CSV.
                            </small>
                        </div>
                        <!-- Files selected -->
                        <div class="files">
                            <h5 class="text-center p-0 m-0">File Selected</h5>
                            <ul></ul>
                            <span class="d-block text-center text-danger" id="fileSizeError"></span>
                        </div>
                        <div class="form-check mt-3 d-none" id="clearDataWrapper">
                            <input class="form-check-input" type="checkbox" value="" id="clearDataCheckbox">
                            <label class="form-check-label m-0" for="clearDataCheckbox">
                                Clear existing dataset before upload
                            </label>
                            <small class="form-text text-warning" style="font-size: 12px;">
                                If checked, all previously uploaded data for this dataset will be deleted before
                                importing the new file.
                            </small>
                        </div>

                        <!-- Submit button -->
                        <input type="submit" value="Upload" name="submit" id="submit" class="btn btn-primary m-auto"
                               style="display: none;">
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                </div>
            </div>
        </div>
    </div>

    <div class="modal fade" id="notificationModal" tabindex="-1" role="dialog" aria-labelledby="notificationModalLabel"
         aria-hidden="true">
        <div class="modal-dialog" role="document">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="notificationModalLabel">Confirmation</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    <p id="notificationMessage">Are you sure you want to clear the data source?</p>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    <button type="button" class="btn btn-disable" id="confirmClearBtn">Clear</button>
                </div>
            </div>
        </div>
    </div>


    <div class="modal fade" id="deleteOptionModal" tabindex="-1" aria-labelledby="deleteOptionModalLabel"
         aria-hidden="true">
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="deleteOptionModalLabel">Delete Option</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body">
                    Are you sure you want to delete the selected option?
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="button" id="confirmDeleteOptionBtn" class="btn btn-danger">Delete Option</button>
                </div>
            </div>
        </div>
    </div>

@endsection


<script>
    var builder = @json($builder);
    var tenants = @json($tenants);
    var dataSource = @json($dataSource);
    var dataSets = @json($datasets);
    var columnArray = [];
    @if ($dataSource && is_string($dataSource->columns) && strlen($dataSource->columns) > 0)
    var columnArray = @json($columnArray);
    @endif
</script>
