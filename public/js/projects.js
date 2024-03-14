$(document).ready(function () {
    // Multiselect
    let arrOption1 = [];
    $(".js-msd").click(function () {
        $(this).closest('div').find('.js-msds').slideToggle();
    });

    updateSelectedOptions();

    $(".select-all-checkbox").change(function () {
        const isChecked = $(this).prop("checked");
        $(".msd_options_checkbox").prop("checked", isChecked);

        if (isChecked) {
            $(".msd_options_option").addClass('msd_options_option-check');
        } else {
            $(".msd_options_option").removeClass('msd_options_option-check');
        }

        updateSelectedOptions();
    });

    $(".js-msdCheck").change(function () {
        if ($(this).prop("checked")) {
            $(this).parent('label').addClass('msd_options_option-check');
        } else {
            $(this).parent('label').removeClass('msd_options_option-check');
        }
        updateSelectedOptions();
    });

    function updateSelectedOptions() {
        arrOption1 = [];
        $(".js-msdCheck:checked").each(function () {
            if ($(this).parent('label').text().trim() !== 'Select All') {
                arrOption1.push($(this).parent('label').text().trim());
            }

        });
        let string = [...new Set(arrOption1)].join(', ') + '<i class="fa-solid fa-angle-down"></i>';
        $('.msd_label').html(string);

        const allCheckboxes = $(".msd_options_checkbox");
        const allChecked = allCheckboxes.length === allCheckboxes.filter(":checked").length;

        $(".select-all-checkbox").prop("checked", allChecked);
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

// // Update project
//     if ($('#updateProject').length > 0) {
//         actionsOfProject('updateProject', 'Project was updated', 'back');
//     }


    // // Add projects
    // if ($('#addProject').length > 0) {
    //     actionsOfProject('addProject', 'Project was create', 'back');
    // }

    // // Delete project
    // $('#deleteModal').click(function () {
    //     actionsOfProject('deleteProject', 'Project was delete', 'reload');
    // });
    //
    // // Delete project
    // $('#deleteUserModal').click(function () {
    //     actionsOfProject('deleteUser', 'User was delete', 'reload');
    // });

    // // Update project
    // if ($('#updateProject').length > 0) {
    //     actionsOfProject('updateProject', 'Project was update', 'back');
    // }
    //
    // // Add user
    // if($('#addApiUser').length > 0) {
    //     actionsOfProject('addApiUser', 'User was create', 'back');
    // }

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
});
