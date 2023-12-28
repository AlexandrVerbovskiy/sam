@push('styles')
    <link href="{{ asset('css/card.css')}}" rel="stylesheet" type="text/css">
@endpush
<div class="structure-build build-border" id="settings-card">
    <div class="delete-btn delete-card">Delete card</div>
    <div class="settings-title">
        <div class="card-img build-img"></div>
        <span class="btn-build-text" style="padding-left: 10px;" >Card Settings</span>
    </div>
    <ul id="tabs-nav-card" class="settings-btn-block"
        style="justify-content: flex-start; gap: 10px;">
        <li><a href="#tab-card-layout">Layout</a></li>
        <li><a href="#tab-card-style">Style</a></li>
    </ul> <!-- END tabs-nav -->
    <div class="build-block" id="tabs-content">
        <div id="tab-card-layout" class="tab-content-card">
            <div class="select-block select-block-btn" style="margin-top: 15px;">
                <button class="move-card-up move-btn">Move Cards Up<i class="fa-solid fa-arrow-up" style="margin-left: 10px;"></i></button>
                <button class="move-card-down move-btn">Move Cards Down<i class="fa-solid fa-arrow-down" style="margin-left: 10px;"></i></button>
            </div>
            <div class="select-block" style="align-items: center">
                <div class="select-title">Card</div>
                <div class="btn-style-item global-color-wrapper" style="display: flex;justify-content: space-between;margin-top: 10px;">
                    <div class="card-up"></div>
                    <div class="select-title card-result">1</div>
                    <div class="card-down"></div>
                </div>
            </div>
            <div class="content-card-block">
                <div class="select-block" style="flex-direction: column; row-gap: 5px;margin-bottom: 10px;">
                    <div class="select-title">Header card</div>
                    <input type="text" class="field__select header-card" placeholder="Enter header card" style="width: 100%;">
                </div>
                <div class="select-block" style="flex-direction: column; row-gap: 5px;margin-bottom: 10px;">
                    <div class="select-title">Text card</div>
                    <input type="text" class="field__select text-card" placeholder="Enter text card" style="width: 100%;">
                </div>
                <div class="select-block" style="flex-direction: column; row-gap: 5px;margin-bottom: 10px;">
                    <div class="select-title">Link card</div>
                    <input type="text" class="field__select link-card" placeholder="Enter link card" style="width: 100%;">
                </div>
                <button class="save-card-info" id="save-card-info">Save</button>
            </div>

        </div>
        <div id="tab-card-style" class="tab-content-card">
                        <div class="select-block" style="align-items: center">
                            <div class="select-title">Background color-1 link </div>
                                <div class="btn-style-item-elem edit-btn-style" style="padding: 0px 5px; border-top-right-radius: 5px;
                border-bottom-right-radius: 5px;">
                                    <input id="shape-color-overlay1" type="color" value="#4461F2">
                                </div>

                        </div>
            <div class="select-block" style="align-items: center">
            <div class="select-title">Background color-2 link</div>
            <div class="btn-style-item-elem edit-btn-style" style="padding: 0px 5px; border-top-right-radius: 5px;
              border-bottom-right-radius: 5px;">
                <input id="shape-color-overlay2" type="color" value="#313131">
            </div>
            </div>
            <div class="select-block">
                <div class="select-title">Width</div>
                <input type="text" class="field__select width-card" value="170px">
            </div>
            <div class="select-block">
                <div class="select-title">Height</div>
                <input type="text" class="field__select height-card" value="65px">
            </div>
            <div class="select-block">
                <div class="select-title">Gap</div>
                <input type="text" class="field__select gap-card" value="7px">
            </div>
            <div class="select-block" style="margin-bottom: 10px;">
                <div class="select-title">Flex Direction</div>
                <select  class="field__select" name="direction" id="card-flex-direction">
                    <option value="column">column</option>
                    <option value="column-reverse">column-reverse</option>
                    <option value="row" selected>row</option>
                    <option value="row-reverse">row-reverse</option>
                </select>
            </div>
        </div>
    </div>
</div>