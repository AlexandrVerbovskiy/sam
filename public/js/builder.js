var datasetChart;
var labelsChart;
var typeChart;
$(document).ready(function () {
    if ((window.location.href.indexOf('/builder') !== -1) || (window.location.href.indexOf('/update') !== -1)) {
        $('.area-eclipses').hide();
        $('#html-code-input').val("");
        $('#html-code-input').attr('placeholder', 'Write HTML code here');
        $('#css-code-input').val("");
        $('#css-code-input').attr('placeholder', 'Write CSS code here');
        $('input[id="rf2"]').prop('checked', true);

        if (localStorage.getItem('data')) {
            $('.build-main-field .drop-wrapper').html(localStorage.getItem('data'));
            localStorage.removeItem('data')
        }
    }

    const regEx = /[^\d\+]/g;
    let sliderLine = document.getElementById('slider_line');
    let sliderLineScale = document.getElementById('slider_line-scale');
    if (sliderLine && sliderLineScale) {
        document.getElementById('slider_line').style.width = (+$('#widthValue').text().replace(regEx, '') - 8) / 10 + '%';
        document.getElementById('slider_line-scale').style.width = (+$('#scaleValue').text().replace(regEx, '') - 8) / 10 + '%';
    }
    // document.getElementById('slider_line').style.width = (+$('#widthValue').text().replace(regEx, '') - 8) / 10 + '%';
    // document.getElementById('slider_line-scale').style.width = (+$('#scaleValue').text().replace(regEx, '') - 8) / 10 + '%';

    getOpenTabs('#tabs-nav', '.tab-content');
    getOpenTabs('#tabs-nav-column', '.tab-content-column');
    getOpenTabs('#tabs-nav-html', '.tab-content-html');
    getOpenTabs('#tabs-nav-image', '.tab-content-image');
    getOpenTabs('#tabs-nav-chart', '.tab-content-chart');
    getOpenTabs('#tabs-nav-text', '.tab-content-text');
    getOpenTabs('#tabs-nav-button', '.tab-content-button');
    getOpenTabs('#tabs-nav-table', '.tab-content-table');
    getOpenTabs('#tabs-nav-card', '.tab-content-card');


    if ($('.build-row1').length > 0 || $('.build-column').length > 0) {
        $('.temp-title').remove();
        $('.drop-wrapper').addClass('drop-container');
        $('#elements-block .btn-build').each(function () {
            $(this).removeClass('disabled-btn-build');
            $(this).attr("draggable", true);
        });
    }
    // build Chart from Base
    if ($('.chart-container canvas').length > 0) {
        var canvas = document.querySelectorAll('.chart-container canvas');
        $('.chart-container canvas').each(function () {
            let canvas = $(this)[0];
            let ctx = canvas.getContext('2d');
            let configString = canvas.getAttribute('data-chart-config');
            let labelsString = canvas.getAttribute('data-chart-labels');
            let typeString = canvas.getAttribute('data-chart-type');
            let config = JSON.parse(configString);
            let labels = labelsString.replaceAll('"', '').split(',');
            let titleCh = canvas.getAttribute('data-chart-title');
            let title = titleCh ? JSON.parse(titleCh) : {display: false, text: ""};

            console.log(configString, labelsString, typeString);

            datasetChart = configString;
            labelsChart = labelsString;
            typeChart = typeString;


            myChart = new Chart(canvas, {
                type: typeString,
                data: {
                    labels: labels,
                    datasets: config
                },
                options: {
                    plugins: {
                        title: {
                            display: title.display,
                            text: title.text,
                        }
                    }
                }
            });
            console.log($(this).attr('id'))
            myChartInstances[$(this).attr('id')] = myChart

        })
    }

    if ($('.html-block-content').length > 0) {
        $('.html-block-content').each(function () {
            console.log('tut', $(this).attr('data-style'));
            $('<style></style>').append($(this).attr('data-style')).appendTo('head');
        });
    }

    if($('.build-table').length > 0) {
        sortTable();
    }

    if($('.containers-card').length > 0) {
        $('.containers-card').each(function() {
            let id = $(this).attr('id');
            let header = $(this).find('.card-title').text().trim();
            let text = $(this).find('.card-text').text().trim();
            let link = $(this).find('.card-btn').attr('href').trim();
            let parentId = $(this).parent().attr('id');
            let obj = {
                "parentID": parentId,
                "id": id,
                "header": header,
                "text": text,
                "link": link
            }

            cards.push(obj);
        })

        console.log('CARDS STRAT', cards)
    }

});

var columns;
var contentWidth;
var columnGap = 12;
var rowsHeight;
var rowCount = 1;
var dragclass;
var dragRow = false;
var dragColumn = false;
var dragImage = false;
var dragChart = false;
var dragTable = false;
var dragCard = false;
var cardCount = 1;
var columnCount = 1;
var borderCount = 1;
var colorBorder;
var colorText;
var marginUnits;
var paddingUnits;
var indexChart = 1;
var topEl = 0;
var right = 0;
var bottom = 0;
var left = 0;

var widthText;

// button padding
var btnPaddingTop;
var btnPaddingRight;
var btnPaddingLeft;
var btnPaddingBottom;
var btnPaddingUnit = 'px';
// var btnLineHeight = 1;
var btnFontSize = '16';
var textBtn = 'Button';

var displayRow = 'block';
var flexDirectionRow = "row";
var justifyContentRow = 'flex-start';
var alignItemRow = 'stretch';

var displayCol = "block";
var flexDirectionCol = "row";
var justifyContentCol = 'flex-start';
var alignItemCol = 'stretch';

// setings ROW and COLUMNS
$('#settings-row #content-width').on('change', function () {
    contentWidth = $(this).find(':selected').val();
    $('.build-row1.active-element').css('width', `${contentWidth}`);
});

$('#settings-column #content-width').on('change', function () {
    contentWidth = $(this).find(':selected').val();
    $('.column-elem.active-element').css('width', `${contentWidth}`);
});

$('#settings-row #columns-gap').on('change', function () {
    columnGap = $(this).find(':selected').val();
    $('.drop-wrapper').css('gap', `${columnGap}px`);
});

$('#settings-column #columns-gap').on('change', function () {
    columnGap = $(this).find(':selected').val();
    $('.column-elem.active-element').parent().css('gap', `${columnGap}px`);
});

$('#settings-row #height').on('change', function () {
    rowsHeight = $(this).find(':selected').val();
    $('.build-row1.active-element').css('height', `${rowsHeight}`);
});

$('#settings-row .height-row').on('input', function () {
    rowsHeight = $(this).val();
    $('.build-row1.active-element').css('height', `${rowsHeight}`);
});

// $('#settings-column #height').on('change', function () {
//     rowsHeight = $(this).find(':selected').val();
//     $('.column-elem.active-element').parent().css('height', `${rowsHeight}`);
// });
$('#settings-column .height-col').on('input', function () {
    rowsHeight = $(this).val();
    $('.column-elem.active-element').parent().css('height', `${rowsHeight}`);
    $('.column-elem.active-element').parent().css('padding', `0px`);
});

$('#tab2-row-style #shape-color').on('change', function () {
    let color = $(this).val();
    $('.build-row1.active-element').css('color', color);
    $('#tab2-row-style #global-color .select-title').text(color);
});

$('#tab2-column-style #shape-color').on('change', function () {
    let color = $(this).val();
    $('.column-elem.active-element').css('color', color);
    $('#tab2-column-style #global-color .select-title').text(color);
});

$('.row-display').on('click', function () {
    displayRow = $(this).val();
    $('.build-row1.active-element').css('display', `${displayRow}`);
    if (displayRow == 'flex') {
        $('.extra-block-setting').show("slow");
    } else {
        $('.extra-block-setting').hide("slow");
    }
});

$('#settings-row #row-flex-direction').on('change', function () {
    flexDirectionRow = $(this).find(':selected').val();
    $('.build-row1.active-element').css('flex-direction', `${flexDirectionRow}`);
});

$('#settings-row #row-justify-content').on('change', function () {
    justifyContentRow = $(this).find(':selected').val();
    $('.build-row1.active-element').css('justify-content', `${justifyContentRow}`);
});

$('#settings-row #row-align-items').on('change', function () {
    alignItemRow = $(this).find(':selected').val();
    $('.build-row1.active-element').css('align-items', `${alignItemRow}`);
});


$('.col-display').on('click', function () {
    displayCol = $(this).val();
    $('.column-elem.active-element').css('display', `${displayCol}`);
    if (displayCol == 'flex') {
        $('.extra-block-setting-col').show("slow");
    } else {
        $('.extra-block-setting-col').hide("slow");
    }
});

$('#settings-column #col-flex-direction').on('change', function () {
    flexDirectionCol = $(this).find(':selected').val();
    $('.column-elem.active-element').css('flex-direction', `${flexDirectionCol}`);
});

$('#settings-column #col-justify-content').on('change', function () {
    justifyContentCol = $(this).find(':selected').val();
    $('.column-elem.active-element').css('justify-content', `${justifyContentCol}`);
});

$('#settings-column #col-align-items').on('change', function () {
    alignItemCol = $(this).find(':selected').val();
    $('.column-elem.active-element').css('align-items', `${alignItemCol}`);
});

// COLUMN
$(document).on('drag', '.column-build', function (e) {
    let dropTarget = e.target;
    dragclass = dropTarget.className;
    removeActiveClass('.build-row1')
    dragColumn = true;
    dragChart = false;
    dragTable = false;
    dragCard = false;

    $('.active-element').removeClass('active-element')

    // console.log('DRAG', dragclass)
});

$(document).on('dragstart', '.column-build', function (e) {
    e.dataTransfer.setDragImage(e.target, 0, 0);
});

$(document).on('dragend', '.column-build', function (e) {
    console.log('END');
    $('#settings-column').show();
    $('#settings-row').hide();
    columns = $('.build-column .column-elem.active-element').parent().find('.column-elem').length;
    $('.column-result').text(columns);
    console.log('Columns', columns)
});

// add remove columns from element
$(document).on('click', '#settings-column .column-up', function () {
    console.log(columns);
    columns++;
    $('.column-elem.active-element').parent().append(`
        <div class="build-column1 column-elem block-drag" data-attr="${columns}"><span class="temp-span">Col ${columns}</span></div>
    `);

    $('.column-result').text(columns);
    console.log(columns)

});

$(document).on('click', '#settings-column .column-down', function () {
    console.log(columns)
    $('.active-element').parent().find('.column-elem[data-attr="' + columns + '"]').remove();
    columns--;
    if (columns <= 2) {
        columns = 2;
    }
    $('.column-result').text(columns);

});

// add remove card from element
$(document).on('click', '#settings-card .card-up', function () {
    console.log(cardCount);
    cardCount = $('.containers-card-wrapper.active-element .containers-card').length;
    let parentID = $('.containers-card-wrapper.active-element').attr('id');
    cardCount++;
    let id = `card-${Date.now()}`;
    $('.containers-card-wrapper.active-element').append(`
        <div class="containers-card" data-attr="${cardCount}" id="${id}">
            <div class="card-content">
                 <div class="card-title">
                       title
                 </div>
                 <div class="card-text">
                      text
                 </div>
                 </div>
                    <a class="card-btn" href="">
                                        <svg width="800px" height="800px" viewBox="0 0 1024 1024" fill="#fff" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" stroke="#fff">
<g id="SVGRepo_bgCarrier" stroke-width="0"/>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>
<g id="SVGRepo_iconCarrier">
<path d="M642.174 504.594c7.99 7.241 7.897 17.58-0.334 24.782L332.62 799.945c-8.867 7.759-9.766 21.236-2.007 30.103 7.758 8.867 21.236 9.766 30.103 2.007l309.221-270.569c27.429-24 27.792-64.127 0.89-88.507L360.992 192.192c-8.73-7.912-22.221-7.248-30.133 1.482-7.912 8.73-7.248 22.222 1.482 30.134l309.833 280.786z" fill=""/>
</g>
</svg>
                 </a>
            </div>
        </div>
    `);

    $('.card-result').text(cardCount);
    let obj = {
        "parentID": parentID,
        "id": id,
        "header": "",
        "text": "",
        "link": ""
    }
    cards.push(obj);

    console.log('CARD UP', cards)
});

$(document).on('click', '#settings-card .card-down', function () {
    let item = cards.pop();
    console.log(item)
    cards = cards.filter(card => card.id !== item.id);

    console.log('CARDS_DOWN', cards);
    cardCount = $('.containers-card-wrapper.active-element .containers-card').length;

    $('.containers-card-wrapper.active-element').find('.containers-card[data-attr="' + cardCount + '"]').remove();
    cardCount--;
    if (cardCount <= 1) {
        cardCount = 1;
    }
    $('.card-result').text(cardCount);

});


// Click on active Element of Column
$(document).on('click', '.column-elem', function (e) {
    // removeActiveClass('.build-column2')
    // removeActiveClass('.build-column1')
    removeActiveClass('.build-row1');

    removeActiveClass('.column-elem');
    $('.disabled-btn-build').each(function () {
        $(this).removeClass('disabled-btn-build')
    })

    $(this).addClass('active-element');
    borderCount = getBorderNumber($(this).css('border'))
    $(`.border-result`).text(`${borderCount}px`);
    colorBorder = $(this).css('border-color');
    console.log(columnGap)
    columnGap = parseInt($(this).parent().css('gap'));

    console.log('WIDTH COL', $(this).css('width'));
    let cWidth = parseInt($(this).css('width'))
    let elWidth = parseInt($(this).parent().css('width'))

    $('#settings-column #content-width').val(Math.round(Math.ceil(Math.ceil(cWidth + columnGap) / elWidth * 100) / 10) * 10 + '%')
    displayCol = $(this).css('display');

    $(`#settings-column input[name='col-radio'][value='${displayCol}']`).prop("checked", true);

    console.log(displayCol)

    if (displayCol == "flex") {
        $('.extra-block-setting-col').show("slow");
        console.log(flexDirectionCol, justifyContentCol, alignItemCol)
        flexDirectionCol = $(this).css('flex-direction');
        justifyContentCol = $(this).css('justify-content');
        alignItemCol = $(this).css('align-items');
    } else {
        $('.extra-block-setting-col').hide("slow");
    }
    getNumbersOfMarginOrPadding($(this).parent().css('padding'), 'padding', 'column');
    getNumbersOfMarginOrPadding($(this).parent().css('margin'), 'margin', 'column');
    $('.delete-column').removeClass('delete-btn-disabled')
    $('#settings-column').show();
    columns = $('.build-column .column-elem.active-element').parent().find('.column-elem').length;
    $('.column-result').text(columns);
    $('#settings-row').hide();
});

// ROW
// Click on active Element of Column
$(document).on('click', '.build-row1', function (e) {
    removeActiveClass('.build-row1')
    // removeActiveClass('.build-column2')
    // removeActiveClass('.build-column1')
    removeActiveClass('.column-elem');


    $('.disabled-btn-build').each(function () {
        $(this).removeClass('disabled-btn-build')
    })

    $(this).addClass('active-element');
    borderCount = getBorderNumber($(this).css('border'))
    colorBorder = $(this).css('border-color');

    displayRow = $(this).css('display');
    $(`#settings-row input[name='row-radio'][value='${displayRow}']`).prop("checked", true);

    console.log(displayRow)

    if (displayRow == "flex") {
        $('.extra-block-setting').show("slow");
        console.log(flexDirectionRow, justifyContentRow, alignItemRow)
        flexDirectionRow = $(this).css('flex-direction');
        justifyContentRow = $(this).css('justify-content');
        alignItemRow = $(this).css('align-items');
    } else {
        $('.extra-block-setting').hide("slow");
    }

    getNumbersOfMarginOrPadding($(this).css('padding'), 'padding', 'row');
    getNumbersOfMarginOrPadding($(this).css('margin'), 'margin', 'row');

    $(`#tab2-row-style .border-result`).text(`${borderCount}px`);
    $('.delete-row').removeClass('delete-btn-disabled')
    $('#settings-column').hide();
    $('#settings-row').show();
});

$(document).on('drag', '.row-build', function (e) {
    // dragRow = true;
    let dropTarget = e.target;
    dragclass = dropTarget.className;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // console.log('CLASS', targetElement, dragclass);
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')
        || targetElement.classList.contains('column-elem')
        || targetElement.classList.contains('build-main-field') || targetElement.classList.contains('build-main-field')
        || targetElement.classList.contains('drop-wrapper') || targetElement.classList.contains('temp-title')) {
        dragRow = true;
    } else {
        dragRow = false;
    }

});

$(document).on('dragstart', '.row-build', function (e) {
    e.dataTransfer.setDragImage(e.target, 0, 0);
    let dropTarget = e.target;
    dragclass = dropTarget.className;
    dragChart = false;
    dragTable = false;
    dragCard = false;

});

$(document).on('dragend', '.row-build', function (e) {
    $('#settings-row').show();
    $('#settings-column').hide();
});

$(document).on('dragover', '.block-drag', function (e) {
    e.preventDefault();
    // console.log('DRAGOVER', e.target)
    // console.log('DRAGClass', dragclass)

    // if(dragclass.includes('row-build') || dragclass.includes('column-elem')) {
    //     $('.active-element').removeClass('active-element');
    // }
});

// delete Row
$(document).on('click', '.delete-row', function () {
    $('.build-row1.active-element').remove();
    $('.build-row1').each(function () {
        if (!$(this).hasClass('active-element')) {
            $('.delete-row').addClass('delete-btn-disabled');
        } else {
            $('.delete-row').removeClass('delete-btn-disabled');
        }
    });
    if ($('.build-row1').length == 0) {
        $('#settings-row').hide();
        $('#elements-block .btn-build').addClass('disabled-btn-build');
    }
});

// delete Column
$(document).on('click', '.delete-column', function () {
    $('.column-elem.active-element').parent().remove();
    $('.column-elem').each(function () {
        if (!$(this).hasClass('active-element')) {
            $('.delete-column').addClass('delete-btn-disabled');
        } else {
            $('.delete-column').removeClass('delete-btn-disabled');
        }
    });
    if ($('.column-elem').length == 0) {
        $('#settings-column').hide();
        $('#elements-block .btn-build').addClass('disabled-btn-build');
    }
});

$(document).on('click', '.delete-card', function() {
    console.log($('.containers-card-wrapper.active-element .containers-card').length)
    $('.containers-card.active-element').remove();

    if($('.containers-card-wrapper.active-element .containers-card').length == 0) {
        let item = cards.pop();
        cards = cards.filter(card =>card.id !== item.id)
        $('.containers-card-wrapper.active-element').remove();
    }

    let item = cards.pop();
    cards = cards.filter(card =>
        card.id !== item.id)
    console.log('DELETE CARD', cards)
})

// parent field for dragable elements
$(document).on('dragover', '.drop-wrapper', function (e) {
    e.preventDefault();
    // console.log(e.target)
});

$(document).on('dragover', '.build-main-field', function (e) {
    e.preventDefault();
    //console.log(e.target)
});

$(document).on('dragenter', '.build-main-field', function (e) {
    e.preventDefault();
    removeActiveClass('.build-row1')
    removeActiveClass('.build-column2')
    removeActiveClass('.build-column1')
});

$(document).on('drop', '.build-main-field', function (e) {
    e.preventDefault();
    console.log(dragclass)

    if (dragclass) {
        if (dragclass.includes('row-build')) {
            dropRow();
        } else if (dragclass.includes('column-build')) {
            dropColumn();
        }
    }
});

// CARD ELEMENT
$(document).on('dragstart', '.card-build', function (e) {
    console.log('START Card');
    e.dataTransfer.setData('id', e.target)
    e.preventDefault();
    dragRow = false;
    dragColumn = false;
})

$(document).on('drag', '.card-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragButton = false;
    dragText = false;
    dragTable = false;
    dragHTML = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragCard = true;
        // $('#settings-button').show();
    } else {
        dragCard = false;
    }
});

$(document).on('dragend', '.card-build', function (e) {
    console.log('End');
    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    console.log('Has .block-drag ancestor:', hasBlockDragParent);

    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragCard = true;
        $('#settings-card').show();
        getHeightElements();
    } else {
        dragCard = false;
    }

})

// CHART Element

$(document).on('dragstart', '.chart-build', function (e) {
    e.dataTransfer.setData('id', e.target)
    e.preventDefault();
})
$(document).on('drag', '.chart-build', function (e) {
    dragImage = false;
    dragChart = true;
    dragHTML = false;
    dragButton = false;
    dragText = false;
    dragTable = false;
    dragCard = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragChart = true;
        // $('#settings-chart').show();
    } else {
        dragChart = false;
    }
});

$(document).on('dragend', '.chart-build', function (e) {
    // $('#settings-chart').show();
    $('#settings-image').hide();
    $('#settings-html').hide();
    dragImage = false;
    dragTable = false;
    dragCard = false;
    dragChart = true;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }
    if(!targetElement.classList.contains('block-drag') && hasBlockDragParent == true) {
        dragChart = true;
        $('#settings-chart').show();
    }
    console.log('Has .block-drag ancestor:', hasBlockDragParent);
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragChart = true;
        $('#settings-chart').show();
        getHeightElements()
    } else {
        dragChart = false;
    }
})


// HTML Element
var dragHTML = false;
$(document).on('dragstart', '.html-build', function (e) {
    e.dataTransfer.setData('id', e.target)
    e.preventDefault();
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragTable = false;
    dragHTML = true;
    dragCard = false;
})

$(document).on('drag', '.html-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragTable = false;
    dragCard = false;
    // dragHTML = true;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragHTML = true;
        // $('#settings-text').show();
    } else {
        dragHTML = false;
    }
});

$(document).on('dragend', '.html-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragTable = false;
    dragCard = false;
   // dragHTML = true;
    $('.block-drag.active-element .temp-span').remove();
    $('#html-code-input').val('');
    $('#css-code-input').val('');
    $('.save-btn-html').addClass('html-btn-hidden');
    $('.apply-btn-html').removeClass('html-btn-hidden');
    cssCode = "";

    // $('#settings-html').show();
    $('#settings-image').hide();
    $('#settings-button').hide();
    $('#settings-card').hide();
    $('#settings-text').hide();
    console.log('drag html', dragHTML)

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }
    console.log('Has .block-drag ancestor:', hasBlockDragParent);
    // if(!targetElement.classList.contains('block-drag') && hasBlockDragParent == true) {
    //     dragHtml = true;
    //     $('#settings-html').show();
    //     appendHtml();
    // }
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragHTML = true;
        $('#settings-html').show();
        getHeightElements()
    } else {
        dragHTML = false;
    }
})

// IMAGE Element
$(document).on('dragstart', '.image-build', function (e) {
    console.log('START');
    $('#settings-image').show();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-chart').hide();
    $('#settings-text').hide();
    $('#settings-card').hide();
    e.dataTransfer.setData('id', e.target)
    e.preventDefault();
    dragRow = false;
    dragColumn = false;
    dragChart = false;
    dragTable = false;
    dragCard = false;
})

$(document).on('drag', '.image-build', function (e) {
    // dragImage = true;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragHTML = false;
    dragTable = false;
    dragCard = false;
    //console.log(e.offsetX, e.offsetY)
    //console.log(e.pageX-e.offsetX, e.pageY-e.offsetY)
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    //console.log(targetElement)
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragImage = true;
        // $('#settings-text').show();
    } else {
        dragImage = false;
    }
});

$(document).on('dragend', '.image-build', function (e) {
    console.log('End');
    // $('#settings-image').show();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-table').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-card').hide();
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'

    let parentElement = targetElement;
    let hasBlockDragParent = false;


    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    console.log($('.block-drag.active-element').children().css('height'))

    console.log('Has .block-drag ancestor:', hasBlockDragParent);
// if(!targetElement.classList.contains('block-drag') && hasBlockDragParent == true) {
//     $('#settings-image').show();
//     dragImage = true;
//     appendImg();
// }
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        $('#settings-image').show();
        dragImage = true;
        getHeightElements()
    } else {
        $('#settings-image').hide();
        dragImage = false;
    }
})

// TEXT Element
var dragText = false;
$(document).on('dragstart', '.text-build', function (e) {
    e.dataTransfer.setData('id', e.target)
    e.preventDefault();
    dragRow = false;
    dragColumn = false;
    dragButton = false;
    dragImage = false;
    dragChart = false;
    dragTable = false;
    dragText = true;
    dragCard = false;
})

$(document).on('drag', '.text-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragButton = false;
    dragTable = false;
    dragHTML = false;
    dragCard = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'

    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    console.log('Has .block-drag ancestor:', hasBlockDragParent);
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragText = true;
        $('#settings-text').show();
    } else {
        dragText = false;
    }
});

$(document).on('dragend', '.text-build', function (e) {
    console.log('End');
    $('#settings-image').hide();
    // $('#settings-text').show();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-table').hide();
    $('#settings-card').hide();
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    console.log('Has .block-drag ancestor:', hasBlockDragParent);
    // if(!targetElement.classList.contains('block-drag') && hasBlockDragParent == true) {
    //     dragText = true;
    //     $('#settings-text').show();
    // }
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragText = true;
        $('#settings-text').show();
        getHeightElements()
    } else {
        dragText = false;
    }

})

// BUTTON Element
var dragButton = false;
$(document).on('dragstart', '.button-build', function (e) {
    console.log('START');
    e.dataTransfer.setData('id', e.target)
    e.preventDefault();
    dragRow = false;
    dragColumn = false;
    dragCard = false;
})

$(document).on('drag', '.button-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragTable = false;
    dragCard = false;
    // dragButton = true;
    dragHTML = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragButton = true;
        // $('#settings-button').show();
    } else {
        dragButton = false;
    }
});

$(document).on('dragend', '.button-build', function (e) {
    console.log('End');
    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-html').hide();
    $('#settings-card').hide();
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    console.log('Has .block-drag ancestor:', hasBlockDragParent);

    // if(!targetElement.classList.contains('block-drag') && hasBlockDragParent == true) {
    //     dragButton = true;
    //     $('#settings-button').show();
    //     appendButton();
    // }
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragButton = true;
        $('#settings-button').show();
        getHeightElements()
    } else {
        dragButton = false;
    }

})

// Table Element
$(document).on('dragstart', '.table-build', function (e) {
    console.log('START');
    $('#settings-image').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-chart').hide();
    $('#settings-text').hide();
    $('#settings-table').hide();
    $('#settings-card').hide();
    e.dataTransfer.setData('id', e.target)
    e.preventDefault();
    dragRow = false;
    dragColumn = false;
    dragChart = false;
    dragTable = false;
    dragCard = false;
})

$(document).on('drag', '.table-build', function (e) {
    // dragImage = true;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragHTML = false;
    dragImage = false;
    dragCard = false;

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    console.log('Has .block-drag ancestor:', hasBlockDragParent);
    // if(!targetElement.classList.contains('block-drag') && hasBlockDragParent == true) {
    //     dragTable = true;
    //     $('#settings-table').show();
    //     appendTable();
    // }
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragTable = true;
        $('#settings-table').show();

    } else {
        dragTable = false;
    }
});

$(document).on('dragend', '.table-build', function (e) {
    console.log('End');
    $('#settings-image').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-card').hide();

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    console.log('END', targetElement)
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        $('#settings-table').show();
        getHeightElements()
    }
})

$(document).on('drop', '.block-drag', function (e) {
    if (dragHTML == true) {
        console.log('HTML');
        $('.block-drag').children().removeClass('active-element');
        let html = `<div class="html-block-content active-element">
                       HTML code here
                   </div>`;
        $(this).append(html);
        $('.block-drag.active-element .temp-span').remove();

        dragHTML = false;
    }

    if (dragText == true) {
        $('.editor').text('text');

        $('.block-drag').children().removeClass('active-element');
        let text = `<div class="containers-text active-element" style="font-size: 16px;">
                       text
                   </div>`;
        $(this).append(text);
        $('.block-drag.active-element .temp-span').remove();

        console.log(parseInt($('.containers-text').css('font-size')))
        $('.toolbar-text #size').val(`${Math.floor(parseInt($('.containers-text.active-element').css('font-size')))}`).prop('selected', true);
        $('.sp-preview-inner').attr('style', "background-color: rgb(0, 0, 0)");
        $('.toolbar-text #fonts').val('Arial').prop('selected', true);
        dragText = false;
    }
    if (dragChart == true) {
        $('.block-drag').children().removeClass('active-element');
        indexChart++;
        // console.log(indexChart);
        // console.log('APPEND CHART', dragRow);
        $('.settings-chart').show();
        let chartId = 'myChart' + Date.now();
        let count = indexChart + 1;

        let chart = `<div class="isResizable" style="height: max-content">
      <div class="chart-container" index="${count}" style="position: relative;">
        <canvas id="${chartId}" class="active-element" style="width: 100%;height: 100%"></canvas>
      </div></div>`;
        $(this).append(chart);
        $('.block-drag.active-element .temp-span').remove();

        dragChart = false;

        var ctx = document.getElementById(chartId).getContext('2d');
        createChart(ctx, chartId);

        let chartContainer = $('.isResizable:last')[0];

        $('.isResizable:last canvas.active-element').click();

        dragChart = false;
    }
    if (dragButton == true) {
        $('.block-drag').children().removeClass('active-element');
        console.log('EVENT DROP', event.dataTransfer.getData('text/plain'))
        console.log('APPEND ROW ih btn', dragRow);
        let btn = `<div class="containers-button active-element">
                       <input type="button" class="button-btn" value="Button">
                   </div>`;
        $(this).append(btn);
        $('.block-drag.active-element .temp-span').remove();

        dragButton = false;
        // $(".containers-button").resizable({
        //     containment: ".block-drag",
        // });
    }

    if (dragTable == true) {
        console.log('dragTable')
        $('.block-drag').children().removeClass('active-element');
        // if ($('.build-table-wrapper.active-element').length > 0) {
        //     console.log($('.build-table-wrapper.active-element').length)
        //     $('.build-table-wrapper.active-element').remove();
        // }

        var tableBlockContent =
            $(`<div class="build-table-wrapper active-element">
    <table class="build-table">
        <thead>
        <tr>
            <th><span contenteditable="true">&nbsp; Header 1</span>&nbsp; <i class="fa fa-sort fa-lg "></i></th>
            <th><span contenteditable="true">&nbsp; Header 2</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
            <th><span contenteditable="true">&nbsp; Header 3</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
            <th><span contenteditable="true">&nbsp; Header 4</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
            <th><span contenteditable="true">&nbsp; Header 5</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
        </tr>
        </thead>
        <tbody>
        <tr>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
        </tr>
        <tr>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
        </tr>
        <tr>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
            <th contenteditable="true"></th>
        </tr>
        <tbody>
    </table>
</div>`);
        $('.block-drag.active-element .temp-span').remove();
        $('.block-drag.active-element').append(tableBlockContent);

        dragTable = false;

        sortTable()
}

    if (dragImage == true) {
        let img = `<div class="containers-img">
      <div class="imageWrapper active-element">
        <img class="image" src="./img/add-img.jpg">
      </div>
    </div>`;
        $('.block-drag.active-element .temp-span').remove();
        $('.block-drag.active-element').append(img);

        dragImage = false;
        dragChart = false;
        console.log('APPEND ROW ih IMG', dragRow);
    }

    if (dragCard == true) {
        $('.block-drag').children().removeClass('active-element');
        console.log('APPEND ROW ih btn', dragCard);
        let id = `card-${Date.now()}`;
        let parentID = `cardBlock-${Date.now()}-1`;
        cards = [{
            "parentID": parentID,
            "id": id,
            "header": "",
            "text": "",
            "link": "",
        }]
        let card = `<div class="containers-card-wrapper active-element" id="${parentID}">
                       <div class="containers-card active-element" id="${id}">
            <div class="card-content">
                 <div class="card-title">
                       title
                 </div>
                 <div class="card-text">
                      text
                 </div>
                 </div>
                    <a class="card-btn" href="">
                    <svg width="800px" height="800px" viewBox="0 0 1024 1024" fill="#fff" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" stroke="#fff">
<g id="SVGRepo_bgCarrier" stroke-width="0"/>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>
<g id="SVGRepo_iconCarrier">
<path d="M642.174 504.594c7.99 7.241 7.897 17.58-0.334 24.782L332.62 799.945c-8.867 7.759-9.766 21.236-2.007 30.103 7.758 8.867 21.236 9.766 30.103 2.007l309.221-270.569c27.429-24 27.792-64.127 0.89-88.507L360.992 192.192c-8.73-7.912-22.221-7.248-30.133 1.482-7.912 8.73-7.248 22.222 1.482 30.134l309.833 280.786z" fill=""/>
</g>
</svg>
                 </a>
            </div></div>`;
        $(this).append(card);
        $('.block-drag.active-element .temp-span').remove();
        dragCard = false;
    }
});

$(document).on('click', '.containers-card', function(e) {
    e.preventDefault();
    e.stopPropagation();
    removeActiveClassElement($(this))
    $(this).parent().addClass('active-element');

    $('.card-result').text(`${$('.containers-card-wrapper.active-element .containers-card').length}`);

    let width = $(this).css('width');
    let height = $(this).css('height');
    let gap = $('.containers-card-wrapper.active-element').css('column-gap');
    let flexDirection = $('.containers-card-wrapper.active-element').css('flex-direction');

    $(`#settings-card #card-flex-direction option[value=${flexDirection}]`).prop('selected', true);

    $('#settings-card .width-card').val(width);
    $('#settings-card .height-card').val(height)
    $('#settings-card .gpa-card').val(gap);

    $('#settings-image').hide();
    $('#settings-table').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-card').show();

    $('.header-card').val(`${$(this).find('.card-title').text().trim()}`);
    $('.text-card').val(`${$(this).find('.card-text').text().trim()}`);
    $('.link-card').val(`${$(this).find('.card-btn').attr('href').trim()}`);

    $('.save-card-info').text('Save');
})

$(document).on('click', '.containers-card-wrapper', function(e) {
    e.preventDefault();
    removeActiveClassElement($(this))
    $(this).parent().addClass('active-element');
    $('.card-result').text(`${$(this).find('.containers-card').length}`);

    let width = $(this).find('.containers-card').css('width');
    let height = $(this).find('.containers-card').css('height');
    let gap = $('.containers-card-wrapper.active-element').css('column-gap');
    let flexDirection = $('.containers-card-wrapper.active-element').css('flex-direction');

    $(`#settings-card #card-flex-direction option[value=${flexDirection}]`).prop('selected', true);

    $('#settings-card .width-card').val(width);
    $('#settings-card .height-card').val(height)
    $('#settings-card .gpa-card').val(gap);

    $('#settings-image').hide();
    $('#settings-table').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-card').show();
})



$(document).on('click', '.containers-button', function () {
    removeActiveClassElement($(this))
    $(this).parent().addClass('active-element');

    buttonLeftCount = Math.floor(parseInt($(this).css('left')) / parseInt($(this).parent().css('width')) * 100);
    buttonTopCount = Math.floor(parseInt($(this).css('top')) / parseInt($(this).parent().css('height')) * 100);
    $('.left-button-result').text(buttonLeftCount + '%');
    $('.top-button-result').text(buttonTopCount + '%');

    let arrBorder = $(this).find('.button-btn').css('border').split(' ');
    let borderButtonWidth = Math.ceil(parseInt(arrBorder[0]));
    borderButtonRadiusCount = Math.ceil(parseInt($(this).find('.button-btn').css('border-radius')));
    $('#settings-button .border-result').text(`${borderButtonWidth}px`);
    borderCount = borderButtonWidth;

    console.log('border-radius', borderButtonRadiusCount)

    $('#settings-button .border-radius-btn-result').text(borderButtonRadiusCount);

    colorBorder = $(this).find('.button-btn').css('border-color');
    $('#settings-button #shape-color-border').val(`${rgbToHex(colorBorder)}`);

    colorText = $(this).find('.button-btn').css('color');
    $('#settings-button #shape-color-btn').val(`${rgbToHex(colorText)}`);

    let colorBack = $(this).find('.button-btn').css('background-color');
    $('#settings-button #shape-color-back').val(`${rgbToHex(colorBack)}`);


    btnPaddingTop = parseInt($(this).find('.button-btn').css('padding-top'));
    $(`#tab2-button-style #padding-top`).val(btnPaddingTop);
    btnPaddingRight = parseInt($(this).find('.button-btn').css('padding-right'));
    $(`#tab2-button-style #padding-right`).val(btnPaddingRight);
    btnPaddingLeft = parseInt($(this).find('.button-btn').css('padding-left'));
    $(`#tab2-button-style #padding-left`).val(btnPaddingLeft);
    btnPaddingBottom = parseInt($(this).find('.button-btn').css('padding-bottom'));
    $(`#tab2-button-style #padding-bottom`).val(btnPaddingBottom);


    // console.log('LINE', parseInt($(this).find('.button-btn').css('line-height')))
    // btnLineHeight = parseInt($(this).find('.button-btn').css('line-height'));
    // $(`#tab2-button-style .line-height-result`).text(btnLineHeight);

    btnFontSize = $(this).find('.button-btn').css('font-size');
    $(`#tab2-button-style .font-size-input-btn`).text(btnFontSize);
    console.log('Font-size', btnFontSize)

    textBtn = $(this).find('.button-btn').val();
    $(`#tab1-button-layout .text-btn-input`).val(textBtn);

    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').show();

});

$(document).on('click', '.containers-text', function () {
    removeActiveClassElement($(this))
    console.log('LEFT', Math.floor(parseInt($(this).css('left')) / parseInt($(this).parent().css('width')) * 100))
    console.log('TOP', Math.floor(parseInt($(this).css('top')) / parseInt($(this).parent().css('height')) * 100))
    console.log('Margin', $(this).css('margin').length)
    textLeftCount = Math.floor(parseInt($(this).css('left')) / parseInt($(this).parent().css('width')) * 100);
    textTopCount = Math.floor(parseInt($(this).css('top')) / parseInt($(this).parent().css('height')) * 100);
    $('.left-texteditor-result').text(textLeftCount + '%');
    $('.top-texteditor-result').text(textTopCount + '%');


    console.log(parseInt($(this).attr('style', 'font-size')))
    let sizeValue = $(this).find('.text-span').last().attr('style');
    console.log(sizeValue)

    if(sizeValue) {
        let size = sizeValue.split(';')[0];
        let match = size.match(/(\d+\.\d+)/);
        if(match) {
            let number = vwToPx(+parseFloat(match[0]));
            console.log(Math.floor(number))
            $('.toolbar-text #size').val(`${Math.floor(number)}`).prop('selected', true);
        }
    } else {
        // let size = parseInt($(this).css('font-size'));
        console.log('sizeVALUE', 16);
        $(this).attr('style', 'font-size:16px;');
        $('.toolbar-text #size').val('16').prop('selected', true);
    }

    let fontColor = $(this).find('font').last().attr('color');

    let fontFace = $(this).find('font').last().attr('face');

    console.log(fontColor);
    if(fontColor) {
        $('.sp-preview-inner').attr('style', `background-color: ${fontColor}`);
    } else {
        $('.sp-preview-inner').attr('style', `background-color: #fff`);    }


    if(fontFace) {
        $('.toolbar-text #fonts').val(fontFace).prop('selected', true);
    } else {
        $('.toolbar-text #fonts').val('Arial').prop('selected', true);
    }


    // if(isNaN(sizeValue)) {
    //     sizeValue = parseInt($(this).css('font-size'))
    //     console.log('sizeValue', sizeValue);
    // } else {
    //     console.log('RRRRRRRRR', vwToPx(sizeValue));
    // }

    // $('.toolbar-text #size').val(`${Math.floor(parseInt($('.containers-text.active-element').css('font-size')))}`).prop('selected', true);
    // $('.sp-preview-inner').attr('style', "background-color: rgb(0, 0, 0)");
    // $('.toolbar-text #fonts').val('Arial').prop('selected', true);


    if ($(this).css('margin').length > 4) {
        $('#text-center').prop('checked', true);
    } else {
        $('#text-center').prop('checked', false);
    }

    if ($(this).hasClass('active-element')) {
    } else {
        $('.active-element').each(function () {
            $(this).removeClass('active-element');
        });

        $(this).addClass('active-element');
        let draggableContainer = $(this).parent();

        var parentWidth = draggableContainer.width();
        var elementWidth = $(this).width();
        var widthPercentage = (elementWidth / parentWidth) * 100;
        $('#tab2-text-style .width-text').val(Math.floor(widthPercentage) + '%');
        //   });
    }

    $('.editor').html($(this).html());
    $('#settings-image').hide();
    $('#settings-text').show();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
});


$(document).on('click', '.html-block-content', function () {
    removeActiveClassElement($(this));
    // $(".html-block-content").draggable({ disabled: true });
    // let draggableContainer = $(this).parent();
    // $(this).draggable({
    //     disabled: false,
    //     containment: draggableContainer,
    //     scroll: false
    // });
    // $(".html-block-content").each( function(){
    // $(this).draggable({ disabled: true }
    // });
    // $(this).draggable({
    //     disabled: false,
    //     containment: '.active-element',
    //     scroll: false
    // });
    $('#settings-image').hide();
    $('#settings-text').hide();
    // $('#settings-chart').hide();
    $('#settings-html').show();
    $('#settings-button').hide();

    $('.delete-html').removeClass('html-btn-hidden');
    // $('.html-block-content').removeClass('active-element');
    // $(this).addClass('active-element');

    htmlCode = $(this).html();
    cssCode = $(this).attr('data-style');

    $('#html-code-input').val(htmlCode);
    $('#css-code-input').val(cssCode);
    $('.save-btn-html').removeClass('html-btn-hidden');
    $('.apply-btn-html').addClass('html-btn-hidden');
})


$(document).on('click', '.chart-container.active-element', function () {
    $('#settings-chart').show();
});

$(document).on('click', '.isResizable', function () {
    console.log('CLICK CHART')

    removeActiveClassElement($(this));
    $(this).find('canvas').addClass('active-element');
    $(this).addClass('active-element');
    // widthChart = $(this).css('width');
    // console.log('widthChart', widthChart)
    chartLeftCount = Math.floor(parseInt($(this).css('left')) / parseInt($(this).parent().css('width')) * 100);
    chartTopCount = Math.floor(parseInt($(this).css('top')) / parseInt($(this).parent().css('height')) * 100);
    console.log(chartLeftCount, chartTopCount)
    $('.left-chart-result').text(chartLeftCount + '%');
    $('.top-chart-result').text(chartTopCount + '%');

    chartWidthCount = Math.floor(parseInt($(this).css('width')) / parseInt($(this).parent().css('width')) * 100);

    console.log('chartWidthCount', chartWidthCount)
    $('.chart-width-result').text(chartWidthCount + '%');

    if (chartWidthCount == 100) {
        $('#full-width').prop('checked', true);
    } else {
        $('#full-width').prop('checked', false);
    }


    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').show();
    // $('#settings-html').hide();
    $('#settings-button').hide();
});

$(document).on('click', '.imageWrapper', function () {
    removeActiveClassElement($(this))
    console.log('WIDTH IMAGE', Math.floor(parseInt($(this).parent().css('width'))
        / parseInt($(this).parent().parent().css('width')) * 100), parseInt($(this).parent().css('width')));
    console.log('height IMAGE', Math.floor(parseInt($(this).parent().css('height'))
        / parseInt($(this).parent().parent().css('height')) * 100), parseInt($(this).parent().css('height')));
// let unitW = $(this).parent().css('width').split(' ');
// let unitH = $(this).parent().css('height').split(' ');
// console.log(unitW, unitH)

    console.log(unitWidthHeight)

    if (unitWidthHeight == "px") {
        widthImgSize = parseInt($(this).parent().css('width'));
        heightImgSize = parseInt($(this).parent().css('height'));
    } else {
        widthImgSize = Math.floor(parseInt($(this).parent().css('width'))
            / parseInt($(this).parent().parent().css('width')) * 100);

        heightImgSize = Math.floor(parseInt($(this).parent().css('height'))
            / parseInt($(this).parent().parent().css('height')) * 100);
    }

    console.log(heightImgSize, widthImgSize)


    $(`#settings-image .width-img-result`).text(`${widthImgSize}${unitWidthHeight}`);
    $(`#settings-image .height-img-result`).text(`${heightImgSize}${unitWidthHeight}`);

    $('.imageWrapper').each(function () {
        $(this).removeClass('active-element');
    })
    $(this).addClass('active-element');
    // makeImageDraggable();
    $('#settings-image').show();
    $('#settings-html').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-button').hide();

    console.log('Left', Math.round(parseInt($(this).parent().css('left'))
        / parseInt($(this).parent().parent().css('width')) * 100))

    console.log('Top', Math.round(parseInt($(this).parent().css('left'))
        / parseInt($(this).parent().parent().css('width')) * 100))

    leftImgCount = Math.round(parseInt($(this).parent().css('left'))
        / parseInt($(this).parent().parent().css('width')) * 100);
    $(`#settings-image .left-img-result`).text(`${leftImgCount}%`);

    topImgCount = Math.round(parseInt($(this).parent().css('top'))
        / parseInt($(this).parent().parent().css('width')) * 100);
    $(`#settings-image .top-img-result`).text(`${topImgCount}%`);

    if ($(this).parent().css('margin').length > 4) {
        $('#img-center').prop('checked', true);
        $(`#settings-image .left-img-result`).text(`0%`);
    } else {
        $('#img-center').prop('checked', false);
    }
})

$(document).on('click', '.build-main-field', function (event) {
    var clickedElement = $(event.target);

    if (clickedElement.hasClass('block-drag') || clickedElement.hasClass('temp-span')
        || clickedElement.hasClass('column-elem')) {
        // $(this).children().each(function () {
        //     $(this).attr('dragable', false);
        //     $(this).removeClass('active-element');
        // });
        $('.block-drag').each(function () {
            // console.log('tut dragable elem')
            // $(this).children().removeAttr("draggable")
            // $(this).children().removeClass('ui-draggable')
            // $(this).children().removeClass('ui-draggable-handle')
            // $(this).children().removeClass('active-element');

            if ($('canvas').length > 0) {
                $('canvas').removeClass('active-element');
                // $('canvas').attr('draggable', false);
            }

            $('#settings-image').hide();
            $('#settings-html').hide();
            $('#settings-text').hide();
            $('#settings-chart').hide();
            $('#settings-button').hide();

        });

        $('.column-elem').each(function () {
            $(this).children().removeAttr("draggable")
            $(this).children().removeClass('active-element');
            if ($('canvas').length > 0) {
                $('canvas').removeClass('active-element');
                $('canvas').attr('draggable', false);
            }
        });

    }

    if (!$(event.target).hasClass('image')) {
        $('.imageWrapper').removeClass('active-element');
    } else if (!$(event.target).hasClass('chart-container')) {
        $('.chart-container canvas').removeClass('active-element');
        $('.isResizable').removeClass('active-element');
    } else if (!$(event.target).hasClass('containers-button')) {
        $('containers-button').removeClass('active-element');
    } else if (!$(event.target).hasClass('containers-text')) {
        $('containers-text').removeClass('active-element');
    } else {
        $(this).addClass('active-element');
    }

    $('.build-main-field').removeClass('active-element');
});


$(document).on('dragover', '.block-drag', function (e) {
    e.preventDefault();
    $(this).addClass('active-element');
    if (dragRow == true || dragColumn == true) {
        $('.active-element').removeClass('active-element');
    }
})

$(document).on('dragleave', '.block-drag', function (e) {
    e.preventDefault();
    $(this).removeClass('active-element');

})

$(document).on('drop', '.block-drag', function (e) {
    e.preventDefault();
    $('.block-drag').each(function () {
        $(this).removeClass('active-element');
    })
    $(this).addClass('active-element');
})


// OBJECT FIT STYLE BACKGROUND IMAGE
var objectFit = $(".object-fit:checked").val();
$(document).on('click', '.object-fit input', function () {
    objectFit = $(this).val();
    console.log(objectFit)
});


var countBlock = 1;
var htmlCode;
var cssCode;

$(document).on('click', '.apply-btn-html', function () {
    applyStyles();
    dragRow = false;
    dragColumn = false;
    $('.block-drag').each(function () {
        if ($(this).hasClass('active-element')) {
            $(this).find('.temp-span').remove();
            htmlCode = $('#html-code-input').val();
            cssCode = $('#css-code-input').val();
            $('.html-block-content').attr('data-style', cssCode);
            let blockClass = generateBlockClass();
            // var htmlBlockContent =
            //     $(`<div class="html-block-content" data-style='${cssCode}' style="display: inline-block;"
            //     draggable="true"></div>`).html(htmlCode);
            // $(this).append(htmlBlockContent);

            console.log(htmlCode.includes('isResizable'))

            $('.html-block-content').attr('data-style', cssCode)
            $('.html-block-content').html(htmlCode);
            if (htmlCode.includes('isResizable')) {
                console.log('TRETERTERTRETER')
                $('.isResizable:last').click();
            }
        }
    });
});

$(document).on('click', '.save-btn-html', function () {
    applyStyles();
    htmlCode = $('#html-code-input').val();
    cssCode = $('#css-code-input').val();
    $('.html-block-content.active-element').html(htmlCode);

    $('.html-block-content.active-element').attr('data-style', cssCode);

})

// $(document).on('click', '.html-block-content', function () {
//     $('.delete-html').removeClass('html-btn-hidden');
//     $('.html-block-content').removeClass('active-element');
//     $(this).addClass('active-element');
//     $('#settings-html').show();
//
//     htmlCode = $(this).html();
//     cssCode = $(this).attr('data-style');
//
//     $('#html-code-input').val(htmlCode);
//     $('#css-code-input').val(cssCode);
//     $('.save-btn-html').removeClass('html-btn-hidden');
//     $('.apply-btn-html').addClass('html-btn-hidden');
// });

$('.advanced-html-block').on('click', function () {
    console.log('HTML STYLE');
    $('.box').removeClass('loader-hidden');
    if (!cssCode) {
        getStyle();
    } else {
        $('#css-code-input').val(cssCode);
        $('.box').addClass('loader-hidden');
    }
});


function generateBlockClass() {
    return 'html-' + countBlock++;
}

$('#html-code-input').on('input', function () {
    var classNames = extractClassNames($(this).val());
    var cssText = generateCSS(classNames);

    $('#css-code-input').val(cssText);
});

$(document).on('change', '#html-code-input', function () {
    if ($(this).val().length > 0) {
        $('.advanced-html-block').removeClass('style-hidden');
    }
});

//
$('.img-file-input').change(function (e) {

    const reader = new FileReader();
    const inputTarget = e.target;
    const file = inputTarget.files[0];

    console.log(file)
    reader.addEventListener("load", function (e) {
        const readerTarget = e.target;
        $('.imageWrapper.active-element .image').attr('src', readerTarget.result);
    });
    reader.readAsDataURL(file);
});


//DELETE ELEMENTS
$(document).on('click', '.delete-html', function () {
    $('.html-block-content.active-element').remove();
    $(this).addClass('html-btn-hidden');
    $('#html-code-input').val("");
    $('#css-code-input').val("");
})

$(document).on('click', '.delete-image', function () {
    $('.imageWrapper.active-element').parent().remove();
    $('#settings-image').hide();
})

$(document).on('click', '.delete-button', function () {
    $('.containers-button.active-element').remove();
    $('#settings-button').hide();
})

$(document).on('click', '.delete-text', function () {
    $('.containers-text.active-element').remove();
    $('#settings-text').hide();
})


changeMarginUnits('#tab3-row-advanced');
changeMarginUnits('#tab3-column-advanced');

changePaddingUnits('#tab3-row-advanced');
changePaddingUnits('#tab3-column-advanced');


// changePaddingUnits('#tab3-row-advanced');
// changePaddingUnits('#tab3-column-advanced');

getMarginRow('margin-top', topEl);
getMarginRow('margin-left', left);
getMarginRow('margin-right', right);
getMarginRow('margin-bottom', bottom);

getMarginColumn('margin-top', topEl);
getMarginColumn('margin-left', left);
getMarginColumn('margin-right', right);
getMarginColumn('margin-bottom', bottom);

getPaddingRow('padding-top', topEl);
getPaddingRow('padding-left', left);
getPaddingRow('padding-right', right);
getPaddingRow('padding-bottom', bottom);

getPaddingColumn('padding-top', top);
getPaddingColumn('padding-left', left);
getPaddingColumn('padding-right', right);
getPaddingColumn('padding-bottom', bottom);

backgroundImageSize('#settings-row', '.build-row1');
backgroundImageSize('#settings-column', '.column-elem');

backgroundImage('#settings-column', '.column-elem');
backgroundImage('#settings-row', '.build-row1');

backgroundColor('#settings-column', '.column-elem.active-element');
backgroundColor('#settings-row', '.build-row1.active-element');

backgroundColor('#settings-text', '.containers-text.active-element');
backgroundColor('#settings-button', '.containers-button.active-element .button-btn');

colorOverlay('#settings-column', '.column-elem');
colorOverlay('#settings-row', '.build-row1');

colorOverlay('#settings-card', '.containers-card .card-btn');

resetOverlay('#settings-column', '.column-elem');
resetOverlay('#settings-row', '.build-row1');

backgroundImagePosition('#settings-column', '.column-elem');

borderUp('#settings-column', '.column-elem.active-element');
borderUp('#settings-row', '.build-row1.active-element');

borderUp('#settings-text', '.containers-text.active-element');
borderDown('#settings-text', '.containers-text.active-element');

borderUp('#settings-button', '.containers-button.active-element .button-btn');
borderDown('#settings-button', '.containers-button.active-element .button-btn');

borderDown('#settings-column', '.column-elem.active-element');
borderDown('#settings-row', '.build-row1.active-element');

borderColor('#settings-column', '.column-elem.active-element');
borderColor('#settings-row', '.build-row1.active-element');

borderColor('#settings-text', '.containers-text.active-element');

borderColor('#settings-button', '.containers-button.active-element .button-btn');


widthImgUp('#tabs-content-image', '.imageWrapper');
widthImgDown('#tabs-content-image', '.imageWrapper');

heightImgUp('#tabs-content-image', '.imageWrapper');
heightImgDown('#tabs-content-image', '.imageWrapper');

objectFitImg('#tabs-content-image', '.imageWrapper');

borderImgUp('#tabs-content-image', '.imageWrapper');
borderImgDown('#tabs-content-image', '.imageWrapper');
borderImgColor('#tabs-content-image', '.imageWrapper');

borderImgRadiusUp('#tabs-content-image', '.imageWrapper');
borderImgRadiusDown('#tabs-content-image', '.imageWrapper');

borderChartRadiusUp('#tabs-content-chart', '.isResizable');
borderChartRadiusDown('#tabs-content-chart', '.isResizable');

borderTextRadiusUp('#settings-text', '.containers-text');
borderTextRadiusDown('#settings-text', '.containers-text');

textLeftUp('#settings-text', '.containers-text');
textLeftDown('#settings-text', '.containers-text');

textTopUp('#settings-text', '.containers-text');
textTopDown('#settings-text', '.containers-text');

chartLeftUp('#settings-chart', '.isResizable');
chartLeftDown('#settings-chart', '.isResizable');

chartWidthUp('#settings-chart', '.isResizable');
chartWidthDown('#settings-chart', '.isResizable');

chartTopUp('#settings-chart', '.isResizable');
chartTopDown('#settings-chart', '.isResizable');

borderButtonRadiusUp('#settings-button', '.containers-button');
borderButtonRadiusDown('#settings-button', '.containers-button');

buttonLeftUp('#settings-button', '.containers-button');
buttonLeftDown('#settings-button', '.containers-button');

buttonTopUp('#settings-button', '.containers-button');
buttonTopDown('#settings-button', '.containers-button');

imgLeftUp('#settings-image', '.containers-img');
imgLeftDown('#settings-image', '.containers-img');

imgTopUp('#settings-image', '.containers-img');
imgTopDown('#settings-image', '.containers-img');

colorText('#settings-button  #shape-color-btn', '.containers-button.active-element .button-btn');


function vwToPx(value) {
    var w = window,
        d = document,
        e = d.documentElement,
        g = d.getElementsByTagName('body')[0],
        x = w.innerWidth || e.clientWidth || g.clientWidth,
        y = w.innerHeight|| e.clientHeight|| g.clientHeight;

    var result = (x*value)/100;
    return +result;
}