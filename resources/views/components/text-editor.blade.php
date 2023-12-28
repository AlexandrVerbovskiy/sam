@push('styles')
{{--<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.3/css/all.min.css">--}}
{{--<link href="{{ asset('css/libs/libs_font-awesome_5.15.3_css_all.min.css')}}" rel="stylesheet" type="text/css">--}}
{{--    <link href="{{ asset('css/libs/libs_spectrum_1.8.1_spectrum.min.css')}}" rel="stylesheet" type="text/css">--}}
    <link href="{{ asset('css/text-button-editor.css')}}" rel="stylesheet" type="text/css">
{{--    <script src="{{ asset('/js/libs/spectrum.min.js') }}" defer></script>--}}
@endpush
<div class="structure-build build-border" id="settings-text" style="position: relative">
    <div class="delete-btn delete-text">Delete Text</div>
    <div class="settings-title">
        <div class="text-img build-img"></div>
        <span class="btn-build-text" style="padding-left: 10px;">Text Settings</span>
    </div>
    <ul id="tabs-nav-text" class="settings-btn-block" style="justify-content: flex-start; gap: 20px;">
        <li><a href="#tab1-text-layout">Layout</a></li>
        <li class="advanced-text-block"><a href="#tab2-text-style">Style</a></li>
    </ul> <!-- END tabs-nav-text -->
    <div class="build-block" id="tabs-content-text">
        <div id="tab1-text-layout" class="tab-content-text" style="width: 100%">
            <div class="select-block">
                <button class="move-text-up move-btn">Move Text Up <i class="fa-solid fa-arrow-up"></i></button>
                <button class="move-text-down move-btn">Move Text Down <i class="fa-solid fa-arrow-down"></i></button>
            </div>
            <div class="wrap-text">
                <div class="toolbar-text">
                    <div style="display: flex; justify-content: center;gap: 20px;margin-bottom: 7px;">
                        <button id="bold" title="Bold (Ctrl+B)"><i class="fa fa-bold"></i></button>
                        <button id="italic" title="Italic (Ctrl+I)"><i class="fa fa-italic"></i></button>
                        <button id="underline" title="Underline (Ctrl+U)"><i class="fa fa-underline"></i></button>
                    </div>
                    <div class="select-block" style="margin-bottom: 7px;">
                        <div class="select-title">Font family</div>
                        <select  class="field__select" name="fonts" id="fonts">
                            <option value="Arial" selected>Arial</option>
                            <option value="Georgia">Georgia</option>
                            <option value="Tahoma">Tahoma</option>
                            <option value="Times New Roman">Times New Roman</option>
                            <option value="Verdana">Verdana</option>
                            <option value="Impact">Impact</option>
                            <option value="Courier New">Courier New</option>
                        </select>
                    </div>

                    <div class="select-block" style="align-items: center;margin-bottom: 7px;">
                        <div class="select-title">Font Size</div>
                    <select class="field__select" name="size" id="size">
                        <option value="8">8</option>
                        <option value="10">10</option>
                        <option value="12">12</option>
                        <option value="14">14</option>
                        <option value="15">15</option>
                        <option value="16" selected>16</option>
                        <option value="17">17</option>
                        <option value="18">18</option>
                        <option value="18">19</option>
                        <option value="20">20</option>
                        <option value="21">21</option>
                        <option value="22">22</option>
                        <option value="23">23</option>
                        <option value="24">24</option>
                        <option value="25">25</option>
                        <option value="26">26</option>
                    </select>
                    </div>
                    <div class="select-block" style="align-items: center;margin-bottom: 7px;">
                        <div class="select-title">Font Color</div>
                        <input type="text" id="color">
                    </div>
                    <div style="display: flex; justify-content: center;gap: 20px;margin-bottom: 7px;">
                        <button id="align-left" title="Left"><i class="fa fa-align-left"></i></button>
                        <button id="align-center" title="Center"><i class="fa fa-align-center"></i></button>
                        <button id="align-right" title="Right"><i class="fa fa-align-right"></i></button>
                        <button id="list-ul" title="Unordered List"><i class="fa fa-list-ul"></i></button>
                        <button id="list-ol" title="Ordered List"><i class="fa fa-list-ol"></i></button>
                    </div>
                    <div style="display: flex; justify-content: center; gap: 20px; margin-bottom: 7px;">
                        <button id="link" title="Insert Link"><i class="fa fa-link"></i></button>
                        <input type="text" id="urlInput" style="display: none;">
                        <button id="insertLink" style="display: none;">Insert</button>
                    </div>

                </div>
                <div class="editor" contenteditable></div>
            </div>
            <div class="save-btn-text">Save Text</div>
        </div>
        <div id="tab2-text-style" class="tab-content-text">
            <div class="select-block">
                <div class="select-title">Width</div>
                <input type="text" class="field__select width-text" value="100%">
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
                <div class="select-title">Left</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="left-text-up"></div>
                    <div class="select-title left-texteditor-result" contenteditable="true">1</div>
                    <div class="left-text-down"></div>
                </div>
            </div>
            <div class="select-block"style="justify-content: flex-end">
                <label for="text-center" class="label-input">
                    <input type="checkbox" id="text-center" class="settings-checkbox" name="checkbox-group" value="auto" />
                    <span class="label-center-text">Center block horizontally</span>
                </label>
            </div>
            <div class="select-block">
                <div class="select-title">Top</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="top-text-up"></div>
                    <div class="select-title top-texteditor-result" contenteditable="true">1</div>
                    <div class="top-text-down"></div>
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
                    <div class="border-text-radius-up"></div>
                    <div class="select-title border-radius-text-result">1</div>
                    <div class="border-text-radius-down"></div>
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
        </div>
    </div>
</div>