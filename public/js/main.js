$(document).on('click', '.dropdown-menu-block', function () {
    console.log('show')
    $(this).addClass('show');
    $(this).css({'right': '0',
        'left': 'auto',
        'top': '100%',
        'margin-top': '0.125rem'});
    $('#navbarDropdown-setting').addClass('show');
    $('#navbarDropdown-setting').attr('aria-expanded', 'true');
})

$(document).ready(function() {
    var theme = localStorage.getItem('theme');
    if (theme == null || theme == 'true') {
        $('.input-switch-theme').prop("checked", true);
        localStorage.setItem('theme', 'true');
        switchValue = 'Dark Theme';
        document.documentElement.setAttribute('theme', 'DARK');
    } else if (theme == 'false') {
        $('.input-switch-theme').prop("checked", false);
        document.documentElement.setAttribute('theme', 'LIGHT');
        localStorage.setItem('theme', 'false');
    }
});

// input switch
$(document).on('click', '.input-switch-theme' ,function () {
    var switchValue = $(this).val();
    if ($(this).is(":checked")) {
        switchValue = 'Dark Theme';
        document.documentElement.setAttribute('theme', 'DARK');
        localStorage.setItem('theme', true);
    } else {
        document.documentElement.setAttribute('theme', 'LIGHT');
        switchValue = 'White Theme';
        localStorage.setItem('theme', false);
    }

    $('.style-switch-label').text(switchValue);

    console.log(switchValue);
});
