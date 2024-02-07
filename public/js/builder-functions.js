// if ($('.containers-text').length > 0) {
//     updateContainersTextPosition($(".containers-text"))
// }
if ($('.containers-button').length > 0) {
    updateContainersTextPosition($(".containers-button"));
}
if ($('.html-block-content').length > 0) {
    updateContainersTextPosition($(".html-block-content"));
}

function removeActiveClassElement(elem) {
    $('.active-element').each(function () {
        $(this).removeClass('active-element')
    })
    elem.addClass('active-element');
}

function updateElementPositionInPercentage($element) {
    var $parentContainer = $element.parent();
    var parentWidth = $parentContainer.width();
    var parentHeight = $parentContainer.height();

    var elementWidth = $element.width();
    var elementHeight = $element.height();
    var elementLeft = $element.position().left;
    var elementTop = $element.position().top;

    var widthPercentage = (elementWidth / parentWidth) * 100;
    var heightPercentage = (elementHeight / parentHeight) * 100;
    var leftPercentage = (elementLeft / parentWidth) * 100;
    var topPercentage = (elementTop / parentHeight) * 100;

    $element.css({
        width: widthPercentage + "%",
        height: heightPercentage + "%",
        left: leftPercentage + "%",
        top: topPercentage + "%"
    });
}

// function removeActiveClassElement(elem) {
//     $('.active-element').each(function () {
//         $(this).removeAttr('draggable');
//         $(this).removeClass('ui-draggable');
//         $(this).removeClass('active-element');
//     });
//
//     elem.addClass('active-element');
//     elem.attr('draggable', true);
//     elem.draggable({
//         containment: '.active-element',
//         scroll: false
//     });
// }
// tabs on setting builder
function getOpenTabs(tabsNav, tabContent) {
    $(`${tabsNav} li:first-child`).addClass('active');
    $(`${tabContent}`).hide();
    $(`${tabContent}:first`).show();

    $(`${tabsNav} li`).click(function () {
        $(`${tabsNav} li`).removeClass('active');
        $(this).addClass('active');
        $(`${tabContent}`).hide();

        var activeTab = $(this).find('a').attr('href');
        $(activeTab).fadeIn();

        return false;
    });
}


function rangeSlideWidth(value) {
    $('#widthValue').text(`${value}px`);
    document.getElementById('slider_line').style.width = +(value - 8) / 10 + '%';
}

function rangeSlideScale(value) {
    $('#scaleValue').text(`${value}px`);
    document.getElementById('slider_line-scale').style.width = +(value - 8) / 10 + '%';
}


function removeActiveClass(className) {
    $(`${className}`).each(function () {
        $(this).removeClass('active-element');
    });
}

function dropRow() {
    if (dragRow === true) {
        // console.log('APPEND ROW', dragRow);
        $('#settings-row').show();
        $('#settings-column').hide();
        let rows = `<div class="build-row1 block-drag" data-row=${rowCount}>
                    <span class="temp-span"> Row ${rowCount}</span>
                </div>`;
        $('#elements-block .btn-build').each(function () {
            $(this).removeClass('disabled-btn-build');
            $(this).attr("draggable", true);
        });

        $('.temp-title').empty().remove();
        $('.build-main-field').css('padding', '40px 20px 40px 20px');
        $('.drop-wrapper').css('margin-top', '0');
        $('.drop-wrapper').addClass('drop-container');

        // if ($('.build-column1.block-drag').hasClass('active-element')
        //     || $('.build-column2.block-drag').hasClass('active-element')) {
        //     $(this).append(rows);
        // } else {
        $('.drop-wrapper').append(rows);
        // }

        $(`div[data-row="${rowCount}"]`).addClass('active-element');

        rowCount++;
        dragRow = false;

    }
}

function dropColumn() {
    if (dragColumn == true) {
      //  console.log('APPEND Column', columnCount);
        if ($('.build-column').length) {
            removeActiveClass('.build-column2')
            removeActiveClass('.build-column1')
        }
        let column = `<div class="build-column" data-column="${columnCount}">
      <div class="build-column1 column-elem block-drag active-element"><span class="temp-span"> Col 1</span></div>
      <div class="build-column2 column-elem block-drag"><span class="temp-span"> Col 2</span></div>
    </div>`;

        $('#elements-block .btn-build').each(function () {
            $(this).removeClass('disabled-btn-build');
            $(this).attr("draggable", true);
        });

        $('.temp-title').empty().remove();
        $('.drop-wrapper').css('margin-top', '0');
        $('.drop-wrapper').addClass('drop-container');

        // if ($('.build-row1').hasClass('active-element')) {
        //     if ($('.build-row1.active-element .temp-span').length) {
        //         $('.temp-span').empty();
        //     }
        //     $('.build-row1.active-element').css('position', 'relative');
        //     $('.build-row1.active-element').append(column);
        //     $('.build-row1.active-element .build-column').attr('data-column', columnCount).addClass('column-child');
        //     columnCount++;
        // } else {
        $('.drop-wrapper').append(column);
        // $('.build-row1.active-element').css('position', 'static');
        // $('.drop-wrapper .build-column').attr('data-column', columnCount).removeClass('column-child');
        columnCount++;
        // }
        dragColumn = false;
    }
}

function getStyle() {
    let textareaValue = $("#html-code-input").val();
    let classNames = extractClassNames(textareaValue);

    let cssText = generateCSS(classNames);
    ;
    $('#css-code-input').val(cssText);
    $('.box').addClass('loader-hidden');
}


function extractClassNames(text) {
    var classRegex = /\bclass\s*=\s*["']([^"']+)/g;
    var classNames = [];
    var match;

    while ((match = classRegex.exec(text)) !== null) {
        var classes = match[1].split(" ");
        classNames = classNames.concat(classes);

        if (match[1] === "") {
            break;
        }
    }

    var uniqueClassNames = Array.from(new Set(classNames));
    $('.box').addClass('loader-hidden');
    return uniqueClassNames;
}


function generateCSS(classNames) {
    var cssText = "";
    for (var i = 0; i < classNames.length; i++) {
        cssText += "." + classNames[i] + " {\n";
        cssText += "  /* Your style css*/\n";
        cssText += "}\n\n";
    }
    return cssText;
}

function applyStyles() {
    var cssText = $("#css-code-input").val();
    var styleTag = document.createElement("style");
    styleTag.innerHTML = cssText;
    document.head.appendChild(styleTag);
}

function hexToRgb(hex) {
    hex = hex.replace('#', '');
    var r = parseInt(hex.substring(0, 2), 16);
    var g = parseInt(hex.substring(2, 4), 16);
    var b = parseInt(hex.substring(4, 6), 16);

    return {r, g, b};
}

function rgbToHex(rgb) {
    // Разбиваем строку на значения R, G и B
    if(rgb) {
        var values = rgb.substring(rgb.indexOf('(') + 1, rgb.indexOf(')')).split(',');
        var r = parseInt(values[0].trim());
        var g = parseInt(values[1].trim());
        var b = parseInt(values[2].trim());

        // Конвертируем значения R, G и B в шестнадцатеричный формат
        var hexValue = "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);

        return hexValue;
    }
}

function getNumbersOfMarginOrPadding(paddingString, styleCss, block) {
    let paddingValues = paddingString.split(" ");

    if (paddingValues.length == 1) {
        topEl = parseInt(paddingValues[0]);
        bottom = parseInt(paddingValues[0]);
        right = parseInt(paddingValues[0]);
        left = parseInt(paddingValues[0]);
    } else if (paddingValues.length == 2) {
        topEl = parseInt(paddingValues[0]);
        bottom = parseInt(paddingValues[0]);
        right = parseInt(paddingValues[1]);
        left = parseInt(paddingValues[1]);
    } else if (paddingValues.length == 3) {
        topEl = parseInt(paddingValues[0]);
        bottom = parseInt(paddingValues[1]);
        right = parseInt(paddingValues[1]);
        left = parseInt(paddingValues[2]);
    } else if (paddingValues.length == 4) {
        topEl = parseInt(paddingValues[0]);
        right = parseInt(paddingValues[1]);
        bottom = parseInt(paddingValues[2]);
        left = parseInt(paddingValues[3]);
    } else {
        console.error("Error");
    }

    if (styleCss === 'margin' && block == 'row') {
        $('#tab3-row-advanced #margin-top').val(`${topEl}`);
        $('#tab3-row-advanced #margin-bottom').val(`${bottom}`);
        $('#tab3-row-advanced #margin-left').val(`${left}`);
        $('#tab3-row-advanced #margin-right').val(`${right}`);
    }

    if (styleCss === 'padding' && block == 'row') {
        $('#tab3-row-advanced #padding-top').val(`${topEl}`);
        $('#tab3-row-advanced #padding-bottom').val(`${bottom}`);
        $('#tab3-row-advanced #padding-left').val(`${left}`);
        $('#tab3-row-advanced #padding-right').val(`${right}`);
    }

    if (styleCss === 'margin' && block == 'column') {
        $('#tab3-column-advanced #margin-top').val(`${topEl}`);
        $('#tab3-column-advanced #margin-bottom').val(`${bottom}`);
        $('#tab3-column-advanced #margin-left').val(`${left}`);
        $('#tab3-column-advanced #margin-right').val(`${right}`);
    }

    if (styleCss === 'padding' && block == 'column') {
        $('#tab3-column-advanced #padding-top').val(`${topEl}`);
        $('#tab3-column-advanced #padding-bottom').val(`${bottom}`);
        $('#tab3-column-advanced #padding-left').val(`${left}`);
        $('#tab3-column-advanced #padding-right').val(`${right}`);
    }
}


function getMarginRow(elem, pos) {
    $(document).on('input', `#tab3-row-advanced #${elem}`, function () {
        marginUnits = $('#tab3-row-advanced .adv-header-block #margin-item').find(':selected').val();
        let val = $(this).val().trim();
        $('.build-row1.active-element').css(`${elem}`, `${val}${marginUnits}`);
    })
}

function getMarginColumn(elem) {
    $(document).on('input', `#tab3-column-advanced #${elem}`, function () {
        let val = $(this).val().trim();
        marginUnits = $('#tab3-column-advanced .adv-header-block #margin-item').find(':selected').val();
        //  console.log(val, marginUnits);
        $('.column-elem.active-element').parent().css(`${elem}`, `${val}${marginUnits}`);
    })
}

function getPaddingRow(elem) {
    $(document).on('input', `#tab3-row-advanced #${elem}`, function () {
        let val = $(this).val().trim();
        paddingUnits = $('#tab3-row-advanced .adv-header-block #padding-item').find(':selected').val();
        // console.log(val, paddingUnits);
        $('.build-row1.active-element').css(`${elem}`, `${val}${paddingUnits}`);
    })
}

function getPaddingColumn(elem) {
    $(document).on('input', `#tab3-column-advanced #${elem}`, function () {
        let val = $(this).val().trim();
        paddingUnits = $('#tab3-column-advanced .adv-header-block #padding-item').find(':selected').val();
        // console.log(val, paddingUnits);
        $('.column-elem.active-element').parent().css(`${elem}`, `${val}${paddingUnits}`);
    })
}

function changeMarginUnits(classBlock) {
    $(`${classBlock} .adv-header-block #margin-item`).on('change', function () {
        marginUnits = $(this).find(':selected').val();
        // console.log(marginUnits)
        $(`${classBlock} #margin-top`).trigger("input");
        $(`${classBlock} #margin-left`).trigger("input");
        $(`${classBlock} #margin-right`).trigger("input");
        $(`${classBlock} #margin-bottom`).trigger("input");
    })
}


function changePaddingUnits(classBlock) {
    $(`${classBlock} .adv-header-block #padding-item`).on('change', function () {
        paddingUnits = $(this).find(':selected').val();
        // console.log(paddingUnits)
        $(`${classBlock} #padding-top`).trigger("input");
        $(`${classBlock} #padding-left`).trigger("input");
        $(`${classBlock} #padding-right`).trigger("input");
        $(`${classBlock} #padding-bottom`).trigger("input");
    })
}

function backgroundColor(classBlock, classElem) {
    $(`${classBlock} #shape-color-back`).change(function () {
        $(`${classElem}`).css('background-image', 'none');
        $(`${classElem}`).css('background-color', $(this).val());

        $(`${classBlock} .back-size`).hide();
    })
}

// function backgroundImage(classBlock, classElem) {
//     $(`${classBlock} .background-file-input`).change(function () {
//         var reader = new FileReader();
//         reader.onload = function (e) {
//             backgroundImageUrl = `url('${e.target.result}')`;
//             $(`${classElem}.active-element`).css('background-image', backgroundImageUrl);
//             // $('.build-row1.active-element').css('background':'linear-gradient(
//             //     rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('')');
//         };
//         reader.readAsDataURL(this.files[0]);
//         $(`${classBlock} .back-size`).css("display", "flex");
//
//         if (classBlock == '#settings-column') {
//             $(`${classBlock} .back-position`).css("display", "flex");
//         }
//     });
// }

function backgroundImage(classBlock, classElem) {
    $(`${classBlock} .background-file-input`).change(function () {
        var reader = new FileReader();
        var backgroundImageUrl;

        reader.onload = function (e) {
            backgroundImageUrl = `url('${e.target.result}')`;
            console.log(e.target.result)
            $(`${classElem}.active-element`).css('background-image', backgroundImageUrl);
        };

        reader.readAsDataURL(this.files[0]);
        $(`${classBlock} .back-size`).css("display", "flex");

        if (classBlock == '#settings-column') {
            $(`${classBlock} .back-position`).css("display", "flex");
        }

        // Добавим следующую строку, чтобы сбросить значение input
        $(this).val('');
    });
}



function backgroundImageSize(classBlock, classElem) {
    $(document).on('click', `${classBlock} .object-fit input`, function () {
        // console.log($(this).val())
        $(`${classElem}.active-element`).css('background-size', $(this).val());
    });
}

function backgroundImagePosition(classBlock, classElem) {
    $(`${classBlock} #background-position`).on('change', function () {
        position = $(this).find(':selected').val();
        // console.log(position)
        $(`${classElem}.active-element`).css('background-position', `${position}`);
    });
}

function colorOverlay(classBlock, classElem) {
    $(`${classBlock} #shape-color-overlay`).on('change', function (e) {
        e.preventDefault();
        var opacity = 1;
        var colorHex = $(this).val();
        var colorRGB = hexToRgb(colorHex);
        var colorRGBA = `rgba(${colorRGB.r}, ${colorRGB.g}, ${colorRGB.b}, ${opacity})`;
        var gradientValue = `linear-gradient(to bottom, ${colorRGBA}, rgb(49, 49, 49))`;
        $(`${classElem}`).attr('style', `background-image: ${gradientValue}`);
    });
}

function colorOverlayCard(classBlock, classElem) {
    $(`${classBlock} #shape-color-overlay1, ${classBlock} #shape-color-overlay2`).on('change', function (e) {
        e.preventDefault();
        var opacity = 1;
        var shapeColorHex = $(`${classBlock} #shape-color-overlay1`).val();
        var shapeColorRGB = hexToRgb(shapeColorHex);
        var shapeColorRGBA = `rgba(${shapeColorRGB.r}, ${shapeColorRGB.g}, ${shapeColorRGB.b}, ${opacity})`;

        var textColorHex = $(`${classBlock} #shape-color-overlay2`).val();
        var textColorRGB = hexToRgb(textColorHex);
        var textColorRGBA = `rgba(${textColorRGB.r}, ${textColorRGB.g}, ${textColorRGB.b}, ${opacity})`;

        var gradientValue = `linear-gradient(to bottom, ${shapeColorRGBA}, ${textColorRGBA})`;
        $(`${classElem}`).attr('style', `background-image: ${gradientValue}`);
    });
}

function resetOverlay(classBlock, classElem) {
    $(`${classBlock} .reset-overlay`).on('click', function () {
        var img = $(`${classElem}.active-element`).css('background');

        const urlRegex = /url\((.*?)\)/;
        const matches = img.match(urlRegex);

        if (matches && matches.length > 1) {
            const urlContent = matches[1];
            // console.log(urlContent);
            $(`${classElem}.active-element`).css('background', `url(${urlContent}) center / cover no-repeat`);
        } else {
            console.log("URL not found in the CSS string.");
        }
    });
}


function getBorderNumber(string) {
    var elements = string.split(' ');
    for (var i = 0; i < elements.length; i++) {
        if (elements[i].includes("px")) {
            var number = parseFloat(elements[i].replace("px", ""));
            var roundedNumber = Math.round(number);
            return roundedNumber;
        }
    }
    return null;
}

function borderUp(classBlock, classElem) {
    $(document).on('click', `${classBlock} .border-up`, function () {
        $(`${classBlock} .border-result`).text(`${borderCount}px`);
        $(`${classElem}`).css("border", `${borderCount}px solid ${colorBorder}`)
        borderCount++;
    })
}

function borderDown(classBlock, classElem) {
    $(document).on('click', `${classBlock} .border-down`, function () {
        if (borderCount <= 1) {
            borderCount = 1;
        }
        borderCount--;
        $(`${classBlock} .border-result`).text(`${borderCount}px`);
        $(`${classElem}`).css("border", `${borderCount}px solid ${colorBorder}`)

    })
}

function borderColor(classBlock, classElem) {
    $(`${classBlock} #shape-color-border`).on('change', function () {
        colorBorder = $(this).val();
      //  console.log(colorBorder)
        $(`${classElem}`).css("border-color", colorBorder)
    });
}


function colorText(classBlock, classElem) {
    $(`${classBlock}`).on('change', function () {
        colorText = $(this).val();
      //  console.log(colorText)
        $(`${classElem}`).css("color", colorText)
    });
}

function objectFitImg(classBlock, classElem) {
    $(`${classBlock} input[name="cover-img"]`).on('change', function () {
        let position = $(this).val();
        //  console.log(position, classElem)
        $(`${classElem}.active-element`).find('img').css('object-fit', `${position}`);
    });
}

var borderTextRadiusCount = 1;

function borderTextRadiusUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-text-radius-up`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .border-text-radius-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-text-radius-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .border-radius-text-result`).text(`${borderTextRadiusCount}px`);
        $(`${classElem}.active-element`).css("border-radius", `${borderTextRadiusCount}px`);
        borderTextRadiusCount++;
    }
}

function borderTextRadiusDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-text-radius-down`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .border-text-radius-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-text-radius-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (borderTextRadiusCount <= 1) {
            borderTextRadiusCount = 1;
        }
        borderTextRadiusCount--;
        $(`${classBlock} .border-radius-text-result`).text(`${borderTextRadiusCount}px`);
        $(`${classElem}.active-element`).css("border-radius", `${borderTextRadiusCount}px`)
    }
}

var borderButtonRadiusCount = 1;

function borderButtonRadiusUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-btn-radius-up`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .border-btn-radius-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-btn-radius-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .border-radius-btn-result`).text(`${borderButtonRadiusCount}px`);
        $(`${classElem}.active-element .button-btn`).css("border-radius", `${borderButtonRadiusCount}px`);
        borderButtonRadiusCount++;
    }
}

function borderButtonRadiusDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .border-btn-radius-down`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .border-btn-radius-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .border-btn-radius-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        $(`.containers-text.active-element`).css("margin", `0`);
        if (borderButtonRadiusCount <= 1) {
            borderButtonRadiusCount = 1;
        }
        borderButtonRadiusCount--;
        $(`${classBlock} .border-radius-btn-result`).text(`${borderButtonRadiusCount}px`);
        $(`${classElem}.active-element .button-btn`).css("border-radius", `${borderButtonRadiusCount}px`)
    }
}


var textLeftCount = 1;

function textLeftUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-text-up`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .left-text-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-text-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $('#text-center').prop('checked', false);
        $(`.containers-text.active-element`).css("margin", `0`);
        $(`${classBlock} .left-texteditor-result`).text(`${textLeftCount}%`);
        $(`${classElem}.active-element`).css("left", `${textLeftCount}%`);
        let wElem = Math.ceil(parseInt($('.containers-text.active-element').css('width')) / parseInt($('.containers-text.active-element').parent().css('width')) * 100);
       // console.log(wElem)
        if (textLeftCount >= (100 - wElem)) {
            textLeftCount = (100 - wElem);
        } else {
            textLeftCount++;
        }

    }
}

function textLeftDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-text-down`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .left-text-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-text-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        $('#text-center').prop('checked', false);
        $(`.containers-text.active-element`).css("margin", `0`);
        if (textLeftCount <= 1) {
            textLeftCount = 1;
        }
        textLeftCount--;
        $(`${classBlock} .left-texteditor-result`).text(`${textLeftCount}%`);
        $(`${classElem}.active-element`).css("left", `${textLeftCount}%`)
    }
}

var textTopCount = 1;

function textTopUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-text-up`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .top-text-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-text-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
       // $('#text-center').prop('checked', false);
        // $(`.containers-text.active-element`).css("margin", `0`);
        $(`${classBlock} .top-texteditor-result`).text(`${textTopCount}%`);
        $(`${classElem}.active-element`).css("top", `${textTopCount}%`);
        let hElem = Math.ceil(parseInt($('.containers-text.active-element').css('height')) / parseInt($('.containers-text.active-element').parent().css('height')) * 100);
    //    console.log(hElem)
        if (textTopCount >= (100 - hElem)) {
            textTopCount = 100 - hElem
        }
        textTopCount++;
    }
}

function textTopDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-text-down`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .top-text-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-text-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
      //  $('#text-center').prop('checked', false);
        // $(`.containers-text.active-element`).css("margin", `0`);
        if (textTopCount <= 1) {
            textTopCount = 1;
        }
        textTopCount--;
        $(`${classBlock} .top-texteditor-result`).text(`${textTopCount}%`);
        $(`${classElem}.active-element`).css("top", `${textTopCount}%`)
    }
}


$('#text-center').click(function () {
    if ($(this).is(':checked')) {
        $(this).prop('checked', true);
        $(`.containers-text.active-element`).css("margin-left", `auto`);
        $(`.containers-text.active-element`).css("margin-right", `auto`);
        $(`.containers-text.active-element`).css("left", `0`);
        $(`#settings-text .left-texteditor-result`).text(`0%`);
        // $(`#settings-text .top-texteditor-result`).text(`0%`);
       // textTopCount = 0;
        //  textLeftCount = 0;
    } else {
         $(`.containers-text.active-element`).css("margin", `0`);
        $(this).prop('checked', false);
    }
});

$('#img-center').click(function () {
    if ($(this).is(':checked')) {
        $(this).prop('checked', true);
        $(`.imageWrapper.active-element`).parent().css("margin", `auto`);
        $(`.imageWrapper.active-element`).parent().css("left", `0`);
        $(`#settings-image .left-img-result`).text(`0%`);
        imgLeftCount = 0;
        // textLeftCount = 0;
    } else {
        $(`.imageWrapper.active-element`).parent().css("margin", `0`);
        $(this).prop('checked', false);
    }
});

$('#float-right-btn').click(function () {
    $('#float-bottom-right-btn').prop('checked', false);
    $('#float-center-btn').prop('checked', false);
    if ($(this).is(':checked')) {
        $(this).prop('checked', true);
        $(`.containers-button.active-element`).css("position", 'absolute');
        $(`.containers-button.active-element`).css("right", '0');
        $(`.containers-button.active-element`).css("top", '0');
        $(`.containers-button.active-element`).css("left", `auto`);
        $(`.containers-button.active-element`).css("top", `0`);
        $(`#settings-button .left-button-result`).text(`0%`);
        $(`#settings-button .top-button-result`).text(`0%`);
        buttonLeftCount = 0;
        buttonTopCount = 0;
    } else {
        $(this).prop('checked', false);
    }
});
$('#float-bottom-right-btn').click(function () {
    $('#float-right-btn').prop('checked', false);
    $('#float-center-btn').prop('checked', false);
    if ($(this).is(':checked')) {
        $(this).prop('checked', true);
        $(`.containers-button.active-element`).css("position", 'absolute');
        $(`.containers-button.active-element`).css("right", '0');
        $(`.containers-button.active-element`).css("bottom", '0');
        $(`.containers-button.active-element`).css("left", `auto`);
        $(`.containers-button.active-element`).css("top", `auto`);
        $(`#settings-button .left-button-result`).text(`0%`);
        $(`#settings-button .top-button-result`).text(`0%`);
        buttonLeftCount = 0;
        buttonTopCount = 0;
    } else {
        $(this).prop('checked', false);
    }
});

$('#float-center-btn').click(function () {
    $('#float-right-btn').prop('checked', false);
    $('#float-bottom-right-btn').prop('checked', false);
    if ($(this).is(':checked')) {
        $(this).prop('checked', true);
        $(`.containers-button.active-element`).css("position", 'relative');
        $(`.containers-button.active-element`).css("margin", '0 auto');
        $(`.containers-button.active-element`).css("right", '0');
        $(`.containers-button.active-element`).css("bottom", '0');
        $(`.containers-button.active-element`).css("left", `0`);
        $(`.containers-button.active-element`).css("top", `0`);
        $(`#settings-button .left-button-result`).text(`0%`);
        $(`#settings-button .top-button-result`).text(`0%`);
        buttonLeftCount = 0;
        buttonTopCount = 0;
    } else {
        $(this).prop('checked', false);
    }
});


var buttonLeftCount = 0;

function buttonLeftUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-button-up`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .left-button-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-button-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .left-button-result`).text(`${buttonLeftCount}%`);
        $(`${classElem}.active-element`).css("left", `${buttonLeftCount}%`);
        let wElem = Math.ceil(parseInt($('.containers-button.active-element').css('width')) / parseInt($('.containers-button.active-element').parent().css('width')) * 100);
      //  console.log(wElem)
        if (buttonLeftCount >= (100 - wElem)) {
            buttonLeftCount = (100 - wElem);
        } else {
            buttonLeftCount++;
        }

    }
}

function buttonLeftDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .left-button-up`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .left-button-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .left-button-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (buttonLeftCount <= 1) {
            buttonLeftCount = 0;
        } else {
            buttonLeftCount--;
        }
        $(`${classBlock} .left-button-result`).text(`${buttonLeftCount}%`);
        $(`${classElem}.active-element`).css("left", `${buttonLeftCount}%`)
    }
}

var buttonTopCount = 0;

function buttonTopUp(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-button-up`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .top-button-up`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-button-up`, function () {
        increaseBorderUp();
    });

    function increaseBorderUp() {
        $(`${classBlock} .top-button-result`).text(`${buttonTopCount}%`);
        $(`${classElem}.active-element`).css("top", `${buttonTopCount}%`);
        let hElem = Math.ceil(parseInt($('.containers-button.active-element').css('height')) / parseInt($('.containers-button.active-element').parent().css('height')) * 100);
      //  console.log(hElem)
        if (buttonTopCount >= (100 - hElem)) {
            buttonTopCount = 100 - hElem
        }
        buttonTopCount++;
    }
}

function buttonTopDown(classBlock, classElem) {
    let interval;
    $(document).on('mousedown', `${classBlock} .top-button-down`, function (event) {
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

    $(document).on('mouseleave', `${classBlock} .top-button-down`, function () {
        clearInterval(interval);
    });

    $(document).on('click', `${classBlock} .top-button-down`, function () {
        increaseBorderDown();
    });

    function increaseBorderDown() {
        if (buttonTopCount <= 1) {
            buttonTopCount = 0;
        } else {
            buttonTopCount--;
        }
        $(`${classBlock} .top-button-result`).text(`${buttonTopCount}%`);
        $(`${classElem}.active-element`).css("top", `${buttonTopCount}%`)
    }
}


// Button Element
$(`#tab2-button-style #padding-item`).on('change', function () {
    // paddingUnits = $(this).find(':selected').val();
    // // console.log(paddingUnits)
    btnPaddingUnit = $(this).find(':selected').val();
    $(`#tab2-button-style #padding-top`).trigger("input");
    $(`#tab2-button-style #padding-left`).trigger("input");
    $(`#tab2-button-style #padding-right`).trigger("input");
    $(`#tab2-button-style #padding-bottom`).trigger("input");
    // console.log('TOP', $(`#tab2-button-style #padding-top`).val())
    // console.log('left', $(`#tab2-button-style #padding-left`).val())
    // console.log('right', $(`#tab2-button-style #padding-right`).val())
    // console.log('bottom', $(`#tab2-button-style #padding-bottom`).val())
})

$(`#tab2-button-style .margin-number-wrapper input`).on('input', function () {

    if ($(this).attr('id') == 'padding-top') {
      //  console.log('TOP', $(`#tab2-button-style #padding-top`).val());
        btnPaddingTop = $(`#tab2-button-style #padding-top`).val();
        $('.containers-button.active-element .button-btn').css('padding-top', `${btnPaddingTop}${btnPaddingUnit}`);
    }
    if ($(this).attr('id') == 'padding-left') {
        btnPaddingLeft = $(`#tab2-button-style #padding-left`).val();
      //  console.log('left', btnPaddingLeft);
        $('.containers-button.active-element .button-btn').css('padding-left', `${btnPaddingLeft}${btnPaddingUnit}`);
    }
    if ($(this).attr('id') == 'padding-right') {
        btnPaddingRight = $(`#tab2-button-style #padding-right`).val();
       // console.log('Right', btnPaddingRight);
        $('.containers-button.active-element .button-btn').css('padding-right', `${btnPaddingRight}${btnPaddingUnit}`);
    }
    if ($(this).attr('id') == 'padding-bottom') {
        btnPaddingBottom = $(`#tab2-button-style #padding-bottom`).val()
      //  console.log('Button', btnPaddingBottom);
        $('.containers-button.active-element .button-btn').css('padding-bottom', `${btnPaddingBottom}${btnPaddingUnit}`);
    }
})


// $(document).on('click', `#tab2-button-style .line-height-up`, function () {
//     btnLineHeight++;
//     $(`#tab2-button-style .line-height-result`).text(`${btnLineHeight}`);
//     $('.containers-button.active-element .button-btn').css("line-height", `${btnLineHeight}`)
//
// })
//
//
// $(document).on('click', `#tab2-button-style .line-height-down`, function () {
//     if (btnLineHeight <= 1) {
//         btnLineHeight = 1;
//     }
//     btnLineHeight--;
//     $(`#tab2-button-style .line-height-result`).text(`${btnLineHeight}`);
//     $('.containers-button.active-element .button-btn').css("line-height", `${btnLineHeight}`)
//
// })


$(`#tab2-button-style .font-size-input-btn`).on('input', function () {
    var size = parseInt($(this).val());
    var selection = window.getSelection();
    var screenWidth = window.innerWidth;
    var vwValue = pxToVw(size, screenWidth);
    // $('.containers-button.active-element .button-btn').css('font-size', vwValue + 'vw')
    btnFontSize = vwValue + 'vw';
   // console.log(btnFontSize);
    $('.containers-button.active-element .button-btn').css("font-size", `${btnFontSize}`);
});

$(`#tab1-button-layout .text-btn-input`).on('input', function () {
    textBtn = $(this).val();
  //  console.log(textBtn);
    $('.containers-button.active-element .button-btn').val(textBtn);
});

// function updateImageWrapperPosition() {
//     var $buildRow = $(".block-drag");
//     var $imageWrapper = $(".imageWrapper");
//
//     var buildRowWidth = $buildRow.width();
//     var buildRowHeight = $buildRow.height();
//     var imageWrapperWidth = $imageWrapper.width();
//     var imageWrapperHeight = $imageWrapper.height();
//
//     var left = parseFloat($imageWrapper.css("left"));
//     var top = parseFloat($imageWrapper.css("top"));
//
//     // Проверяем, не выходит ли imageWrapper за пределы .build-row1
//     if (left + imageWrapperWidth > buildRowWidth) {
//         left = buildRowWidth - imageWrapperWidth;
//     }
//     if (top + imageWrapperHeight > buildRowHeight) {
//         top = buildRowHeight - imageWrapperHeight;
//     }
//
//     // Устанавливаем новые координаты
//     $imageWrapper.css({ left: left + "px", top: top + "px" });
// }

function updateContainersTextPosition(containersText) {
    let buildRow = $(".block-drag");

    let buildRowWidth = buildRow.width();
    let buildRowHeight = buildRow.height();
    let containersTextWidth = containersText.width();
    let containersTextHeight = containersText.height();

    let left = parseFloat(containersText.css("left"));
    let top = parseFloat(containersText.css("top"));

    // Проверяем, не выходит ли containersText за пределы .build-row1
    if (left + containersTextWidth > buildRowWidth) {
        left = buildRowWidth - containersTextWidth;
    }
    if (top + containersTextHeight > buildRowHeight) {
        top = buildRowHeight - containersTextHeight;
    }

    // Устанавливаем новые координаты
    containersText.css({left: left + "px", top: top + "px"});
}


document.addEventListener('DOMContentLoaded', () => {
    const blocksContainer = document.querySelector('.drop-wrapper');
if (blocksContainer) {
    blocksContainer.addEventListener('click', e => {
        const block = e.target.closest('.block-drag.active-element');
        if (e.target.classList.contains('move-down') && block.nextElementSibling) {
            const nextBlock = block.nextElementSibling;
            const textElement = block.querySelector('.containers-text');

            if (textElement) {
                nextBlock.insertBefore(textElement, nextBlock.firstChild);
            }
        }
    });
}
});


moveElementDown('.move-text-down', '.containers-text');
moveElementDown('.move-button-down', '.containers-button');
// moveElementDown('.move-img-down', '.containers-img .imageWrapper');
moveElementDown('.move-chart-down', '.isResizable');
moveElementDown('.move-html-down', '.html-block-content');
moveElementDown('.move-row-down', '.build-row1.block-drag');
moveElementDown('.move-table-down', '.build-table-wrapper');


moveElementUp('.move-text-up', '.containers-text');
moveElementUp('.move-button-up', '.containers-button');
// moveElementUp('.move-img-up', '.containers-img .imageWrapper');
moveElementUp('.move-html-up', '.html-block-content');
moveElementUp('.move-chart-up', '.isResizable');
moveElementUp('.move-row-up', '.build-row1.block-drag');
moveElementUp('.move-table-up', '.build-table-wrapper');

moveImgUp('.move-img-up');
moveImgDown('.move-img-down');

moveColUp('.move-col-up');
moveColDown('.move-col-down');

moveCardsUp('.move-card-up');
moveCardsDown('.move-card-down');

function moveElementUp(btn, elem) {
    $(`${btn}`).on('click', function () {
        const activeElement = $(`${elem}.active-element`);
        const prevElement = activeElement.prev();

        if (prevElement.length > 0) {
            activeElement.insertBefore(prevElement);
        }
    });
}

function moveElementDown(btn, elem) {
    $(`${btn}`).on('click', function () {
        const activeElement = $(`${elem}.active-element`);
        const nextElement = activeElement.next();
        if (nextElement.length > 0) {
            activeElement.insertAfter(nextElement);
        }
    });
}

function moveImgUp(btn) {

    $(`${btn}`).on('click', function () {
        const activeElement = $('.imageWrapper.active-element').parent();
        const prevElement = activeElement.prev();

        if (prevElement.length > 0) {
            activeElement.insertBefore(prevElement);
        }
    });
}

function moveImgDown(btn) {
    $(`${btn}`).on('click', function () {
        const activeElement = $('.imageWrapper.active-element').parent();
        const nextElement = activeElement.next();
        if (nextElement.length > 0) {
            activeElement.insertAfter(nextElement);
        }
    });
}

function moveColUp(btn) {

    $(`${btn}`).on('click', function () {
        const activeElement = $('.column-elem.active-element').parent();
        const prevElement = activeElement.prev();

        if (prevElement.length > 0) {
            activeElement.insertBefore(prevElement);
        }
    });
}

function moveColDown(btn) {
    $(`${btn}`).on('click', function () {
        const activeElement = $('.column-elem.active-element').parent();
        const nextElement = activeElement.next();
        if (nextElement.length > 0) {
            activeElement.insertAfter(nextElement);
        }
    });
}

function moveCardsUp(btn) {
    $(`${btn}`).on('click', function () {
        const activeElement = $('.containers-card-wrapper.active-element');
        const prevElement = activeElement.prev();
        if (prevElement.length > 0) {
            activeElement.insertBefore(prevElement);
        }
    });
}

function moveCardsDown(btn) {
    $(`${btn}`).on('click', function () {
        const activeElement = $('.containers-card-wrapper.active-element');
        const nextElement = activeElement.next();
        if (nextElement.length > 0) {
            activeElement.insertAfter(nextElement);
        }
    });
}


// $('.move-text-down').on('click', function() {
//     const activeElement = $('.containers-text.active-element');
//     const nextElement = activeElement.next();
//
//     if (nextElement.length > 0) {
//         activeElement.insertAfter(nextElement);
//     }
// });
//
// $('.move-text-up').on('click', function() {
//     const activeElement = $('.containers-text.active-element');
//     const prevElement = activeElement.prev();
//
//     if (prevElement.length > 0) {
//         activeElement.insertBefore(prevElement);
//     }
// });

var maxHeight = 0;

function getHeightElements() {
    var $blockDrag = $('.block-drag.active-element');
    var $containers = $blockDrag.children();
    $containers.each(function () {
        var containerHeight = $(this).css('height');
        // if (containerHeight > maxHeight) {
        maxHeight += parseInt(containerHeight);
        // }
    });
    if (maxHeight > parseInt($('.block-drag.active-element').css('height'))) {
        $('.block-drag.active-element').css('height', 'auto')
        if($('.block-drag.active-element').hasClass('column-elem')) {
            $('.column-elem.active-element').parent().css('height', 'auto');
        }
    }
}


