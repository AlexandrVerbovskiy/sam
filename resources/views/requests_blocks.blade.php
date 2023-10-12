@extends('layouts.header')
@section('content')
    <div style="
    /*position: relative;*/
    /*z-index: 8;*/
">
    <h3 class="request-title">Block approval request</h3>
    <div class="block-info-request" style="z-index:2; position: relative;">
        <div class="block-info-request-left-side">
            <div class="block-info-request-info">
                <div class="block-info-request-info-number">
                    <span>25</span>
                </div>
                <div class="block-info-request-info-text">
                    <span>Approval request</span>
                </div>
                <div class="block-info-ava">
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                </div>
            </div>
            <div class="request-border"></div>
            <div class="block-info-request-info">
                <div class="block-info-request-info-number">
                    <span>1.9k</span>
                    <span class="number-up"></span>
                </div>
                <div class="block-info-request-info-text">
                    <span>Currently editing</span>
                </div>
                <div class="block-info-ava">
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                    <div class="avatar-dashboard" style="display: inline-block"></div>
                </div>
            </div>
            <div class="request-border"></div>
            <div class="block-info-request-info-name">
                <ul class="block-info-request-info-name-list">
                    <li class="block-info-request-info-item">
                        <div class="block_author">
                            <div style="">
                                <div class="avatar-dashboard" style="display: inline-block"></div>
                                <div style="display: inline-block; margin-left: 20px">
                                    <span class="performer-title">
                                        #1 Performer
                                    </span>
                                    <h3 class="performer-title-name">
                                        Snehilbhatt Bhatt
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li class="block-info-request-info-item">
                        <div class="block_author">
                            <div style="">
                                <div class="avatar-dashboard" style="display: inline-block"></div>
                                <div style="display: inline-block; margin-left: 20px">
                                    <span style="font-weight: 400;font-size: 21px;line-height: 26px;">
                                        #2 Performer
                                    </span>
                                    <h3 style="font-weight: 700;font-size: 30px;line-height: 37px">
                                        Snehil Bhatt
                                    </h3>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>

        </div>
        <div class="block-info-request-right-side">
            <div class="block-header-right-side">
                <h3 class="block-header-right-side-title">Block issues</h3>
                <div class="block-header-right-side-label">
                    <span>Active tickets</span>
                    <div class="block-header-right-side-label-number">5</div>
                </div>
            </div>
            <ul class="block-info-tickets-list">
                <li class="block-info-tickets-item">
                    <span>It is a long established fact that a reader..</span>
                    <div>
                        <button class="btn-show-ticket-request">
                            Show
                        </button>
                    </div>
                </li>
                <li class="block-info-tickets-item">
                    <span>It is a long established fact that a reader..</span>
                    <div>
                        <button class="btn-show-ticket-request">
                            Show
                        </button>
                    </div>
                </li>
                <li class="block-info-tickets-item">
                    <span>It is a long established fact that a reader..</span>
                    <div>
                        <button class="btn-show-ticket-request">
                            Show
                        </button>
                    </div>
                </li>
                <li class="block-info-tickets-item">
                    <span>It is a long established fact that a reader..</span>
                    <div>
                        <button class="btn-show-ticket-request">
                            Show
                        </button>
                    </div>
                </li>
                <li class="block-info-tickets-item">
                    <span>It is a long established fact that a reader..</span>
                    <div>
                        <button class="btn-show-ticket-request">
                            Show
                        </button>
                    </div>
                </li>
                <li class="block-info-tickets-item">
                    <span>It is a long established fact that a reader..</span>
                    <div>
                        <button class="btn-show-ticket-request">
                            Show
                        </button>
                    </div>
                </li>

            </ul>
        </div>
    </div>

        <div class="dashboard mobile-dashboard" style="max-width: 90%; margin: 0 auto; margin-top: 100px; margin-bottom: 80px; position: relative; z-index:2;">
            <div class="slider-btn-block" style="top:-75px">
                <button class="prev" data-attr="0"> <</button>
                <button class="next" data-attr="0"> ></button>
            </div>
            <div class="slider" data-attr="0">
        @foreach($requests as $key=>$block)

            <div class="modal fade" id="approve_{{$block->id}}" tabindex="-1"
                 aria-labelledby="exampleModalLabel_approve_{{$block->id}}" aria-hidden="true"
                 style="position:absolute; color: black">
                <div class="modal-dialog"
                     style="position: fixed;
                     transform: translate(-50%, -50%);
                     left: 50%;
                     top: 40%"
                >
                    <div class="modal-content" style="background-color: #343a40;color: #fff;">
                        <div class="modal-header">
                            <h5 class="modal-title fs-5" id="exampleModalLabel_approve_{{$block->id}}">
                                Confirm approve</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"
                                    aria-label="Close">
                            </button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to APPROVE to blocks {{$block->title}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                    aria-label="Close">Reject
                            </button>
                            <form action="{{ route("accept_request_block", ['id' => $block->id,"companyId"=> $block->company_id, "userId" => auth()->user()->id]) }}">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-approve-req">Approve</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal fade" id="cancel_{{$block->id}}" tabindex="-1"
                 aria-labelledby="exampleModalLabel_cancel_{{$block->id}}" aria-hidden="true"
                 style="position:absolute; color: black">
                <div class="modal-dialog"
                     style="position: fixed;
                            transform: translate(-50%, -50%);
                            left: 50%;top: 40% "
                >
                    <div class="modal-content" style="background-color: #343a40;color: #fff;">
                        <div class="modal-header">
                            <h5 class="modal-title fs-5" id="exampleModalLabel_cancel_{{$block->id}}">
                                Confirm approve</h5>
                            <button type="button" class="btn-close" data-bs-dismiss="modal"
                                    aria-label="Close">
                            </button>
                        </div>
                        <div class="modal-body">
                            Are you sure you want to CANCEL to blocks {{$block->title}}?
                        </div>
                        <div class="modal-footer">
                            <button type="button" class="btn btn-cancel" data-bs-dismiss="modal"
                                    aria-label="Close">Reject
                            </button>
                            <form action="{{ route("decline_request_block", ['id' => $block->id,"companyId"=> $block->company_id, "userId" => auth()->user()->id]) }}">
                                @csrf
                                @method('GET')
                                <button type="submit" class="btn btn-danger">Yes</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
            <div>

                <div class="block-dashboard">
                    <img src="{{$block->path}}" alt="img-list" data-attr="0"/>
                    <div class="block-footer">
                        <div class="" style="width: 100%">
                            <button class="btn-approve-request" data-bs-toggle="modal" data-bs-target="#approve_{{$block->id}}">
                                Approve
                            </button>
                        </div>
                        <div class="" style="width: 100%">
                            <button class="btn-reject-request" data-bs-toggle="modal" data-bs-target="#cancel_{{$block->id}}">
                                Reject
                            </button>
                        </div>
                    </div>
                </div>
            </div>

                @endforeach
{{--            <div class="block-dashboard">--}}
{{--            <div class="build-row1 block-drag" data-row="1" style="height: 100%;">--}}

{{--                <div class="isResizable " style="height: max-content; width: 100%; left: 0%; top: 0%;">--}}
{{--                    <div class="chart-container" index="3" style="position: relative;">--}}
{{--                        <canvas id="myChart1692015384668" class="" style="width: 706px; height: 283px; display: block; box-sizing: border-box;" width="883" height="354" data-chart-labels="&quot;2018,2019,2020,2021,2022,2023&quot;" data-chart-config="[{&quot;label&quot;:&quot;Data -1&quot;,&quot;data&quot;:[2,23.45,124,123,134,56],&quot;type&quot;:&quot;line&quot;,&quot;backgroundColor&quot;:&quot;#37ff88&quot;,&quot;borderColor&quot;:&quot;#f4c006&quot;},{&quot;label&quot;:&quot;Data-2&quot;,&quot;data&quot;:[3,56.23,45,34.4,234,89],&quot;type&quot;:&quot;line&quot;,&quot;backgroundColor&quot;:&quot;#b6d377&quot;,&quot;borderColor&quot;:&quot;#bb73b1&quot;},{&quot;label&quot;:&quot;Data-3&quot;,&quot;data&quot;:[5,23,123,245,145,123],&quot;type&quot;:&quot;line&quot;,&quot;backgroundColor&quot;:&quot;#99bf77&quot;,&quot;borderColor&quot;:&quot;#561a61&quot;},{&quot;label&quot;:&quot;Data-4&quot;,&quot;data&quot;:[6,123,244,432,145,167],&quot;type&quot;:&quot;line&quot;,&quot;backgroundColor&quot;:&quot;#766835&quot;,&quot;borderColor&quot;:&quot;#5f4a89&quot;}]" data-chart-type="line"></canvas>--}}
{{--                    </div><table class="chart-table"><tbody><tr><th></th><th>2018</th><th>2019</th><th>2020</th><th>2021</th><th>2022</th><th>2023</th></tr><tr><td>Data -1</td><td>2</td><td>23.45</td><td>124</td><td>123</td><td>134</td><td>56</td></tr><tr><td>Data-2</td><td>3</td><td>56.23</td><td>45</td><td>34.4</td><td>234</td><td>89</td></tr><tr><td>Data-3</td><td>5</td><td>23</td><td>123</td><td>245</td><td>145</td><td>123</td></tr><tr><td>Data-4</td><td>6</td><td>123</td><td>244</td><td>432</td><td>145</td><td>167</td></tr></tbody></table></div></div>--}}
{{--            <div class="block-footer">--}}
{{--                <div class="" style="width: 100%">--}}
{{--                    <button class="btn-approve-request" data-bs-toggle="modal" data-bs-target="#approve_{{$block->id}}">--}}
{{--                        Approve--}}
{{--                    </button>--}}
{{--                </div>--}}
{{--                <div class="" style="width: 100%">--}}
{{--                    <button class="btn-reject-request" data-bs-toggle="modal" data-bs-target="#cancel_{{$block->id}}">--}}
{{--                        Reject--}}
{{--                    </button>--}}
{{--                </div>--}}
{{--            </div>--}}
{{--                </div>--}}
{{--            </div>--}}

    </div>
    </div>

@endsection
