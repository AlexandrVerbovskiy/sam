@extends('layouts.header')
@section('content')
    <h3 style="color: #fff; font-size: 30px;
    line-height: 2; text-align: center;
    letter-spacing: 0.09em;">Companies Blocks</h3>
    <div class="dashboard" style="max-width: 90%; margin: 0 auto">
        @foreach($companies as $company)
            @if(count($company->blocks))
                <div class="company-dashboard">
                    <div class="title-dashboard">
                        {{$company->name}}
                    </div>
                    <div class="slider" data-attr="{{$company->id}}">
                        @foreach($company->blocks as $key=>$block)
                            <div class="block-dashboard">
                                <img src="{{$block->path}}" alt="img-list" data-attr="{{$key}}"/>
                                <div class="block_footer">
                                    <div class="block_author">
                                        <div style="">
                                            <div class="avatar-dashboard" style="display: inline-block"></div>
                                            <div style="display: inline-block; margin-left: 20px">{{$block->name}}
                                                <br><span style=" font-style: normal;
        font-weight: 100;
        font-size: 18px;">Level 1 &nbsp; 7.5k active
                                    </span></div>
                                        </div>
                                    </div>
                                    <div class="block_copy">
                                        <div class="copy1"></div>
                                        <div class="copy2"></div>
                                        <span style="padding-left: 40px;">Copy Design</span>
                                    </div>
                                </div>
                            </div>
                        @endforeach
                    </div>
                    <div class="slider-btn-block">
                        <button class="prev" data-attr="{{$company->id}}"> <</button>
                        <button class="next" data-attr="{{$company->id}}"> ></button>
                    </div>
                </div>
            @endif
        @endforeach
    </div>
    <div class="d-flex justify-content-center pagination-table">
        {{ $companies->links("pagination::bootstrap-4") }}
    </div>
@endsection
