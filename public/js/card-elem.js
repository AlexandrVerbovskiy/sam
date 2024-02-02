var cards = [];
var flexDirectionCard = 'row';
$(document).on('click', '#save-card-info', function() {
    let header = $('.content-card-block .header-card').val();
    let text = $('.content-card-block .text-card').val();
    let link = $('.content-card-block .link-card').val();
    let id = $('.containers-card.active-element').attr('id');
    let parentID = $('.containers-card.active-element').parent().attr('id');

    $('.containers-card.active-element .card-title').text(header);
    $('.containers-card.active-element .card-text').text(text);
    $('.containers-card.active-element .card-btn').attr('href', link);

    let isId = cards.some(item => item.id === id);

    if(isId && cards.length > 0) {
        cards.map(item => {
            if(item.id == id) {
                item.header = header;
                item.text = text;
                item.link = link;
            }
        })
    } else {
        let item = {
            "parentID": parentID,
            'id': id,
            'header': header,
            'text': text,
            'link': link
        }
        cards.push(item);
    }
    
    $(this).text('Saved');
})

$(document).on('click', '.containers-card.active-element .card-btn', function(e) {

    console.log($(this).attr('href'))
    if($(this).attr('href') == "") {
        e.preventDefault();
        e.stopPropagation();
    } else {
        $(this).attr('target', '_blank');
    }
    e.stopPropagation();
})

$(document).on('change', '#settings-card #card-flex-direction', function () {
    flexDirectionCard = $(this).find(':selected').val();
    $('.containers-card-wrapper.active-element').css('flex-direction', `${flexDirectionCard}`);
});

// $(document).on('change', '#settings-card .width-card', function() {
//     let width = $(this).val();
//     $('.containers-card-wrapper.active-element .containers-card').each(function() {
//         $(this).css('width', width);
//     });
// })
//
// $(document).on('change', '#settings-card .height-card', function() {
//     let height = $(this).val();
//     $('.containers-card-wrapper.active-element .containers-card').each(function() {
//         $(this).css('height', height);
//     });
// })

$(document).on('change', '#settings-card .width-card', function() {
    let width = $(this).val();
    $('.containers-card-wrapper.active-element .containers-card').each(function() {
        let currentStyle = $(this).attr('style') || ''; // Получаем текущие стили или пустую строку, если их нет
        $(this).attr('style', `${currentStyle} width: ${width};`);
    });
});

$(document).on('change', '#settings-card .height-card', function() {
    let height = $(this).val();
    $('.containers-card-wrapper.active-element .containers-card').each(function() {
        let currentStyle = $(this).attr('style') || '';
        $(this).attr('style', `${currentStyle} height: ${height};`);
    });
});

$(document).on('change', '#settings-card .gap-card', function() {
    let gap = $(this).val();
    $('.containers-card-wrapper.active-element').css('row-gap', gap);
    $('.containers-card-wrapper.active-element').css('column-gap', gap);
})
