$(document).on('click', '.next', function () {
    console.log('click1')
    if ($(this).attr('data-attr') == $('.slider').attr('data-attr')) {
        let width = $('.slider img').width();
        $('.slider').scrollLeft($('.slider').scrollLeft() + width + 45);
        var element = $('[data-attr="' + $(this).attr('data-attr') + '"]');
        console.log(width, $('.slider').scrollWidth, element.scrollLeft())
    }
})

$(document).on('click', '.prev', function () {
    console.log('click2')
    if ($(this).attr('data-attr') == $('.slider').attr('data-attr')) {
        let width = $('.slider img').width();
        $('.slider').scrollLeft($('.slider').scrollLeft() - width - 45);
        console.log(width, $('.slider').scrollLeft())
    }
})



