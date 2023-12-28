<div class="structure-build build-border" id="settings-image" style="position: relative;">
    <div class="delete-btn delete-image">Delete Image</div>
    <div class="settings-title">
        <div class="image-img build-img"></div>
        <span class="btn-build-text" style="padding-left: 10px;">Image Settings</span>
    </div>
    <ul id="tabs-nav-image" class="settings-btn-block" style="justify-content: flex-start; gap: 20px;">
        <li><a href="#tab1-image-layout">Layout</a></li>
        <li class="advanced-image-block"><a href="#tab2-image-style">Style</a></li>
    </ul> <!-- END tabs-nav-image -->
    <div class="build-block" id="tabs-content-image">
        <div id="tab1-image-layout" class="tab-content-image">
            <div class="select-block">
                <button class="move-img-up move-btn">Move Image up <i class="fa-solid fa-arrow-up"></i></button>
                <button class="move-img-down move-btn">Move Image down <i class="fa-solid fa-arrow-down"></i></button>
            </div>
            <div class="select-block">
            <button class="img-file-upload">
                <input type="file" class="img-file-input">Choose Image
            </button>
            </div>
            <div class="select-block">
                <div class="adv-header-block">
                    <div class="select-title margin-padding">Unit for width and height</div>
                    <select  class="field__select" name="height" id="margin-item">
                        <option value="px" selected>px</option>
                        <option value="%">%</option>
                    </select>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Width</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="width-up"></div>
                    <div class="select-title width-img-result" contenteditable="true">80</div>
                    <div class="width-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Height</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="height-up"></div>
                    <div class="select-title height-img-result" contenteditable="true">80</div>
                    <div class="height-down"></div>
                </div>
            </div>

            <div class="select-block">
                <div class="select-title">Left</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="left-img-up"></div>
                    <div class="select-title left-img-result" contenteditable="true">0%</div>
                    <div class="left-img-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Top</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="top-img-up"></div>
                    <div class="select-title top-img-result" contenteditable="true">0%</div>
                    <div class="top-img-down"></div>
                </div>
            </div>

            <div class="select-block"style="justify-content: flex-end">
                <label for="text-center" class="label-input">
                    <input type="checkbox" id="img-center" class="settings-checkbox" name="checkbox-group" value="auto" />
                    <span class="label-center-text">Center image horizontally</span>
                </label>
            </div>

            <div class="select-block" style="align-items: center; color:#fff;">
                <div class="select-title">Object Fit</div>
                <div style="display: flex; gap: 20px;">
                    <label for="r1" class="label-input object-fit">
                        <input type="radio" id="r1" name="cover-img" value="cover" checked />
                        <span class="label-text">Cover</span>
                    </label>
                    <label for="r2" class="label-input object-fit">
                        <input type="radio" id="r2" name="cover-img" value="contain" />
                        <span class="label-text">Contain</span>
                    </label>
                </div>
            </div>

        </div>
        <div id="tab2-image-style" class="tab-content-image">
{{--            <div class="select-block">--}}
{{--                <div class="select-title">Top</div>--}}
{{--                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">--}}
{{--                    <div class="top-up"></div>--}}
{{--                    <div class="select-title top-img-result">30</div>--}}
{{--                    <div class="top-down"></div>--}}
{{--                </div>--}}
{{--            </div>--}}
{{--            <div class="select-block">--}}
{{--                <div class="select-title">Left</div>--}}
{{--                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">--}}
{{--                    <div class="left-up"></div>--}}
{{--                    <div class="select-title left-img-result">30</div>--}}
{{--                    <div class="left-down"></div>--}}
{{--                </div>--}}
{{--            </div>--}}
            <div class="select-block">
                <div class="select-title">Border</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="border-up"></div>
                    <div class="select-title border-img-result">1</div>
                    <div class="border-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="adv-header-block" style="margin-bottom: 0px;">
                    <div class="select-title margin-padding">Unit for border radius</div>
                    <select  class="field__select" name="height" id="margin-item">
                        <option value="px" selected>px</option>
                        <option value="%">%</option>
                    </select>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Border radius</div>

                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="border-img-radius-up"></div>
                    <div class="select-title border-radius-img-result">1</div>
                    <div class="border-img-radius-down"></div>
                </div>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Border Color</div>
                <div class="global-color-wrapper">
                    <div class="select-title" style="text-align: center">Color</div>
                    <input id="shape-color" type="color" value="#404349" placeholder="Color">
                </div>
            </div>
        </div>
    </div>
</div>