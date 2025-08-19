$(document).ready(function () {
    // Multiselect
    $(".js-msd").click(function () {
        $(this).closest('.msd').find('.js-msds').slideToggle();
    });

    $(".select-all-checkbox").change(function () {
        const container = $(this).closest('.msd');
        const isChecked = $(this).prop("checked");
        const checkboxes = container.find(".msd_options_checkbox.js-msdCheck");

        checkboxes.prop("checked", isChecked);
        checkboxes.each(function () {
            toggleCheckedClass(this);
        });

        updateSelectedOptionsFor(container);
    });

    $(".js-msdCheck").change(function () {
        toggleCheckedClass(this);

        const container = $(this).closest('.msd');
        const checkboxes = container.find(".msd_options_checkbox.js-msdCheck");
        const allChecked = checkboxes.length === checkboxes.filter(":checked").length;

        container.find(".select-all-checkbox").prop("checked", allChecked);

        updateSelectedOptionsFor(container);
    });

    $(".msd").each(function () {
        updateSelectedOptionsFor($(this));
    });

    function toggleCheckedClass(el) {
        if ($(el).prop("checked")) {
            $(el).parent('label').addClass('msd_options_option-check');
        } else {
            $(el).parent('label').removeClass('msd_options_option-check');
        }
    }
    function updateSelectedOptionsFor(container) {
        const selectedLabels = [];

        container.find(".msd_options_checkbox.js-msdCheck:checked").each(function () {
            const labelText = $(this).parent('label').clone().children().remove().end().text().trim();
            if (labelText !== 'Select All') {
                selectedLabels.push(labelText);
            }
        });

        const text = selectedLabels.length
            ? [...new Set(selectedLabels)].join(', ') + ' <i class="fa-solid fa-angle-down"></i>'
            : 'Select values';

        container.find('.msd_label').html(text);
    }

    $(".filter-input").keyup(function () {
        var filterValue = $(this).val().toLowerCase();
        var optionsContainer = $(this).closest('.msd_options_container');
        optionsContainer.find(".msd_options_option").each(function () {
            var optionText = $(this).text().toLowerCase();
            if (optionText.indexOf(filterValue) > -1) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });

    function actionsOfProject(idName, message, actions) {
        document.getElementById(idName).addEventListener('submit', function (event) {
            event.preventDefault();
            event.stopPropagation();

            fetch(this.action, {
                method: this.method,
                body: new FormData(this)
            })
                .then(response => {
                    if (response.ok) {
                        $('#notif').text(message);
                        $('#notif').addClass('visible-notif');
                        $('.box-builder').removeClass('loader-hidden');
                        setTimeout(() => {
                            $('#notif').removeClass('visible-notif');
                            if (actions === 'back') {
                                history.back();
                            } else {
                                window.location.href = window.location.href;
                            }
                        }, 2000);
                    } else {
                        return response.json();
                    }
                })
                .then(data => {
                    if (data && data.errors && data.errors.message) {
                        throw new Error(data.errors.message);
                    } else {
                        throw new Error('Something went wrong');
                    }
                })
                .catch(error => {
                    $('#notif').text(error.message);
                    $('#notif').addClass('visible-notif');
                    setTimeout(() => {
                        $('#notif').removeClass('visible-notif');
                    }, 2000);
                });
        });
    }


    document.getElementById('searchForm')?.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            this.submit();
        }
    })


// Sort - Search table Projects
    let projectTableHeaders = document.querySelectorAll('.projectName, .projectId,' +
        '.projectCreated, .projectAvCreated, .projectEmail, .projectCompany, .dashboardCreated,.dashboardUpdated, .dashboardId, .dashboardName');
console.log(projectTableHeaders);
    if (projectTableHeaders && projectTableHeaders.length > 0) {
        let currentDirection;
        projectTableHeaders.forEach(header => {
            setTimeout(() => {
                let name = header.getAttribute('data-name');
                var url = new URL(window.location.href);
                var sortFields = url.searchParams.get("sortBy");
                currentDirection = url.searchParams.get('direction');
                if (name === sortFields) {
                    let icon = header.querySelector('.svg-inline--fa path');
                    if (currentDirection === 'desc') {
                        icon.setAttribute('d', 'M182.6 470.6c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128z');
                    } else {
                        icon.setAttribute('d', 'M182.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-128 128c-9.2 9.2-11.9 22.9-6.9 34.9s16.6 19.8 29.6 19.8H288c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-128-128z');
                    }
                }
            }, 10);
            header.addEventListener('click', function () {
                let sortBy = this.getAttribute('data-name');
                let direction = currentDirection === 'asc' ? 'desc' : 'asc';
                let searchQuery = document.querySelector('[name="search"]').value;
                window.location.href = `?sortBy=${sortBy}&direction=${direction}&search=${searchQuery}`;
            })
        })
    }


    $(document).on('click', '.add-project-dashboard', function() {
        let projectId = $(this).attr('data-project');
        localStorage.setItem('projectId', projectId);
    })
});
