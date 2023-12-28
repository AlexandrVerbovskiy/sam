@push('styles')
    <link href="{{ asset('css/text-button-editor.css')}}" rel="stylesheet" type="text/css">
@endpush
<div class="structure-build build-border" id="settings-button" style="position: relative;">
    <div class="delete-btn delete-button">Delete Button</div>
    <div class="settings-title">
        <div class="button-img build-img">Tr</div>
        <span class="btn-build-text" style="padding-left: 10px;">Button Settings</span>
    </div>
    <ul id="tabs-nav-button" class="settings-btn-block" style="justify-content: flex-start; gap: 20px;">
        <li><a href="#tab1-button-layout">Layout</a></li>
        <li class="advanced-button-block"><a href="#tab2-button-style">Style</a></li>
    </ul> <!-- END tabs-nav-button -->
    <div class="build-block" id="tabs-content-button">
        <div id="tab1-button-layout" class="tab-content-button">
            <div class="select-block">
                <button class="move-button-up move-btn">Move Button up <i class="fa-solid fa-arrow-up"></i></button>
                <button class="move-button-down move-btn">Move Button down <i class="fa-solid fa-arrow-down"></i></button>
            </div>
            <div class="select-block">
                <div class="select-title">Text button</div>
                <input type="text" value="button" class="text-btn-input">
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Background color</div>
                <div class="global-color-wrapper"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-back" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Border</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="border-up"></div>
                    <div class="select-title border-result">1</div>
                    <div class="border-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Border radius</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="border-btn-radius-up"></div>
                    <div class="select-title border-radius-btn-result">1</div>
                    <div class="border-btn-radius-down"></div>
                </div>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Border Color</div>
                <div class="global-color-wrapper" style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-border" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block color-btn" style="align-items: center">
                <div class="select-title">Color</div>
                <div class="global-color-wrapper"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-btn" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
        </div>
        <div id="tab2-button-style" class="tab-content-button">
            <div class="select-block" style="align-items: center; flex-direction: column">
                <div class="adv-header-block">
                    <div class="select-title margin-padding">Padding</div>
                    <select  class="field__select" name="height" id="padding-item">
                        <option value="px" selected>px</option>
                        <option value="rem">rem</option>
                        <option value="em">em</option>
                    </select>
                </div>
                <div class="margin-number-wrapper">
                    <div class="margin-number-item">
                        <input type="text" value="1" id="padding-top"/>
                        <span>Top</span>
                    </div>
                    <div class="margin-number-item">
                        <input type="text" value="1" id="padding-right"/>
                        <span>Right</span>
                    </div>
                    <div class="margin-number-item">
                        <input type="text" value="1" id="padding-bottom"/>
                        <span>Bottom</span>
                    </div>
                    <div class="margin-number-item">
                        <input type="text" value="1" id="padding-left"/>
                        <span>Left</span>
                    </div>
                    <div class="btn-link" id="margin-link"></div>
                </div>
            </div>

{{--            <div class="select-block">--}}
{{--                <div class="select-title">Line height</div>--}}
{{--                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">--}}
{{--                    <div class="line-height-up"></div>--}}
{{--                    <div class="select-title line-height-result">1</div>--}}
{{--                    <div class="line-height-down"></div>--}}
{{--                </div>--}}
{{--            </div>--}}
            <div class="select-block">
                <div class="select-title">Font size (px)</div>
                <input type="text" value="" placeholder="Ex:16px" class="font-size-input-btn">
            </div>
            <div class="select-block">
                <div class="select-title">Left</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="left-button-up"></div>
                    <div class="select-title left-button-result">0%</div>
                    <div class="left-button-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Top</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="top-button-up"></div>
                    <div class="select-title top-button-result">0%</div>
                    <div class="top-button-down"></div>
                </div>
            </div>

            <div class="select-block"style="flex-direction: column;">
                <label for="float-right-btn" class="label-input">
                    <input type="checkbox" id="float-right-btn" class="settings-checkbox" name="checkbox-group" value="100" />
                    <span class="label-full-width">Float Top Right</span>
                </label>
                <label for="float-bottom-right-btn" class="label-input">
                    <input type="checkbox" id="float-bottom-right-btn" class="settings-checkbox" name="checkbox-group" value="100" />
                    <span class="label-full-width">Float Bottom Right</span>
                </label>
                <label for="float-center-btn" class="label-input">
                    <input type="checkbox" id="float-center-btn" class="settings-checkbox" name="checkbox-group" value="100" />
                    <span class="label-full-width">Float Center</span>
                </label>
            </div>
        </div>
    </div>
</div>