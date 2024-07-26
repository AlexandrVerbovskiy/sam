var borderChartRadius = 1;
var borderChart = 1;
var chartLeftCount = 0;
var chartTopCount = 0;
var chartWidthCount;

function borderChartRadiusUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-chart-radius-up`, function () {
        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', `${classBlock} .border-chart-radius-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-chart-radius-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .border-radius-chart-result`).text(`${borderChartRadius}px`);
        $(`canvas.active-element`).parent().parent().css("border-radius", `${borderChartRadius}px`);
        borderChartRadius++;
    }
}

function borderChartRadiusDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-chart-radius-down`, function () {
        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', `${classBlock} .border-chart-radius-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-chart-radius-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (borderChartRadius <= 1) {
            borderChartRadius = 1;
        }
        borderChartRadius--;
        $(`${classBlock} .border-radius-chart-result`).text(`${borderChartRadius}px`);
        $(`canvas.active-element`).parent().parent().css("border-radius", `${borderChartRadius}px`)
    }
}

function borderChartUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-chart-up`, function () {
        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', `${classBlock} .border-chart-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-chart-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .border-chart-result`).text(`${borderChart}px`);
        $(`canvas.active-element`).parent().parent().css("border", `${borderChart}px solid #d8d8d8`);
        borderChart++;
    }
}

function borderChartDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-chart-down`, function () {
        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', `${classBlock} .border-chart-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-chart-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (borderChart <= 1) {
            borderChart = 1;
        }
        borderChart--;
        $(`${classBlock} .border-chart-result`).text(`${borderChart}px`);
        $(`canvas.active-element`).parent().parent().css("border", `${borderChart}px solid #d8d8d8`)
    }
}


$('.left-chart-result').on('input', function () {
    chartLeftCount = parseInt($(this).text())
    $(`.isResizable.active-element`).css("left", `${chartLeftCount}%`);

    let wElem = Math.ceil(parseInt($('.isResizable.active-element').css('width')) / parseInt($('.isResizable.active-element').parent().css('width')) * 100);
    // console.log(wElem)
    if (chartLeftCount >= (100 - wElem)) {
        chartLeftCount = (100 - wElem);
        $(this).text(`${chartLeftCount} %`);
        $(`.isResizable.active-element`).css("left", `${chartLeftCount}%`);
    } else {
        chartLeftCount++;
    }
})

function chartLeftUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-chart-up`, function () {
        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', `${classBlock} .left-chart-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-chart-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .left-chart-result`).text(`${chartLeftCount}%`);
        $(`${classElem}.active-element`).css("left", `${chartLeftCount}%`);
        let wElem = Math.ceil(parseInt($('.isResizable.active-element').css('width')) / parseInt($('.isResizable.active-element').parent().css('width')) * 100);
        // console.log(wElem)
        if (chartLeftCount >= (100 - wElem)) {
            chartLeftCount = (100 - wElem);
        } else {
            chartLeftCount++;
        }

    }
}

function chartLeftDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-chart-down`, function () {
        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', `${classBlock} .left-chart-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-chart-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (chartLeftCount <= 1) {
            chartLeftCount = 0;
        } else {
            chartLeftCount--;
        }

        $(`${classBlock} .left-chart-result`).text(`${chartLeftCount}%`);
        $(`${classElem}.active-element`).css("left", `${chartLeftCount}%`)
    }
}

function chartWidthUp(classBlock, classElem) {
    $('#full-width').prop('checked', false);
    let interval;
    $(document).on('mousedown', `${classBlock} .chart-width-up`, function () {
        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', `${classBlock} .chart-width-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .chart-width-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $('#full-width').prop('checked', false);
        if (typeof chartWidthCount == 'undefined') {
            chartWidthCount = +(Math.floor(parseInt($('.isResizable.active-element').css('width')) / parseInt($('.isResizable.active-element').parent().css('width')) * 100));
        }

        $(`${classBlock} .chart-width-result`).text(`${chartWidthCount}%`);
        $(`${classElem}.active-element`).css("width", `${chartWidthCount}%`);
        $('.block-drag.active-element').css("height", '100%')

        if (chartWidthCount == 100) {
            $('#full-width').prop('checked', true);
            chartWidthCount = 100;
        } else {
            chartWidthCount++;
        }
    }
}

function chartWidthDown(classBlock, classElem) {
    $('#full-width').prop('checked', false);
    let interval;
    $(document).on('mousedown', `${classBlock} .chart-width-down`, function () {

        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', `${classBlock} .chart-width-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .chart-width-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        $('#full-width').prop('checked', false);
        if (chartWidthCount <= 1) {
            chartWidthCount = 0;
        } else {
            chartWidthCount--;
        }
        $(`${classBlock} .chart-width-result`).text(`${chartWidthCount}%`);
        $(`${classElem}.active-element`).css("width", `${chartWidthCount}%`);
        $('.block-drag.active-element').css("height", '100%');
    }
}

$('.chart-width-result').on('input', function () {
    chartWidthCount = parseInt($(this).text())
    $(`.isResizable.active-element`).css("width", `${chartWidthCount}%`);
    $('.block-drag.active-element').css("height", '100%');

    if (chartWidthCount == 100) {
        $('#full-width').prop('checked', true);
    } else {
        $('#full-width').prop('checked', false);
    }
});

$('#full-width').click(function () {
    if ($(this).is(':checked')) {
        $(this).prop('checked', true);
        $(`.isResizable.active-element`).css("width", `100%`);
        $('.block-drag.active-element').css("height", '100%');
        $(`#settings-chart .chart-width-result`).text(`100%`);
        $(`.isResizable.active-element`).css("left", `0%`);
        $('.left-chart-result').text('0%');
        $(`.isResizable.active-element`).css("top", `0%`);
        $('.top-chart-result').text('0%');
        chartWidthCount = 100;
    } else {
        $(this).prop('checked', false);
    }
});


$('.top-chart-result').on('input', function () {
    chartTopCount = parseInt($(this).text())
    $(`.isResizable.active-element`).css("top", `${chartTopCount}%`);

    let hElem = Math.ceil(parseInt($('.isResizable.active-element').css('height')) / parseInt($('.isResizable.active-element').parent().css('height')) * 100);
    // console.log(hElem)
    if (chartTopCount >= (100 - hElem)) {
        chartTopCount = 100 - hElem;
        $(this).text(`${chartTopCount} %`);
        $(`.isResizable.active-element`).css("left", `${chartTopCount}%`);
    }
    chartTopCount++;

})

function chartTopUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-chart-up`, function () {
        interval = setInterval(increaseBorderUp, 100);
    });

    $(document).on('mouseup', `${classBlock} .top-chart-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-chart-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .top-chart-result`).text(`${chartTopCount}%`);
        $(`${classElem}.active-element`).css("top", `${chartTopCount}%`);
        let hElem = Math.ceil(parseInt($('.isResizable.active-element').css('height')) / parseInt($('.isResizable.active-element').parent().css('height')) * 100);
        // console.log(hElem)
        if (chartTopCount >= (100 - hElem)) {
            chartTopCount = 100 - hElem
        } else {
            chartTopCount++;
        }

    }
}

function chartTopDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-chart-down`, function () {
        interval = setInterval(increaseBorderDown, 100);
    });

    $(document).on('mouseup', `${classBlock} .top-chart-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-chart-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (chartTopCount <= 1) {
            chartTopCount = 0;
        } else {
            chartTopCount--;
        }
        $(`${classBlock} .top-chart-result`).text(`${chartTopCount}%`);
        $(`${classElem}.active-element`).css("top", `${chartTopCount}%`)
    }
};

$('#shape-color-select-text').on('input', function () {
    var color = $(this).val();
    $('.isResizable.active-element .select-container').css('color', color);
});

$('#hor-select-pos-chart').on('change', function () {
    var position = $(this).val();
    $('.isResizable.active-element .select-container').attr('data-hor-pos', position);
    switch (position) {
        case 'left':
            $('.isResizable.active-element .select-container').css('margin-left', '0').css('margin-right', 'auto');
            break;
        case 'right':
            $('.isResizable.active-element .select-container').css('margin-right', '0').css('margin-left', 'auto');
            break;
        case 'center':
            $('.isResizable.active-element .select-container').css('margin-right', 'auto').css('margin-left', 'auto');
            break;
    }
});

$('#vertical-select-pos-chart').on('change', function () {
    var position = $(this).val();
    $('.isResizable.active-element .select-container').attr('data-ver-pos', position);
    var selectContainer = $('.isResizable.active-element .select-container');
    var chartContainer = selectContainer.siblings('.isResizable.active-element .chart-container');

    if (position === 'top') {
        selectContainer.insertBefore(chartContainer);
    } else if (position === 'bottom') {
        selectContainer.insertAfter(chartContainer);
    }
});
