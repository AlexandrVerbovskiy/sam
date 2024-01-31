<div class="structure-build build-border" id="settings-column">
    <div class="delete-btn delete-column">Delete column</div>
    <div class="settings-title">
        <div class="column-img build-img"></div>
        <span class="btn-build-text" style="padding-left: 10px;" >Column Settings</span>
    </div>
    <ul id="tabs-nav-column" class="settings-btn-block">
        <li><a href="#tab1-column-layout">Layout</a></li>
        <li><a href="#tab2-column-style">Style</a></li>
        <li><a href="#tab3-column-advanced">Advanced</a></li>
    </ul> <!-- END tabs-nav -->
    <div class="build-block" id="tabs-content">
        <div id="tab1-column-layout" class="tab-content-column">
            <div class="select-block select-block-btn" style="margin-top: 15px;">
                <button class="move-col-up move-btn">Move Col Up<i class="fa-solid fa-arrow-up" style="margin-left: 10px;"></i></button>
                <button class="move-col-down move-btn">Move Col Down<i class="fa-solid fa-arrow-down" style="margin-left: 10px;"></i></button>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Colums</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;margin-top: 10px;">
                    <div class="column-up"></div>
                    <div class="select-title column-result">2</div>
                    <div class="column-down"></div>
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Content Cell Width</div>
                <select  class="field__select" name="width" id="content-width">
                    <option value="100%" selected>Full width</option>
                    <option value="90%">90%</option>
                    <option value="80%">80%</option>
                    <option value="70%">70%</option>
                    <option value="60%">60%</option>
                    <option value="50%">50%</option>
                    <option value="40%">40%</option>
                    <option value="30%">30%</option>
                </select>
            </div>
            <div class="select-block">
                <div class="select-title">Columns-gap</div>
                <select  class="field__select" name="gap" id="columns-gap">
                    <option value="10" selected>Default</option>
                    <option value="12">12px</option>
                    <option value="15">15px</option>
                    <option value="18">18px</option>
                    <option value="22">22px</option>
                    <option value="25">25px</option>
                </select>
            </div>
{{--            <div class="select-block">--}}
{{--                <div class="select-title">Height</div>--}}
{{--                <select  class="field__select" name="height" id="height">--}}
{{--                    <option value="316px" selected>Default</option>--}}
{{--                    <option value="100px">100px</option>--}}
{{--                    <option value="150px">150px</option>--}}
{{--                    <option value="200px">200px</option>--}}
{{--                    <option value="260px">260px</option>--}}
{{--                </select>--}}
{{--            </div>--}}
            <div class="select-block">
                <div class="select-title">Height (px or %)</div>
                <input type="text" class="field__select height-col" value="260px">
            </div>
            <div class="select-block">
                <div class="select-title">Vertical Align</div>
                <select  class="field__select" name="height" id="vertical-align">
                    <option value="top" selected>Top</option>
                    <option value="middle">Middle</option>
                    <option value="bottom">Bottom</option>
                </select>
            </div>
        </div>
        <div id="tab2-column-style" class="tab-content-column">
            <div class="select-block" style="align-items: center">
                <div class="select-title">Background type</div>
                <div class="btn-style-item">
                    <div class="btn-style-item-elem"
                         style="position:relative; border-top-left-radius: 5px; border-bottom-left-radius: 5px;
                         padding: 0px 25px;">
                        <div class="hole-color-back edit-btn-style">
                            <input id="shape-color-back" type="color" value="#4461F2">
                        </div>
                    </div>
                    <div class="btn-style-item-elem color-btn-style" style="padding: 0">
                        <input type="file" class="background-file-input">
                    </div>
                    {{--                    <div class="btn-style-item-elem union-btn-style"></div>--}}
                </div>
            </div>
            <div class="select-block back-size" style="align-items: center; color:#fff;">
                <div class="select-title">Background size</div>
                <div style="display: flex; gap: 20px;">
                    <label for="rf1" class="label-input object-fit">
                        <input type="radio" id="rf1" name="radio" value="cover"/>
                        <span class="label-text">Cover</span>
                    </label>
                    <label for="rf2" class="label-input object-fit">
                        <input type="radio" id="rf2" name="radio" value="contain" checked/>
                        <span class="label-text">Contain</span>
                    </label>
                </div>
            </div>

            <div class="select-block back-position">
                <div class="select-title">Background position</div>
                <select  class="field__select" name="background-position" id="background-position">
                    <option value="center" selected>Center</option>
                    <option value="top">Top</option>
                    <option value="bottom">Bottom</option>
                    <option value="left">Left</option>
                    <option value="right">Right</option>
                </select>
            </div>

{{--            <div class="select-block" style="align-items: center">--}}
{{--                <div class="select-title">Color</div>--}}
{{--                <div class="global-color-wrapper" id="global-color">--}}
{{--                    <div class="select-title">Global color</div>--}}
{{--                    <div class="hole-color">--}}
{{--                        <input id="shape-color" type="color" value="#4461F2" placeholder="Global color">--}}
{{--                    </div>--}}
{{--                </div>--}}
{{--            </div>--}}

{{--            <div class="select-block" style="align-items: center">--}}
{{--                <div class="select-title">Overlay</div>--}}
{{--                <div class="btn-style-item">--}}
{{--                    <div class="reset-overlay" style="width: 15px; margin-right: 10px" title="reset overlay">--}}
{{--                        <svg fill="#fff" viewBox="0 0 1920 1920" xmlns="http://www.w3.org/2000/svg" stroke="#fff"><g--}}
{{--                                    id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier"--}}
{{--                                                                                   stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier">--}}
{{--                                <path d="M960 0v213.333c411.627 0 746.667 334.934 746.667 746.667S1371.627 1706.667 960 1706.667 213.333 1371.733 213.333 960c0-197.013 78.4-382.507 213.334-520.747v254.08H640V106.667H53.333V320h191.04C88.64 494.08 0 720.96--}}
{{--                        0 960c0 529.28 430.613 960 960 960s960-430.72 960-960S1489.387 0 960 0" fill-rule="evenodd"></path> </g></svg>--}}
{{--                    </div>--}}
{{--                    <div class="btn-style-item-elem edit-btn-style" style="padding: 0px 5px; border-top-right-radius: 5px;--}}
{{--    border-bottom-right-radius: 5px;">--}}
{{--                        <input id="shape-color-overlay" type="color" value="#4461F2">--}}
{{--                    </div>--}}

{{--                    --}}{{--                    <div class="btn-style-item-elem color-btn-style"></div>--}}
{{--                    --}}{{--                    <div class="btn-style-item-elem union-btn-style"></div>--}}
{{--                </div>--}}
{{--            </div>--}}
            <div class="select-block" style="align-items: center">
                <div class="select-title">Border</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;">
                    <div class="border-up"></div>
                    <div class="select-title border-result">1px</div>
                    <div class="border-down"></div>
                </div>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Border Color</div>
                <div class="btn-style-item">
                    <div class="btn-style-item-elem edit-btn-style" style="padding: 0px 5px; border-top-right-radius: 5px;
    border-bottom-right-radius: 5px;">
                        <input id="shape-color-border" type="color" value="#4461F2">
                    </div>
                    {{--                    <div class="btn-style-item-elem color-btn-style"></div>--}}
                    {{--                    <div class="btn-style-item-elem union-btn-style"></div>--}}
                </div>
            </div>
        </div>
        <div id="tab3-column-advanced" class="tab-content-column">
            <div class="select-block" style="align-items: center; flex-direction: column">
                <div class="adv-header-block">
                    <div class="select-title margin-padding">Margin</div>
                    <select  class="field__select" name="height" id="margin-item">
                        <option value="px" selected>px</option>
                        <option value="rem">rem</option>
                        <option value="em">em</option>
                    </select>
                </div>
                <div class="margin-number-wrapper">
                    <div class="margin-number-item">
                        <input type="text" value="1" id="margin-top"/>
                        <span>Top</span>
                    </div>
                    <div class="margin-number-item">
                        <input type="text" value="1" id="margin-right"/>
                        <span>Right</span>
                    </div>
                    <div class="margin-number-item">
                        <input type="text" value="1" id="margin-bottom"/>
                        <span>Bottom</span>
                    </div>
                    <div class="margin-number-item">
                        <input type="text" value="1" id="margin-left"/>
                        <span>Left</span>
                    </div>
                    <div class="btn-link" id="margin-link"></div>
                </div>
            </div>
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

            <div class="select-block"style="align-items: center">
                <div class="select-title">Display:</div>
                <label for="flex" class="label-input">
                    <input type="radio" class="col-display" id="flex" name="col-radio" value="flex"/>
                    <span class="label-text">Flex</span>
                </label>
                <label for="block" class="label-input">
                    <input type="radio" class="col-display" id="block" name="col-radio" value="block" checked />
                    <span class="label-text">Block</span>
                </label>
            </div>
            <div class="extra-block-setting-col">
                <div class="select-block" style="margin-bottom: 10px;">
                    <div class="select-title">Flex Direction</div>
                    <select  class="field__select" name="direction" id="col-flex-direction">
                        <option value="column">column</option>
                        <option value="column-reverse">column-reverse</option>
                        <option value="row" selected>row</option>
                        <option value="row-reverse">row-reverse</option>
                    </select>
                </div>
                <div class="select-block" style="margin-bottom: 10px;">
                    <div class="select-title">Justify Content</div>
                    <select  class="field__select" name="direction" id="col-justify-content">
                        <option value="flex-end">Flex end</option>
                        <option value="flex-start" selected>Flex start</option>
                        <option value="Center">Center</option>
                        <option value="space-between">space between</option>
                        <option value="space-around">space around</option>
                        <option value="space-evenly">space evenly</option>
                    </select>
                </div>
                <div class="select-block">
                    <div class="select-title">Align Items</div>
                    <select  class="field__select" name="direction" id="col-align-items">
                        <option value="stretch" selected>stretch</option>
                        <option value="flex-end" >flex end</option>
                        <option value="flex-start">flex start</option>
                        <option value="Center">center</option>
                    </select>
                </div>
            </div>
{{--            <div class="select-block" style="align-items: center">--}}
{{--                <div class="select-title">Z-index</div>--}}
{{--                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;margin-top: 10px;">--}}
{{--                    <div class="z-index-up"></div>--}}
{{--                    <div class="select-title z-index-result">0</div>--}}
{{--                    <div class="z-index-down"></div>--}}
{{--                </div>--}}
{{--            </div>--}}
        </div>
    </div>
</div>