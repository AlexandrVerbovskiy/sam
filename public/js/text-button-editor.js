var textEditor = [];

$(document).on('click', '.save-btn-text', function () {
  // console.log('SAVE', $('.editor').html());
    let timestamp = new Date().getTime();
    let id;

    console.log(timestamp)

    $('.containers-text.active-element').html($('.editor').html());
        $('.containers-text.active-element').attr('id', `text-${timestamp}`);
        id = `text-${timestamp}`
    $('.containers-text.active-element').attr('data-text', $('.editor').html());

    let text = {
        id: id,
        text: $('.editor').html()
    }

    textEditor.push(text)

    makeFontAdaptive();

    console.log('TExt EDITOR ARRAY', textEditor)

})

function pxToVw(pxValue, screenWidth) {
    console.log(pxValue, screenWidth)
    return (pxValue / screenWidth) * 100;
}



function makeFontAdaptive() {
    var size = parseInt($('.editor').css('font-size'));
    var selection = window.getSelection();
    console.log(selection)
    var screenWidth = window.innerWidth;
    var vwValue = pxToVw(size, screenWidth);
    $('.containers-text.active-element').css('font-size', vwValue + 'vw')
    $('.containers-text.active-element').css('line-height', vwValue * 1.3 + 'vw')
    //document.querySelector('span').style.lineHeight = vwValue / 1.2 + 'vw';
}

function changeListMarkerColor(color) {
    var selection = window.getSelection();
    var range = selection.getRangeAt(0);
    var listElement = range.commonAncestorContainer;

    while (listElement && !listElement.matches('ul, ol')) {
        listElement = listElement.parentNode;
    }

    if (listElement) {
        var markerStyle = 'color: ' + color + ';';
        listElement.setAttribute('style', markerStyle);
    }
}

$(document).ready(function () {
    $('#bold').on('click', function () {
        document.execCommand('bold', false, null);
    });

    $('#italic').on('click', function () {
        document.execCommand('italic', false, null);
    });

    $('#underline').on('click', function () {
        document.execCommand('underline', false, null);
    });

    $('#align-left').on('click', function () {
        document.execCommand('justifyLeft', false, null);
    });

    $('#align-center').on('click', function () {
        document.execCommand('justifyCenter', false, null);
    });

    $('#align-right').on('click', function () {
        document.execCommand('justifyRight', false, null);
    });

    $('#list-ul').on('click', function () {
        document.execCommand('insertUnorderedList', false, null);
    });

    $('#list-ol').on('click', function () {
        document.execCommand('insertOrderedList', false, null);
    });

    $('#fonts').on('change', function () {
        var font = $(this).val();
        document.execCommand('fontName', false, font);
    });


    $('#link').on('click', function () {
        var selection = window.getSelection();
        var selectedText = selection.toString();

        if (selectedText.trim() !== '') {
            var range = selection.getRangeAt(0);
            range.deleteContents();

            $('#urlInput').val('');
            $('#urlInput').data('linktext', selectedText);
            $('#urlInput').show();
            $('#insertLink').show();
            $('#urlInput').focus();
        }
    });

    $('#insertLink').on('click', function () {
        var url = $('#urlInput').val();

        if (url) {
            var linkText = $('#urlInput').data('linktext');

            if (linkText) {
                var link = '<a href="' + url + '" target="_blank">' + linkText + '</a>';
                var range = window.getSelection().getRangeAt(0);
                var span = document.createElement('span');
                span.innerHTML = link;
                range.deleteContents();
                // range.insertNode(span);
                $('.editor').append(span)
            }
        }

        $('#urlInput').data('linktext', '');
        $('#urlInput').hide();
        $('#insertLink').hide();
        $('#urlInput').val('');
    });

//font-size и line-height из px в vw

    $('#size').on('change', function () {
        var size = parseFloat($(this).val());
        var selection = window.getSelection();

        if (selection.rangeCount > 0 && !isNaN(size)) {
            var range = selection.getRangeAt(0);
            var selectedText = range.cloneContents(); // Создаем копию выделенного контента

            // Проверяем, есть ли текст внутри выделенного фрагмента
            if (hasTextContent(selectedText)) {
                // Создаем новый спан и устанавливаем размер шрифта
                var newSpan = createAndSetFontSize(selectedText, size);
                range.deleteContents(); // Удаляем старый текст из редактора
                range.insertNode(newSpan); // Вставляем обновленный текст
            }
        }
    });

    function hasTextContent(element) {
        var textContent = element.textContent || element.innerText || "";
        return textContent.trim() !== '';
    }

    function createAndSetFontSize(element, size) {
        var span = document.createElement('span');
        span.classList.add('text-span');

        var screenWidth = window.innerWidth;
        var vwValue = pxToVw(size, screenWidth);

        // Устанавливаем размер шрифта в виртуальных единицах vw
        span.style.fontSize = vwValue + 'vw';
        span.style.lineHeight = vwValue / 1.2 + 'vw';

        span.appendChild(element);

        return span;
    }


    function getExistingSpan(range) {
        var commonAncestorContainer = range.commonAncestorContainer;

        // Поиск родительского span
        while (commonAncestorContainer) {
            if (commonAncestorContainer.nodeType === Node.ELEMENT_NODE && commonAncestorContainer.classList.contains('text-span')) {
                return commonAncestorContainer;
            }
            commonAncestorContainer = commonAncestorContainer.parentNode;
        }

        return null;
    }

    function setFontSize(span, size) {
        var screenWidth = window.innerWidth;
        var vwValue = pxToVw(size, screenWidth);

        // Устанавливаем размер шрифта в виртуальных единицах vw
        span.style.fontSize = vwValue + 'vw';
        span.style.lineHeight = vwValue / 1.2 + 'vw';
    }

    // $('#color').spectrum({
    //     color: '#000',
    //     showPalette: true,
    //     showInput: true,
    //     showInitial: true,
    //     preferredFormat: "hex",
    //     showButtons: false,
    //     change: function (color) {
    //         color = color.toHexString();
    //         document.execCommand('foreColor', false, color);
    //         changeListMarkerColor(color);
    //     }
    // });

    $('#color').spectrum({
        color: '#000',
        showPalette: true,
        showInput: true,
        showInitial: true,
        preferredFormat: "hex",
        showButtons: false,
        change: function (color) {
            color = color.toHexString();
            // Устанавливаем цвет текста явным образом, вместо использования document.execCommand
            document.execCommand('styleWithCSS', false, true);
            document.execCommand('foreColor', false, color);
            document.execCommand('styleWithCSS', false, false);
            changeListMarkerColor(color);
        }
    });

});

$('#tab2-text-style .width-text').on('input', function () {
    widthText = $(this).val();
    $('.containers-text.active-element').css('width', `${widthText}`);
});


function closeColorPicker() {
    $('#color').spectrum('hide');
}


$(document).on('click', function (event) {
    var target = $(event.target);
    var colorPicker = $('#color');

    if (!target.closest(colorPicker).length) {
        closeColorPicker();
    }
});
