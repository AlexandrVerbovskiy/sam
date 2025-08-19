$(document).ready(function () {
    function getColumnsArray() {
        let columns = [];
        $('.table-datasource td:first-child').each(function() {
            columns.push($(this).text().trim());
        });
        return columns;
    }

    $('#addColumnBtn').on('click', function() {
        const newColumn = $('#newColumn').val().trim();
        const columns = getColumnsArray();
        $('.error-add-column').text('');

        if (columns.includes(newColumn)) {
            $('.error-add-column').text('Column already exists!');
            return;
        }

        if (newColumn.length === 0) {
            $('.error-add-column').text('Field cannot be empty!');
            return;
        }

        const dataSourceId = $('.table-datasource').attr('data-id');
        $.ajax({
            url: '/dataSource/create-column',
            type: 'POST',
            data: {
                datasource_id: dataSourceId,
                column: newColumn,
                // _token: $('meta[name="csrf-token"]').attr('content')
            },
            success: function(response) {
                $('#addColumnModal').modal('hide');
                $('#notif').text('Column added successfully');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    location.reload();
                }, 2000);
            },
            error: function(xhr) {
                showError('Error adding column');
            }
        });
    });

    $(document).on('click', '.update-column-btn', function() {
        const oldColumn = $(this).data('column');
        $('#oldColumn').val(oldColumn);
    });

    $('#updateColumnBtn').on('click', function() {
        const oldColumn = $('#oldColumn').val().trim();
        const newColumn = $('#newColumnUpdate').val().trim();
        const columns = getColumnsArray();
        $('.error-update-column').text('');

        if (columns.includes(newColumn) && newColumn !== oldColumn) {
            $('.error-update-column').text('Column already exists!');
            return;
        }

        if (newColumn.length === 0) {
            $('.error-update-column').text('Field cannot be empty!');
            return;
        }

        const dataSourceId = $('.table-datasource').data('id');
        $.ajax({
            url: '/dataSource/update-column',
            type: 'POST',
            data: {
                datasource_id: dataSourceId,
                old_column: oldColumn,
                new_column: newColumn,
                // _token: $('meta[name="csrf-token"]').attr('content')
            },
            success: function(response) {
                $('#updateColumnModal').modal('hide');
                $('#notif').text('Column updated successfully');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    location.reload();
                }, 2000);
            },
            error: function(xhr) {
                console.log('Error updating column');
            }
        });
    });

    let columnToDelete = null;

    $(document).on('click', '.delete-column-btn', function() {
        columnToDelete = $(this).data('column');
        $('#columnToDeleteName').text(columnToDelete);
        $('#deleteColumnModal').modal('show');
    });

    $('#deleteColumnBtn').on('click', function() {
        if (columnToDelete) {
            const dataSourceId = $('.table-datasource').data('id');
            $.ajax({
                url: '/dataSource/delete-column',
                type: 'DELETE',
                data: {
                    datasource_id: dataSourceId,
                    column: columnToDelete,
                    // _token: $('meta[name="csrf-token"]').attr('content')
                },
                success: function(response) {
                    $('#deleteColumnModal').modal('hide');
                    $('#notif').text('Column deleted successfully');
                    $('#notif').addClass('visible-notif');
                    setTimeout(() => {
                        $('#notif').removeClass('visible-notif');
                        location.reload();
                    }, 2000);
                },
                error: function(xhr) {
                    $('#notif').text('Error deleting column');
                }
            });
        }
    });

    $('#deleteColumnModal').on('hidden.bs.modal', function () {
        columnToDelete = null;
    });

//     Clear
    $('#clearDataSourceBtn').on('click', function() {
        $('#notificationModal').modal('show');
    });

    $('#confirmClearBtn').on('click', function() {
        const dataSourceId = $('.table-datasource').data('id');

        $.ajax({
            url: '/dataSource/clear',
            type: 'POST',
            data: {
                datasource_id: dataSourceId,
                // _token: $('meta[name="csrf-token"]').attr('content')
            },
            success: function(response) {
                $('#notificationModal').modal('hide');
                $('#notif').text('Clearing data successfully');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    location.reload();
                }, 2000);
            },
            error: function(xhr) {
                $('#notificationModal').modal('hide');
                $('#notif').text('Error clearing data source');
                $('#notif').addClass('visible-notif');
            }
        });
    });

    let state = {
        file: null
    };

    function updateState(newState) {
        let file = newState.file;
        $('#fileSizeError').text('');
        if (file && file.size > 100 * 1024 * 1024) {
            $('#upload').val('');
            $('#fileSizeError').text('Error: The file exceeds the maximum allowable size (100 MB).');
            return;
        }
        state.file = file;
        renderFileList();
        $('#submit').css('display', file ? 'flex' : 'none');

        if (file) {
            $('#clearDataWrapper').removeClass('d-none');
        } else {
            $('#clearDataWrapper').addClass('d-none');
            $('#clearDataCheckbox').prop('checked', false);
        }
    }

    $("#upload").change(function(e) {
        let file = e.target.files[0];
        updateState({ file: file });

        renderFileList();
        $('#submit').css('display', 'flex');
        $('.files').css('display', 'block');
    });

    $(".files").on("click", "li > svg", function(e) {
        $('#upload').val('');
        updateState({ file: null });

        renderFileList();
        $('#submit').css('display', 'none');
    });

    $("#uploadForm").submit(function(e) {
        e.preventDefault();
        if (!state.file) {
            $('#fileSizeError').text('No file selected.');
            return;
        }

        $('.loader').css('display', 'inline-block');
        const builderId = $('.table-datasource').attr('data-builder');

        let formData = new FormData();
        formData.append('file', state.file);
        formData.append('builder_id', builderId);
        // Checkbox for clear data
        const clearData = $('#clearDataCheckbox').is(':checked');
        formData.append('clear_data', clearData ? '1' : '0');

        let fileExtension = state.file.name.split('.').pop().toLowerCase();
        let url;
        switch (fileExtension) {
            case 'json':
                url = '/dataSource/export/json';
                break;
            case 'csv':
                url = '/dataSource/export/csv';
                break;
            case 'xls':
            case 'xlsx':
                url = '/dataSource/export/excel';
                break;
            default:
                $('#fileSizeError').text('Unsupported file format.');
                return;
        }

        $.ajax({
            url: url,
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                $('.loader').css('display', 'none')
                $('#notif').text('Upload successful!');
                $('#notif').addClass('visible-notif');
                $('#fileUploadModal').modal('hide');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    location.reload();
                }, 2000);
            },
            error: function(xhr) {
                $('.loader').css('display', 'none')
                $('#notif').text(xhr.responseJSON.message);
                $('#notif').addClass('visible-notif-error');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    $('#notif').removeClass('visible-notif-error');
                }, 2000);
            }
        });
    });

    function renderFileList() {
        let file = state.file;
        if (!file) {
            $(".files ul").html('');
            return;
        }

        let suffix = "bytes";
        let size = file.size;
        if (size >= 1024 && size < 1024000) {
            suffix = "KB";
            size = Math.round(size / 1024 * 100) / 100;
        } else if (size >= 1024000) {
            suffix = "MB";
            size = Math.round(size / 1024000 * 100) / 100;
        }

        let fileHtml = `<li>${file.name} <span class="file-size">${size} ${suffix}</span>
<div class="loader loader-1">
      <div class="loader-outter"></div>
      <div class="loader-inner"></div>
    </div>
<i class="fa-solid fa-trash"></i>
</li>`;
        $(".files ul").html(fileHtml);
    }
});
