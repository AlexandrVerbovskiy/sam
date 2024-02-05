var textEditor = [];
let text = {};

$(document).on('click', '.save-btn-text', function () {
  // console.log('SAVE', $('.editor').html());
  //  let timestamp = new Date().getTime();
   // let id;

  //  console.log(timestamp)

    $('.containers-text.active-element').html($('.editor').html());
// $('.containers-text.active-element').attr('id', `text-${timestamp}`);
// id = `text-${timestamp}`
    $('.containers-text.active-element').attr('data-text', $('.editor').html());

    let newText = {
        'id': $('.containers-text.active-element').attr('id'),
        'text': $('.editor').html()
    }

// Check if an object with the same ID already exists in the textEditor array
    const existingTextIndex = textEditor.findIndex(item => item.id === newText.id);

    if (existingTextIndex !== -1) {
        // If the object exists, update it
        textEditor[existingTextIndex] = newText;
    } else {
        // If the object doesn't exist, add it to the array
        textEditor.push(newText);
    }

    makeFontAdaptive();
    //
    // console.log('TExt EDITOR ARRAY', textEditor)
})

function pxToVw(pxValue, screenWidth) {
    return (pxValue / screenWidth) * 100;
}



function makeFontAdaptive() {
    var size = parseInt($('.editor').css('font-size'));
    var selection = window.getSelection();
    // console.log(selection)
    var screenWidth = window.innerWidth;
    var vwValue = pxToVw(size, screenWidth);
    $('.containers-text.active-element').css('font-size', vwValue + 'vw')
    $('.containers-text.active-element').css('line-height', vwValue * 1.3 + 'vw')
    //document.querySelector('span').style.lineHeight = vwValue / 1.2 + 'vw';
}

// function changeListMarkerColor(color) {
//     var selection = window.getSelection();
//     var range = selection.getRangeAt(0);
//     var listElement = range.commonAncestorContainer;
//
//     while (listElement && !listElement.matches('ul, ol')) {
//         listElement = listElement.parentNode;
//     }
//
//     if (listElement) {
//         var markerStyle = 'color: ' + color + ';';
//         listElement.setAttribute('style', markerStyle);
//     }
// }


function changeListMarkerColor(color) {
    var selection = window.getSelection();
    if (selection && selection.rangeCount > 0) {
        var range = selection.getRangeAt(0);
        var listElement = range.commonAncestorContainer;

        while (listElement && (listElement.nodeName !== 'UL' && listElement.nodeName !== 'OL')) {
            listElement = listElement.parentNode;
        }

        if (listElement && (listElement.nodeName === 'UL' || listElement.nodeName === 'OL')) {
            var markerStyle = 'color: ' + color + ';';
            listElement.setAttribute('style', markerStyle);
        }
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
        span.style.fontSize = vwValue + 'vw';
        span.style.lineHeight = vwValue / 1.2 + 'vw';
    }

    $('#color').spectrum({
        color: '#000',
        showPalette: true,
        showInput: true,
        showInitial: true,
        preferredFormat: "hex",
        showButtons: false,
        change: function(color) {

            color = color.toHexString();
            console.log('Color:', color);

            document.execCommand('styleWithCSS', false, true);
            document.execCommand('foreColor', false, color);
            document.execCommand('styleWithCSS', false, false);
            changeListMarkerColor(color);
        }
    });



    // $('#color').spectrum({
    //     color: '#000',
    //     showPalette: true,
    //     showInput: true,
    //     showInitial: true,
    //     preferredFormat: "hex",
    //     showButtons: false,
    //     change: function (color) {
    //         color = color.toHexString();
    //         document.execCommand('styleWithCSS', false, true);
    //         document.execCommand('foreColor', false, color);
    //         document.execCommand('styleWithCSS', false, false);
    //         changeListMarkerColor(color);
    //     }
    // });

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


$('.left-texteditor-result').on('input', function() {
    textLeftCount = parseInt($(this).text())
    $(`.containers-text.active-element`).css("left", `${textLeftCount}% !important`);
    $('.containers-text.active-element').attr('style', 'font-size: 16px; left: ' + textLeftCount + '% !important; top: ' + textTopCount + '%;');
});

$('.top-texteditor-result').on('input', function() {''
    if (parseInt($('.containers-text.active-element').css('margin-left')) > 20
        && parseInt($('.containers-text.active-element').css('margin-right')) > 20) {
        $('.containers-text.active-element').css('margin-left', 'auto');
        $('.containers-text.active-element').css('margin-right', 'auto');
    }
    textTopCount = parseInt($(this).text());

    var currentStyles = $('.containers-text.active-element').attr('style') || '';
    if(currentStyles) {
        $('.containers-text.active-element').attr('style', currentStyles + ' font-size: 16px; left: ' + textLeftCount + '% !important; top: ' + textTopCount + '%;');
    } else {
        $('.containers-text.active-element').attr('style', 'font-size: 16px; left: ' + textLeftCount + '% !important; top: ' + textTopCount + '%;');
    }

});
