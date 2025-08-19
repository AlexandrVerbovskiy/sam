@extends('layouts.header')
@push('styles')
    <link href="{{ asset('css/loader.css')}}" rel="stylesheet" type="text/css">
    <link href="{{ asset('css/builder-select.css')}}" rel="stylesheet" type="text/css">
@endpush
@push('scripts')
    <script src="{{ asset('/js/builder.js') }}" defer></script>
    <script src="{{ asset('/js/save-builder.js') }}" defer></script>
@endpush
@section('content')
    @php
        $projectId = request()->query('project');
        $projectBlock;
    @endphp

    <div id="notif"></div>
    <div class="hide-field-project" style="width: 0; height: 0; opacity: 0"></div>
    <div class="build-header">
        <div class="sidebar">
            <div class="sidebar-logo"></div>
            <div class="sidebar-title">Dashboard Builder</div>
        </div>
        <div class="right-part-header">
            <div class="header-width">
                <span class="header-width-name">Width</span>
                <span id="widthValue">
                    540px
                </span>
                <div style="position:relative; width: 120px;">
                    <div class="range-slider_line">
                        <div id="slider_line" class="range-slider_line-fill"></div>
                    </div>
                    <input class="range-header" id="range-width" type="range" name=""
                           onChange="rangeSlideWidth(this.value)" onmousemove="rangeSlideWidth(this.value)"
                           value="540" min="0" max="1000">
                </div>
            </div>
            <div class="header-scale header-width">
                <span class="header-width-name">Scale</span>
                <span id="scaleValue">540px</span>
                <div style="position:relative; width: 120px;">
                    <div class="range-slider_line">
                        <div id="slider_line-scale" class="range-slider_line-fill"></div>
                    </div>
                    <input class="range-header" id="range-scale" type="range" name=""
                           onChange="rangeSlideScale(this.value)" onmousemove="rangeSlideScale(this.value)"
                           value="540" min="0" max="1000">
                </div>
            </div>
            <div class="info-id-block">
                <span class="info-id-block"></span>
            </div>
            @if( isset($tenants))
                <div class="select-block" style="justify-content: start; flex-grow: 1; gap: 5px;">
                    <div class="select-title">Tenant:</div>
                    <select class="field__select ellipsis-text" name="width" id="tenant" style="width: 200px;">
                        <option value="0" selected>Choose tenant</option>
                        @foreach($tenants as $t)
                            <option value="{{$t->tenant}}">{{$t->tenant}}</option>
                        @endforeach
                    </select>
                </div>
            @endif
            <div class="info-id">
                <span class="info-id-parent-block"></span>
                <span class="info-id-text"></span>
            </div>


            @if($builder)
                <div class="d-flex">
                    {{--                <a id="download-html" href="/builder/export?id={{$builder->id}}">--}}
                    {{--                    <i class="fa fa-download" aria-hidden="true"></i>--}}
                    {{--                    Html--}}
                    {{--                </a>--}}
                    <a href="#" id="download-html" data-builder-id="{{ $builder->id }}">
                        <i class="fa fa-download" aria-hidden="true"></i>
                        Html
                    </a>
                    <div class="update-btn-block" data-toggle="modal"
                         data-target="#confirm-update-modal-block" data-id="{{$builder->id}}">
                        <div class="save-btn-header-save">
                            <div
                                    class="btn-open-modal update-btn-form"><span>Update</span>
                            </div>
                        </div>
                    </div>
                </div>
            @else
                <div class="save-btn-block">
                    {{--                <div class="save-btn-header-screenshot">--}}
                    {{--                    <div class="save-btn-img"></div>Screenshot--}}
                    {{--                </div>--}}
                    <div class="save-btn-header-save" data-toggle="modal"
                         data-target="#confirm-save-modal-block">
                        <div data-toggle="modal"
                             data-target="#confirm-save-modal-block"
                             class="btn-open-modal save-btn-builder"><span>Save</span></div>
                    </div>
                </div>
            @endif

            @php
                $topLanguages = [
                    ['code' => 'de', 'name' => 'German'],
                    ['code' => 'fr', 'name' => 'French'],
                    ['code' => 'en', 'name' => 'English'],
                    ['code' => 'tr', 'name' => 'Turkish'],
                    ['code' => 'it', 'name' => 'Italian'],
                    ['code' => 'es', 'name' => 'Spanish'],
                    ['code' => 'pl', 'name' => 'Polish'],
                    ['code' => 'ro', 'name' => 'Romanian'],
                    ['code' => 'nl', 'name' => 'Dutch'],
                    ['code' => 'el', 'name' => 'Greek'],
                    ['code' => 'custom', 'name' => 'Other (custom)'],
                ];
            @endphp

                    <!-- Modal for Download HTML -->
            <div class="modal fade" id="languageModal" tabindex="-1" aria-labelledby="languageModalLabel"
                 aria-hidden="true">
                <div class="modal-dialog">
                    <div class="modal-content">
                        <div class="modal-header">
                            <h5 class="modal-title" id="languageModalLabel">Select Language for Download</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>

                        <div class="modal-body">
                            <label for="languageSelect" class="form-label">Language</label>
                            <select class="form-control" id="languageSelect">
                                @foreach ($topLanguages as $lang)
                                    <option value="{{ $lang['code'] }}" {{ $lang['code'] === 'en' ? 'selected' : '' }}>{{ $lang['name'] }}</option>
                                @endforeach
                            </select>


                            <div id="customLangWrapper" class="mt-3 d-none">
                                <label for="customLangInput" class="form-label">Enter language code</label>
                                <input type="text" id="customLangInput" class="form-control" placeholder="e.g. az">
                                <smal id="errorInputLang" class="text-danger my-1"></smal>
                            </div>
                        </div>

                        <div class="modal-footer">
                            <button type="button" id="downloadBtn" class="btn btn-primary">Download</button>
                            <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
    <div class="build-main">
        <div class="build-main-sidebar">
            @include("components.settingsRow")
            @include("components.settingsColumn")
            @include("components.html")
            @include("components.image")
            @include("components.chart")
            @include("components.text-editor")
            @include("components.button")
            @include("components.table")
            @include("components.card")
            <div class="structure-build build-border">
                <h3 class="build-block-title">Structure</h3>
                <div class="build-block">
                    <div class="btn-build row-build" draggable="true">
                        <div class="row-img build-img"></div>
                        <span class="btn-build-text">Row</span>
                    </div>
                    <div class="btn-build column-build" draggable="true">
                        <div class="column-img build-img"></div>
                        <span class="btn-build-text">Column</span>
                    </div>
                </div>
            </div>
            <div class="structure-build build-border" id="elements-block" draggable="true">
                <h3 class="build-block-title">Elements</h3>
                <div class="build-block">
                    <div class="btn-build html-build disabled-btn-build" draggable="true">
                        <div class="html-img build-img"></div>
                        <span class="btn-build-text">HTML</span>
                    </div>
                    <div class="btn-build chart-build disabled-btn-build" draggable="true">
                        <div class="chart-img build-img"></div>
                        <span class="btn-build-text">Chart</span>
                    </div>
                    <div class="btn-build text-build disabled-btn-build" draggable="true">
                        <div class="text-img build-img"></div>
                        <span class="btn-build-text">Text Editor</span>
                    </div>
                    <div class="btn-build button-build disabled-btn-build" draggable="true">
                        <div class="button-img">Tr</div>
                        <span class="btn-build-text">Button</span>
                    </div>
                    <div class="btn-build image-build disabled-btn-build" draggable="true">
                        <div class="image-img build-img"></div>
                        <span class="btn-build-text">Image</span>
                    </div>
                    <div class="btn-build table-build disabled-btn-build" draggable="true">
                        <div class="table-img build-img"></div>
                        <span class="btn-build-text">Table</span>
                    </div>
                    <div class="btn-build card-build disabled-btn-build" draggable="true">
                        <div class="card-img build-img"></div>
                        <span class="btn-build-text">Card</span>
                    </div>
                </div>
            </div>
        </div>
        @if($builder)
            <div id="confirm-update-modal-block" class="modal fade" tabindex="-1" role="dialog"
                 aria-labelledby="confirm-save-modal-label" aria-hidden="true" style="position:absolute;">
                <div class="modal-dialog">
                    <div class="modal-content" style="position:relative;">
                        <div class="modal-header">
                            <h5 class="modal-title" id="confirm-save-modal-label">Update block:</h5>
                            <button type="button" class="close fa fa-close" data-dismiss="modal"
                                    aria-hidden="true"></button>
                        </div>
                        <div class="modal-body">
                            <div class="select-block mb-2">
                                <div class="select-title">Name builder</div>
                                <input type="text" class="field__select name-update-builder" style="width: 60%"
                                       value="{{$builder->name}}">
                            </div>
                            <div class="select-block mb-2">
                                <div class="select-title">Choose company</div>
                                <select class="field__select" name="company" id="company-update-name"
                                        style="width: 60%">
                                    @foreach($companies as $company)
                                        @if($company->id === $builder->company_id)
                                            <option value="{{$company->id}}"
                                                    data-project="{{ json_encode($company->projects) }}"
                                                    selected>{{$company->name}}</option>
                                        @endif
                                    @endforeach
                                </select>
                            </div>
                            <div class="select-block">
                                <div class="select-title">Choose project</div>
                                <select class="field__select" name="project" id="project-update-name"
                                        style="width: 60%">
                                    <option value="0">Choose Project</option>

                                    @foreach($companies as $company)
                                        @if($company->id === $builder->company_id)
                                            @foreach($company->projects as $project)
                                                @if($project->id === $builder->project_id)
                                                    <option value="{{$project->id}}"
                                                            selected>{{$project->name}}</option>
                                                @else
                                                    <option value="{{$project->id}}">{{$project->name}}</option>
                                                @endif
                                            @endforeach
                                        @endif
                                    @endforeach

                                </select>
                            </div>
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-cancel" data-dismiss="modal">Reject</button>
                            <button type="submit" class="btn btn-primary update-btn-builder" data-id="{{$builder->id}}"
                                    data-dismiss="modal">Update
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            <div class="build-main-field" data-id="{{$builder->id}}">
                <div class="box-builder loader-hidden">
                    <div class="loader-item"></div>
                </div>
                <div class="drop-wrapper">
                    {!! $builder->data !!}
                </div>
            </div>
        @else
            <div class="build-main-field">
                <div class="box-builder loader-hidden">
                    <div class="loader-item"></div>
                </div>
                <div class="drop-wrapper">
                    <div class="temp-title">
                        <h2 class="img-drop">+</h2>
                        Just drag and drop the elements
                    </div>
                </div>
            </div>
        @endif

    </div>
    <div id="confirm-save-modal-block" class="modal fade" tabindex="-1" role="dialog"
         aria-labelledby="confirm-save-modal-label" aria-hidden="true" style="position:absolute;">
        <div class="modal-dialog">
            <div class="modal-content" style="position:relative;">
                <div class="modal-header">
                    <h5 class="modal-title" id="confirm-save-modal-label">Save block:</h5>
                    <button type="button" class="close fa fa-close" data-dismiss="modal" aria-hidden="true"></button>
                </div>
                <div class="modal-body">
                    <div class="select-block mb-2">
                        <div class="select-title">Name builder</div>
                        <input type="text" class="field__select name-builder" style="width: 60%" value="">
                    </div>
                    <div class="select-block mb-2">
                        <div class="select-title">Choose company</div>
                        @if($projectId)
                            <select class="field__select" name="company" readonly id="company-update-name"
                                    style="width: 60%">
                                @foreach($companies as $company)
                                    @foreach($company->projects as $project)
                                        @if($project->id == $projectId)
                                            @php $projectBlock = $project; @endphp
                                            <option value="{{$company->id}}" selected>{{$company->name}}</option>
                                        @endif
                                    @endforeach
                                @endforeach
                            </select>
                        @else
                            <select class="field__select" name="company" id="company-update-name" style="width: 60%">
                                <option value="0">Choose Company</option>
                                @foreach($companies as $company)
                                    <option value="{{$company->id}}"
                                            data-project="{{ json_encode($company->projects) }}">{{$company->name}}</option>
                                @endforeach
                            </select>
                        @endif

                    </div>
                    <div class="select-block">
                        <div class="select-title">Choose project</div>
                        @if($projectId && isset($projectBlock))
                            <select class="field__select" name="project" readonly id="project-update-name"
                                    style="width: 60%">
                                <option selected value="{{$projectBlock->id}}">{{$projectBlock->name}}</option>
                            </select>
                        @else
                            <select class="field__select" name="project" id="project-update-name" style="width: 60%">
                                <option value="0">Choose Project</option>
                            </select>
                        @endif

                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-cancel" data-dismiss="modal">Reject</button>
                    <button type="submit" class="btn btn-primary save-btn-builder-form" data-dismiss="modal" disabled>
                        Save
                    </button>
                </div>
            </div>
        </div>
    </div>
@endsection

@php
    $json = [];
@endphp

@if($builder)
    @php
        $json = $builder->json;
    @endphp
@endif

<script>
    var builderJson = @json($json);
</script>

