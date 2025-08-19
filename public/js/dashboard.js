$(document).on('click', '.next', function () {
    if ($(this).attr('data-attr') == $('.slider').attr('data-attr')) {
        let width = $('.slider img').width();
        $('.slider').scrollLeft($('.slider').scrollLeft() + width + 45);
        var element = $('[data-attr="' + $(this).attr('data-attr') + '"]');
    }
})

$(document).on('click', '.prev', function () {
    if ($(this).attr('data-attr') == $('.slider').attr('data-attr')) {
        let width = $('.slider img').width();
        $('.slider').scrollLeft($('.slider').scrollLeft() - width - 45);
    }
})



