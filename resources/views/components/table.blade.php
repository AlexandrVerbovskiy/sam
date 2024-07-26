<div class="structure-build build-border" id="settings-table" style="position: relative;">
    <div class="delete-btn delete-table">Delete Table</div>
    <div class="settings-title">
        <div class="table-img build-img"></div>
        <span class="btn-build-text" style="padding-left: 10px;">Table Settings</span>
    </div>
    <ul id="tabs-nav-table" class="settings-btn-block" style="justify-content: flex-start; gap: 20px;">
        <li><a href="#tab1-table-layout">Layout</a></li>
        <li class="advanced-image-block"><a href="#tab2-table-style">Style</a></li>
    </ul> <!-- END tabs-nav-image -->
    <div class="build-block" id="tabs-content-table">
        <div id="tab1-table-layout" class="tab-content-table">
            <div class="select-block">
                <button class="move-table-up move-btn">Move Table up <i class="fa-solid fa-arrow-up"></i></button>
                <button class="move-table-down move-btn">Move Table down <i class="fa-solid fa-arrow-down"></i></button>
            </div>
            <div class="select-block" style="flex-direction: column;">
                <div class="file-upload">
                    <label>
                        <input type="file" name="file" onchange=read(this) id="fileTableUpload">
                        <span>Upload CSV or XLSX file</span>
                    </label>
                </div>
                <span class="error-table-csv"></span>
                <div class="output-table"></div>
            </div>
            <div class="select-block">
                <div class="select-title">Per page:</div>
                <select class="field__select" name="per-page-table" id="per-page-table">
                    <option value="5" selected>5</option>
                    <option value="10">10</option>
                    <option value="15">15</option>
                    <option value="20">20</option>
                    <option value="25">25</option>
                    <option value="30">30</option>
                </select>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Table Colums</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;margin-top: 10px;">
                    <div class="column-table-up"></div>
                    <div class="select-title column-table-result">5</div>
                    <div class="column-table-down"></div>
                </div>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Table Rows</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;margin-top: 10px;">
                    <div class="row-table-up"></div>
                    <div class="select-title row-table-result">4</div>
                    <div class="row-table-down"></div>
                </div>
            </div>

        </div>
        <div id="tab2-table-style" class="tab-content-table">
            <fieldset>
                <legend>Settings variable</legend>
                <div class="chart-color-text-select mb-3">
                    <div class="select-title">Text color</div>
                    <div class="global-color-wrapper chart-color-block mx-2" id="global-color">
                        <div class="select-title">Color</div>
                        <div class="hole-color-chart-back">
                            <input id="shape-color-select-text-table" type="color" value="#000" placeholder="Global color">
                        </div>
                    </div>
                </div>
                <div class="select-block mb-3">
                    <div class="select-title">Horizontal position:</div>
                    <select class="field__select" name="hor-select-pos-table" id="hor-select-pos-table">
                        <option value="left" selected="">Left</option>
                        <option value="right">Right</option>
                        <option value="center">Center</option>
                    </select>
                </div>
                <div class="select-block mb-3">
                    <div class="select-title">Vertical position:</div>
                    <select class="field__select" name="vertical-select-pos-table" id="vertical-select-pos-table">
                        <option value="top" selected="">Top</option>
                        <option value="bottom">Bottom</option>
                    </select>
                </div>
            </fieldset>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Header background color(even)</div>
                <div class="global-color-wrapper header-color-even"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-back" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Header background color(odd)</div>
                <div class="global-color-wrapper header-color-odd"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-back" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Background color row (even)</div>
                <div class="global-color-wrapper row-color-even"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-back" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Background color row (odd)</div>
                <div class="global-color-wrapper row-color-odd"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-back" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block color-btn" style="align-items: center">
                <div class="select-title">Header Text Color</div>
                <div class="global-color-wrapper color-table-header"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-btn" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block color-btn" style="align-items: center">
                <div class="select-title">Rows Text Color</div>
                <div class="global-color-wrapper color-table-row"
                     style="display: flex;justify-content: space-between;
                    align-items: center;">
                    <div class="select-title">Color</div>
                    <input id="shape-color-btn" type="color" value="#404349" placeholder="Color" style="opacity: 1">
                </div>
            </div>
            <div class="select-block">
                <div class="select-title">Border radius</div>
                <div class="btn-style-item global-color-wrapper border-radius-table" style="display: flex;justify-content: space-between;">
                    <div class="border-btn-radius-up"></div>
                    <div class="select-title border-radius-btn-result">1</div>
                    <div class="border-btn-radius-down"></div>
                </div>
            </div>
        </div>
    </div>
</div>