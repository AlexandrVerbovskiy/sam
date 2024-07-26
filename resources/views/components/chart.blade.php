@push('styles')
    <link href="{{ asset('css/chart.css')}}" rel="stylesheet" type="text/css">
    <script src="{{ asset('/js/libs/xlsx.full.min.js') }}" defer></script>
@endpush
<div class="structure-build build-border" id="settings-chart" style="position: relative;">
    <div class="delete-btn delete-chart">Delete Chart</div>
    <div class="settings-title">
        <div class="chart-img build-img"></div>
        <span class="btn-build-text" style="padding-left: 10px;">Chart Settings</span>
    </div>
    <ul id="tabs-nav-chart" class="settings-btn-block" style="justify-content: flex-start; gap: 20px;">
        <li><a href="#tab1-chart-setting">Setting</a></li>
        <li class="advanced-image-block"><a href="#tab2-chart-style">Style</a></li>
        <li class="advanced-image-block"><a href="#tab3-chart-table">Table</a></li>
    </ul> <!-- END tabs-nav-image -->
    <div class="build-block" id="tabs-content-chart">
        <div id="tab1-chart-setting" class="tab-content-chart">
            <div class="select-block" style="flex-direction: column;">
                <div class="file-upload">
                    <label>
                        <input type="file" name="file" onchange=read(this) id="fileUpload">
                        <span>Upload CSV or XLSX file</span>
                    </label>
                </div>
{{--                <span class="file-upload-note">You can upload csv or xlsx file</span>--}}
                <span class="error-csv"></span>
                <div class="output"></div>
            </div>
            <button id="loadDataFromTable">Load Data From Table</button>
            <div class="select-block">
                <button class="move-chart-up move-btn">Move Chart up <i class="fa-solid fa-arrow-up"></i></button>
                <button class="move-chart-down move-btn">Move Chart down <i class="fa-solid fa-arrow-down"></i></button>
            </div>
            <div class="select-block">
                <div class="select-title">Chart type:</div>
                <select class="field__select" name="type-chart" id="type-chart">
                    <option value="line" selected>Line</option>
                    <option value="bar">Bar</option>
                    <option value="doughnut">Doughnut</option>
                    <option value="polarArea">Polar Area</option>
                    <option value="bubble">Bubble</option>
                    <option value="pie">Pie</option>
                    <option value="radar">Radar</option>
                    <option value="scatter">Scatter</option>
                </select>
            </div>
{{--            <div>--}}
{{--                <label for="pie-chart" class="label-input">--}}
{{--                    <input type="checkbox" id="pie-chart"--}}
{{--                           class="settings-checkbox"--}}
{{--                           name="checkbox-group"--}}
{{--                           value="false"--}}
{{--                    />--}}
{{--                    <span class="label-chart-title">Statistic chart (pie):</span>--}}
{{--                </label>--}}
{{--            </div>--}}
            <div>
                <label for="chart-title" class="label-input">
                    <input type="checkbox" id="chart-title"
                           class="settings-checkbox"
                           name="checkbox-group"
                           value="false"
                    />
                    <span class="label-chart-title">Chart title:</span>
                </label>
                <div class="chart-title-field">
                    <input type="text" class="field__select chart-title" value=""
                           placeholder="Chart title"
                           style="margin-top:5px; width: 100%;">
                </div>
            </div>
            <div>
                <label for="show-datasets" class="label-input">
                    <input type="checkbox" id="show-datasets"
                           class="settings-checkbox"
                           name="checkbox-group"
                           value="false"
                    />
                    <span class="label-show-datasets">Show datasets title:</span>
                </label>
            </div>
            <div class="x-axis-block">
                <div class="select-title">Labels for x axis:</div>
                <span>Separate the x-axis labels with a coma</span>
                <input type="text" class="field__select x-axis" placeholder="Enter x-axis" style="width: 100%;">
            </div>
            <div class="select-block">
                <div class="dataset-btn-block" style="margin: auto;">
                    <div class="add-info-xlabel" style="position: relative">+ Add extra data for X axis</div>
                </div>
            </div>
            <div class="extra-data-block-wrapper">

            </div>
{{--            <div class="extra-data-block">--}}
{{--                <div class="select-block">--}}
{{--                    <div class="select-title">Label:</div>--}}
{{--                    <div class="select-labels">--}}
{{--                        <select class="field__select" name="x-label-name" id="x-label-name">--}}
{{--                            <option value="" >Choose label x axis</option>--}}
{{--                            <option value="Mon">Mon</option>--}}
{{--                        </select>--}}
{{--                    </div>--}}
{{--                </div>--}}
{{--                <div class="select-block">--}}
{{--                    <div class="select-title">Title:</div>--}}
{{--                    <input type="text" class="field__select label-x-title" value="">--}}
{{--                </div>--}}
{{--                <div class="select-block">--}}
{{--                    <div class="select-title">Text:</div>--}}
{{--                    <input type="text" class="field__select label-x-text" value="">--}}
{{--                </div>--}}
{{--                <div class="select-block">--}}
{{--                    <div class="select-title">Link:</div>--}}
{{--                    <input type="text" class="field__select label-x-link" value="">--}}
{{--                </div>--}}
{{--            </div>--}}


            <div class="dataset-btn-block">
                <div class="add-dataset" style="position: relative">+ Add Dataset</div>
{{--                <div class="delete-dataset" style="position: relative">Delete Dataset</div>--}}
            </div>
            <div class="select-block select-block-chart">
                <div class="dataset-block">
                    <div class="delete-dataset" style="position: relative;margin-right: 5px;
                        margin-left: auto;">
                        Delete Dataset
                    </div>
                    <div class="chart-color">
                        <div class="select-title">Background Color</div>
                        <div class="global-color-wrapper chart-color-block" id="global-color">
                            <div class="select-title">Color</div>
                            <div class="hole-color-chart-back">
                                <input id="shape-color-chart-back" type="color" value="#4461F2" placeholder="Global color">
                            </div>
                        </div>
                    </div>
                    <div class="chart-color">
                        <div class="select-title">Border color</div>
                        <div class="global-color-wrapper chart-color-block" id="global-color">
                            <div class="select-title">Color</div>
                            <div class="hole-color-chart-border">
                                <input id="shape-color-chart-border" type="color" value="#4461F2" placeholder="Global color">
                            </div>
                        </div>
                    </div>
                    <div class="dataset-wrapper">
                        <div class="select-title">Title Dataset 1:</div>
                        <input type="text" placeholder="Enter dataset" class="field__select dataset-name">
                    </div>
                    <div class="dataset-btn-block">
                        <div class="add-dataset-coordinate" style="position: relative">+ Add Coordinate</div>
                        <div class="delete-dataset-coordinate" style="position: relative">Delete Coordinate</div>
                    </div>

                    <div class="dataset-coordinate">
                        <div class="dataset-coordinate-item">
                            <div class="y-axis-block">
                                <div class="select-title">Y axis:</div>
                                <input type="text" class="field__select y-axis">
                            </div>
                            <div class="extra-info-y-axis">+Add extra info</div>
                                        <div class="extra-data-block">
                                            <div class="select-block">
                                                <div class="select-title">Title:</div>
                                                <input type="text" class="field__select header-card" value="">
                                            </div>
                                            <div class="select-block">
                                                <div class="select-title">Text:</div>
                                                <input type="text" class="field__select text-card" value="">
                                            </div>
                                            <div class="select-block">
                                                <div class="select-title">Link:</div>
                                                <input type="text" class="field__select link-card" value="">
                                            </div>
                                            <button class="save-extra-y-label" id="save-extra-y-label">Save</button>
                                        </div>
                        </div>
                        <div class="dataset-coordinate-item">
                            <div class="y-axis-block">
                                <div class="select-title">Y axis:</div>
                                <input type="text" class="field__select y-axis">
                            </div>
                        </div>
                    </div>
                </div>

            </div>
            <button class="build-chart" id="build-chart">Build chart</button>
        </div>
        <div id="tab2-chart-style" class="tab-content-chart">
            <fieldset>
                <legend>Settings variable</legend>
                <div class="chart-color-text-select mb-3">
                    <div class="select-title">Text color</div>
                    <div class="global-color-wrapper chart-color-block mx-2" id="global-color">
                        <div class="select-title">Color</div>
                        <div class="hole-color-chart-back">
                            <input id="shape-color-select-text" type="color" value="#000" placeholder="Global color">
                        </div>
                    </div>
                </div>
                <div class="select-block mb-3">
                    <div class="select-title">Horizontal position:</div>
                    <select class="field__select" name="hor-select-pos-chart" id="hor-select-pos-chart">
                        <option value="left" selected="">Left</option>
                        <option value="right">Right</option>
                        <option value="center">Center</option>
                    </select>
                </div>
                <div class="select-block mb-3">
                    <div class="select-title">Vertical position:</div>
                    <select class="field__select" name="vertical-select-pos-chart" id="vertical-select-pos-chart">
                        <option value="top" selected="">Top</option>
                        <option value="bottom">Bottom</option>
                    </select>
                </div>
            </fieldset>
            <div class="select-block">
                <div class="select-title">Border</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="border-chart-up"></div>
                    <div class="select-title border-chart-result">1</div>
                    <div class="border-chart-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Border radius</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="border-chart-radius-up"></div>
                    <div class="select-title border-radius-chart-result">1</div>
                    <div class="border-chart-radius-down"></div>
                </div>
            </div>

{{--            <div class="select-block">--}}
{{--                <div class="select-title">Content Width</div>--}}
{{--                <select  class="field__select" name="width" id="content-width">--}}
{{--                    <option value="max-content" selected>max-content</option>--}}
{{--                    <option value="100%" >Full width</option>--}}
{{--                    <option value="50%">50%</option>--}}
{{--                    <option value="60%">60%</option>--}}
{{--                    <option value="70%">70%</option>--}}
{{--                    <option value="80%">80%</option>--}}
{{--                    <option value="90%">90%</option>--}}
{{--                </select>--}}
{{--            </div>--}}

            <div class="select-block">
                <div class="select-title">Content Width %</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="chart-width-up"></div>
                    <div class="select-title chart-width-result" contenteditable="true"></div>
                    <div class="chart-width-down"></div>
                </div>
            </div>
            <div class="select-block"style="justify-content: flex-end">
                <label for="full-width" class="label-input">
                    <input type="checkbox" id="full-width"
                           class="settings-checkbox"
                           name="checkbox-group"
                           value="100"
                    />
                    <span class="label-full-width">Full Width</span>
                </label>
            </div>

            <div class="select-block">
                <div class="select-title">Left</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="left-chart-up"></div>
                    <div class="select-title left-chart-result" contenteditable="true">0%</div>
                    <div class="left-chart-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Top</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="top-chart-up"></div>
                    <div class="select-title top-chart-result" contenteditable="true">0%</div>
                    <div class="top-chart-down"></div>
                </div>
            </div>
        </div>
        <div id="tab3-chart-table" class="tab-content-chart">
            <div class="dataset-btn-block">
                <div class="add-table" style="position: relative">Build Table</div>
                {{--                <div class="delete-dataset" style="position: relative">Delete Dataset</div>--}}
            </div>
        </div>
    </div>
</div>