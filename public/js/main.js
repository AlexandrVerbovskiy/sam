$(document).on('click', '.dropdown-menu-block', function () {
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
        $('.style-switch-label').text('Dark Theme');
        document.documentElement.setAttribute('theme', 'DARK');
    } else if (theme == 'false') {
        $('.input-switch-theme').prop("checked", false);
        document.documentElement.setAttribute('theme', 'LIGHT');
        $('.style-switch-label').text('White Theme');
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
});

// Validator password requirements

let flagReq = false;

$(document).on("input", ".reg-form #password", function () {
    var value = $(this).val();
    $("#password-validator li").each(function () {
        var reg = new RegExp($(this).data("val-regex"));
      //  console.log(reg.toString().includes("^.{8,20}$"), reg)
        $(this).removeClass("valid").removeClass("error");
        if(value.length >= 8 && value.length <= 20) {
            flagReq = true;
        } else {
            flagReq = false;
        }
        if (reg.test(value)) {
            $(this).addClass("valid");
        } else {
            $(this).addClass("error");
        }
    });

    if(($('.valid').length >= 4) && flagReq && ($('#terms').is(':checked')) && ($('#privacy-policy').is(':checked'))) {
        $('.reg').removeClass('reg-disabled');
    } else {
        $('.reg').addClass('reg-disabled');
    }

    if(($('.valid').length >= 4)) {
        $('.user-add-form-btn').removeClass('reg-disabled');
    } else {
        $('.user-add-form-btn').addClass('reg-disabled');
    }

    if(($('.valid').length >= 4)) {
        $('.reset-btn').removeClass('reg-disabled');
    } else {
        $('.reset-btn').addClass('reg-disabled');
    }
});

$(document).on('click', '#terms', function() {
    if($('.valid').length >= 4 && flagReq && ($(this).is(':checked')) && ($('#privacy-policy').is(':checked'))) {
        $('.reg').removeClass('reg-disabled');
    } else {
        $('.reg').addClass('reg-disabled');
    }
})

$(document).on('click', '#privacy-policy', function (){
    if($('.valid').length >= 4 && flagReq && $(this).is(':checked') && $('#terms').is(':checked')) {
        $('.reg').removeClass('reg-disabled');
    } else {
        $('.reg').addClass('reg-disabled');
    }
})

// Toggle password
$(".toggle-password").click(function() {
    $(this).toggleClass("fa-eye fa-eye-slash");
    input = $(this).parent().find("input");
    if (input.attr("type") == "password") {
        input.attr("type", "text");
    } else {
        input.attr("type", "password");
    }
});

// close nitif(email blade)

$(document).on('click', '.close-notif-email', function () {
    $(this).parent().parent().toggle('d-none');
})

// accordeon other-pages
var accMultiplyTitles = document.querySelectorAll('.ydc-accordion-title-multiply');
if(accMultiplyTitles) {
    accMultiplyTitles.forEach(function(title) {
        title.addEventListener('click', function(event) {
            event.preventDefault();
            this.classList.toggle('ydc-accordion-active');
            var content = this.nextElementSibling;
            content.style.display = (content.style.display === 'none' || content.style.display === '') ? 'block' : 'none';
            var arrowItem = this.querySelector('.ydc-accordion-arrow-item');
            arrowItem.classList.toggle('open');
        });
    });
}

