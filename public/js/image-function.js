var widthImgSize = 80;
var heightImgSize = 80;
var unitWidthHeight = 'px';

var imgTopCount = 0;

var borderImgCount = 1;
var colorImgBorder;

var borderRadiusCount = 1;
var unitBorderRadius = 'px';

var imgLeftCount = 0;

$(`#tab1-image-layout #margin-item`).on('change', function () {
    unitWidthHeight = $(this).find(':selected').val();
  //  console.log('unitWidthHeight', unitWidthHeight)

    if(unitWidthHeight == "px") {
        widthImgSize = +parseInt($('.imageWrapper.active-element').parent().css('width'));
        heightImgSize = +parseInt($('.imageWrapper.active-element').parent().css('height'));
        // console.log('widthImgSize', widthImgSize)
        console.log('heightImgSize', heightImgSize)
    } else {
        widthImgSize = +Math.floor(parseInt($('.imageWrapper.active-element').parent().css('width'))
            /parseInt($('.imageWrapper.active-element').parent().parent().css('width')) *100);

        heightImgSize = +Math.floor(parseInt($('.imageWrapper.active-element').parent().css('height'))
            /parseInt($('.imageWrapper.active-element').parent().parent().css('height')) *100);
        // console.log('widthImgSize', widthImgSize)
        console.log('heightImgSize', heightImgSize)
    }

    $(`#settings-image .width-img-result`).text(`${widthImgSize}${unitWidthHeight}`);
    $(`#settings-image .height-img-result`).text(`${heightImgSize}${unitWidthHeight}`);
    $('.imageWrapper.active-element').parent().css("width", `${widthImgSize}${unitWidthHeight}`);
    $('.imageWrapper.active-element').parent().css("height", `${heightImgSize}${unitWidthHeight}`);
    editWidthImg($('.width-img-result'));
    editHeightImg($('.height-img-result'));
})
function widthImgUp(classBlock, classElem) {

    let interval;
    unitWidthHeight = $('#tabs-content-image #margin-item').find(':selected').val();

    $(document).on('mousedown', `${classBlock} .width-up`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseWidth, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .width-up`, function () {
        clearInterval(interval);
    });
    $(document).on('click', `${classBlock} .width-up`, function () {
        increaseWidth();
        // console.log(parseInt(widthImgSize), widthImgSize)
    });

    function increaseWidth() {
        $(`${classBlock} .width-img-result`).text(`${widthImgSize}${unitWidthHeight}`);
        $('.imageWrapper.active-element').parent().css("width", `${widthImgSize}${unitWidthHeight}`);
        $(`${classElem}.active-element`).css("width", `100%`);
        widthImgSize++;
    }
}

function widthImgDown(classBlock, classElem) {

    let interval;
    unitWidthHeight = $('#tabs-content-image #margin-item').find(':selected').val();
    $(document).on('mousedown', `${classBlock} .width-down`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseWidthDown, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .width-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .width-down`, function () {
        increaseWidthDown();
    });

    function increaseWidthDown() {
        if (widthImgSize <= 20 && unitWidthHeight == 'px') {
            widthImgSize = 20;
        }
        widthImgSize--;
        $('.imageWrapper.active-element').parent().css("width", `${widthImgSize}${unitWidthHeight}`);
        $(`${classBlock} .width-img-result`).text(`${widthImgSize}${unitWidthHeight}`);
        $(`${classElem}.active-element`).css("width", `100%`)
    }
}

function heightImgUp(classBlock, classElem) {
    let interval;
    unitWidthHeight = $('#tabs-content-image #margin-item').find(':selected').val();
    $(document).on('mousedown', `${classBlock} .height-up`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseHeightUp, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });


    $(document).on('mouseleave', `${classBlock} .height-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .height-up`, function () {
        increaseHeightUp();
    });



    function increaseHeightUp() {
        console.log("height", `${widthImgSize}${unitWidthHeight}`);
        $(`${classBlock} .height-img-result`).text(`${heightImgSize}${unitWidthHeight}`);
        $('.imageWrapper.active-element').parent().css("height", `${heightImgSize}${unitWidthHeight}`);
        $(`${classElem}.active-element`).css("height", `100%`)
        heightImgSize ++;
    }

}
function heightImgDown(classBlock, classElem) {
    let interval;
    unitWidthHeight = $('#tabs-content-image #margin-item').find(':selected').val();
    $(document).on('mousedown', `${classBlock} .height-down`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseHeightDown, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .height-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .height-down`, function () {
        increaseHeightDown();
       // console.log(heightImgSize)
    });

    function increaseHeightDown() {
        if (heightImgSize <= 30) {
            heightImgSize = 30;
        } else {
            heightImgSize --;
        }

        $(`${classBlock} .height-img-result`).text(`${heightImgSize}${unitWidthHeight}`);
        $('.imageWrapper.active-element').parent().css("height", `${heightImgSize}${unitWidthHeight}`);
        $(`${classElem}.active-element`).css("height", `100%`)
    }
}

$('.width-img-result').on('input', function() {
    editWidthImg($(this));
})
function editWidthImg(elem) {
   // console.log(elem.text(), $('#settings-image #margin-item').val())
    widthImgSize = parseInt(elem.text());


    unitWidthHeight = $('#settings-image #margin-item').val()
    $('.imageWrapper.active-element').parent().css("width", `${widthImgSize}${unitWidthHeight}`);
    $('.imageWrapper.active-element').css("width", `100%`);
}

$('.height-img-result').on('input', function() {
    editHeightImg($(this))
})
function editHeightImg(elem) {
    heightImgSize = parseInt(elem.text());

    unitWidthHeight = $('#settings-image #margin-item').val()
    $('.imageWrapper.active-element').parent().css("height", `${heightImgSize}${unitWidthHeight}`);
    $('.imageWrapper.active-element').css("height", `100%`);
}

function borderImgUp(classBlock, classElem) {
    $(document).on('click', `${classBlock} .border-up`, function () {
        $(`${classBlock} .border-img-result`).text(`${borderImgCount}px`);
        $(`${classElem}.active-element`).css("border", `${borderImgCount}px solid ${colorImgBorder}`)
        borderImgCount++;
    })
}

function borderImgDown(classBlock, classElem) {
    $(document).on('click', `${classBlock} .border-down`, function () {
        if (borderImgCount <= 1) {
            borderImgCount = 1;
        }
        borderImgCount--;
        $(`${classBlock} .border-img-result`).text(`${borderImgCount}px`);
        $(`${classElem}.active-element`).css("border", `${borderImgCount}px solid ${colorImgBorder}`)

    })
}

function borderImgColor(classBlock, classElem) {
    $(`${classBlock} #shape-color`).on('change', function () {
        colorImgBorder = $(this).val();
        $(`${classElem}.active-element`).css("border-color", colorImgBorder)
    });
}


$(`#tab2-image-style #margin-item`).on('change', function () {
    unitBorderRadius = $(this).find(':selected').val();
})
function borderImgRadiusUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-img-radius-up`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .border-img-radius-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-img-radius-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .border-radius-img-result`).text(`${borderRadiusCount}${unitBorderRadius}`);
        $(`${classElem}.active-element`).css("border-radius", `${borderRadiusCount}${unitBorderRadius}`);
        borderRadiusCount++;
    }
}

function borderImgRadiusDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-img-radius-down`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .border-img-radius-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-img-radius-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (borderRadiusCount <= 1) {
            borderRadiusCount = 1;
        } else {
            borderRadiusCount--;
        }

        $(`${classBlock} .border-radius-img-result`).text(`${borderRadiusCount}${unitBorderRadius}`);
        $(`${classElem}.active-element`).css("border-radius", `${borderRadiusCount}${unitBorderRadius}`)
    }
}


function imgLeftUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-img-up`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .left-img-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-img-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $('#img-center').prop('checked', false);
        $(`.imageWrapper.active-element`).parent().css("margin", `0`);
        $(`${classBlock} .left-img-result`).text(`${imgLeftCount}%`);
        $(`.imageWrapper.active-element`).parent().css("left", `${imgLeftCount}%`);
        let wElem = Math.ceil(parseInt($('.imageWrapper.active-element').parent().css('width'))/ parseInt($('.imageWrapper.active-element').parent().parent().css('width'))*100);
        // console.log(wElem, parseInt($('.imageWrapper.active-element').parent().css('width')), $('.imageWrapper.active-element').parent().parent().css('width'))
        if (imgLeftCount >= (100-wElem)) {
            imgLeftCount = (100-wElem);
            $(`.imageWrapper.active-element`).parent().css("left", `${100-wElem}%`);
        } else {
            imgLeftCount++;
        }
    }
}

function imgLeftDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-img-down`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .left-img-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-img-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        $('#img-center').prop('checked', false);
        $(`.imageWrapper.active-element`).parent().css("margin", `0`);
        if (imgLeftCount <= 1) {
            imgLeftCount = 0;
        } else {
            imgLeftCount--;
        }

        $(`${classBlock} .left-img-result`).text(`${imgLeftCount}%`);
        $(`.imageWrapper.active-element`).parent().css("left", `${imgLeftCount}%`)
    }
}


function imgTopUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-img-up`, function (event) {
        if (event.which === 3 || event.button === 2) {
            return;
        }

        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', function (event) {
        if (event.which === 3 || event.button === 2) {
            clearInterval(interval);
        }
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .top-img-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-img-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .top-img-result`).text(`${imgTopCount}%`);
        $(`.imageWrapper.active-element`).parent().css("top", `${imgTopCount}%`);
        $(`.imageWrapper.active-element`).css("top", `0% !important`);
        let hElem = Math.ceil(parseInt($('.imageWrapper.active-element').parent().css('height'))/ parseInt($('.imageWrapper.active-element').parent().parent().css('height'))*100);

        if(imgTopCount >= (100-hElem)) {
            imgTopCount = 100-hElem
        } else {
            imgTopCount++;
        }

    }
}

function imgTopDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-img-down`, function () {
        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', function () {
        clearInterval(interval);
    });

    $(document).on('mouseleave', `${classBlock} .top-img-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-img-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (imgTopCount <= 1) {
            imgTopCount = 0;
        } else {
            imgTopCount--;
        }

        $(`${classBlock} .top-img-result`).text(`${imgTopCount}%`);
        $(`.imageWrapper.active-element`).parent().css("top", `${imgTopCount}%`)
    }
}


$('.left-img-result').on('input', function() {
    leftImgCount = parseInt($(this).text())
    $('.imageWrapper.active-element').parent().attr('style', `width: ${widthImgSize}${unitWidthHeight}; height: ${heightImgSize}${unitWidthHeight}; left: ${leftImgCount}%; top: ${topImgCount}%;`);

});

$('.top-img-result').on('input', function() {
    topImgCount = parseInt($(this).text())
    $('.imageWrapper.active-element').parent().attr('style', `width: ${widthImgSize}${unitWidthHeight}; height: ${heightImgSize}${unitWidthHeight}; left: ${leftImgCount}%; top: ${topImgCount}%;`);
});