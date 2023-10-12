@push('styles')
    <link href="{{ asset('css/loader.css')}}" rel="stylesheet" type="text/css">
@endpush
<div class="structure-build build-border" id="settings-html" style="position: relative;">
    <div class="delete-btn delete-html html-btn-hidden">Delete html</div>
    <div class="box loader-hidden">
        <div class="loader-item"></div>
    </div>
    <div class="settings-title">
        <div class="html-img build-img"></div>
        <span class="btn-build-text" style="padding-left: 10px;">HTML Code</span>
    </div>
    <ul id="tabs-nav-html" class="settings-btn-block">
        <li><a href="#tab1-html-layout">HTML</a></li>
        <li class="advanced-html-block style-hidden"><a href="#tab3-html-advanced">Style</a></li>
    </ul> <!-- END tabs-nav-html -->
    <div class="build-block" id="tabs-content-html">
        <div class="select-block select-block-btn" style="margin-top: 15px;">
            <button class="move-html-up move-btn">Move Html Up<i class="fa-solid fa-arrow-up"></i></button>
            <button class="move-html-down move-btn">Move Html Down<i class="fa-solid fa-arrow-down"></i></button>
        </div>
        <div id="tab1-html-layout" class="tab-content-html">
            <div class="select-block" style="display: flex;
            flex-direction: column; gap: 15px; ">

                <label for="html-code-input"></label>
                <textarea id="html-code-input" class="textarea-block" autocomplete="off"
                        placeholder="Write your HTML Code here" rows="7" cols="80">
                </textarea>
{{--                <div class="next-btn-html">Next</div>--}}
            </div>

        </div>
        <div id="tab3-html-advanced" class="tab-content-html">
            <label for="css-code-input"></label>
               <textarea id="css-code-input" class="textarea-block" autocomplete="off"
                         placeholder="Write your CSS Style here" rows="7" cols="80">
               </textarea>
            <div class="apply-btn-html">Apply style</div>
            <div class="save-btn-html html-btn-hidden">Save</div>
        </div>
    </div>
</div>




