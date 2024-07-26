$(document).ready(function () {
    console.log('builder', builder);
    console.log('tenants', tenants);
    console.log('dataSource', dataSource);
    console.log('dataSets', dataSets);
    console.log('columns', columnArray);

    let selectedColumns = columnArray;
    let isUpdate = false;
    let selectedDataset = {};

    function toggleColumns(selectedColumns) {
        $('.column-select').each(function () {
            let column = $(this).attr('data-column');
            if (selectedColumns.includes(column)) {
                $(this).closest('.form-group').show();
            } else {
                $(this).closest('.form-group').hide();
            }
        });
    }

    initBlock();

    function initBlock() {
        let selectedElement = $('#elementIdSelect').val();
        $('#deleteOptionBtn').addClass('d-none');

        if (selectedElement && selectedElement.includes('myChart')) {
            $('.isTable').removeClass('d-flex').addClass('d-none');
            $('.isChart').removeClass('d-none').addClass('d-block');
            $('.column-select').closest('.form-group').hide();
        } else if (selectedElement && selectedElement.includes('table')) {
            $('.isTable').removeClass('d-none').addClass('d-flex');
            $('.isChart').removeClass('d-block').addClass('d-none');
            toggleColumns(columnArray);
        }

        let tenantVal = $('#tenantSelect').val() === 'none' ? null : $('#tenantSelect').val();

        console.log('Selected Tenant Value:', tenantVal, selectedElement);

        if (selectedElement && dataSets) {
            if(typeof tenantVal === 'undefined') {
                var filteredOptions = dataSets.filter(function (option) {
                    return option.element_id === selectedElement;
                });
            } else {
                var filteredOptions = dataSets.filter(function (option) {
                    return option.element_id === selectedElement &&  option.tenant === tenantVal;
                });
            }


            console.log('Filtered Options:', filteredOptions);
            $('#datasets').parent().show();
            var select = $('#datasets');
            select.empty();
            filteredOptions.forEach(function(option) {
                select.append('<option value="' + option.id + '">' + option.option + '</option>');
            });
            select.prepend('<option value="" selected>Select options</option>');
        } else {
            console.log('Selected element or dataSets not defined.');
        }
    }


    $('#datasets').change(function () {
        var selectedDatasetId = $(this).val();
        updateFormFields(selectedDatasetId);
        $('#datasets option').removeAttr('selected');

        $('#datasets').val(selectedDatasetId);

        if ($(this).val() !== '') {
            $('#deleteOptionBtn').removeClass('d-none');
        } else {
            $('#deleteOptionBtn').addClass('d-none');
        }
    });

    $('#tenantSelect').on('change', function () {
        var selectedTenant = $(this).val();

        $('#elementIdSelect').empty().prop('disabled', false);
        $('#datasets').parent().hide();

        initBlock();

        $('#elementIdSelect').append($('<option>', {
            value: '',
            text: 'Select element'
        }));

        var elements = getElementsByTenant(selectedTenant);
        elements.forEach(function (element) {
            $('#elementIdSelect').append($('<option>', {
                value: element.custom_id,
                text: element.custom_id
            }));
        });
    });

    function getElementsByTenant(tenant) {

        if(tenant === 'none') {
            var filteredElements = builder.elements.filter(function (element) {
                return element.tenant === null;
            });
        } else {
            var filteredElements = builder.elements.filter(function (element) {
                return element.tenant === tenant;
            });
        }


        return filteredElements;
    }
    function updateFormFields(selectedDatasetId) {
        console.log('selectedDatasetId', selectedDatasetId, dataSets)
        selectedDataset = dataSets.find(function(dataset) {
            return dataset.id == selectedDatasetId;
        });

        console.log(selectedDataset)

        if (selectedDataset) {
            isUpdate = true;
            var data = JSON.parse(selectedDataset.data);
            console.log(data)

            $('#variable_name').val(selectedDataset.option);

            if (data.new_columns) {
                selectedColumns = data.new_columns;
                toggleColumns(selectedColumns)
                updateMultiSelect();
            }

            if (data.sort) {
                $('#sort_column').val(data.sort.column);
                $('#sort_direction').val(data.sort.direction);
            }

            if (data.filters) {
                data.filters.forEach(function(filter) {
                    let formCol = filter.column.replace(/\s+/g, '');
                    $('#between-inputs-' + formCol).hide();

                    $('#filter-' + formCol).val(
                        filter.query && filter.query.length !== 0
                            ? (filter.query.includes(null) ? '' : filter.query.join(','))
                            : ''
                    );
                    console.log('filter', filter);
                    if (filter.operator === 'between') {
                        $('#between-inputs-' + formCol).show();
                        $('#from-' + formCol).val(filter.from);
                        $('#to-' + formCol).val(filter.to);
                    }
                    $('input[name="filter-' + formCol + '"][value="' + filter.operator + '"]').prop('checked', true);

                    if (filter.input) {
                        $('input[name="column-type-' + formCol + '"][value="' + filter.input + '"]').prop('checked', true);
                    } else {
                        $('input[name="column-type-' + formCol + '"][value="none"]').prop('checked', true);
                    }
                });

            }

            if (data.group_by && data.group_by.settings_columns) {
                data.group_by.settings_columns.forEach(function(setting) {
                    var operator = setting.operator.charAt(0).toUpperCase() + setting.operator.slice(1);
                    if (operator === 'None') {
                        operator = 'none';
                    }
                    let setCol = setting.column.replace(/\s+/g, '');
                    $('#column-' + setCol + ' option[value="' + operator.trim() + '"]').prop('selected', true);
                    console.log($('#column-' + setCol).val())
                });
            }

            if (data.group_by && data.group_by.group_columns) {
                data.group_by.group_columns.forEach(function(column) {
                    let grCol = column.replace(/\s+/g, '');
                    $('#column-' + grCol + ' option[value="Group"]').prop('selected', true);
                });
            }

            // Chart
            console.log(data.datasets)
            if (data.datasets) {
                $('#datasets-col').val(data.datasets);
            }

            if (data.dataset_query) {
                $('#dataset_query').val(data.dataset_query.values.join(', '));
                $('input[name="dataset_operator"][value="' + data.dataset_query.operator + '"]').prop('checked', true);

                console.log('data.dataset_query.input', data.dataset_query.input);
                if (data.dataset_query.input) {
                    $('input[name="dataset-type"][value="' + data.dataset_query.input + '"]').prop('checked', true);
                } else {
                    $('input[name="dataset-type"][value="none"]').prop('checked', true);
                }
            }

            if (data.labels) {
                $('#labels').val(data.labels);
            }

            if (data.label_operator) {
                console.log('data.label_operator', data.label_operator);
                $('#label_operator').val(data.label_operator).prop('checked', true);;
            }

            if (data['x-axis']) {
                $('#x-axis').val(data['x-axis']);
            }

            if (data["x-axis_query"]) {
                $('#x-axis_query').val(data["x-axis_query"]['values'].join(', '));
                $('input[name="x_axis_operator"][value="' + data["x-axis_query"]['operator'] + '"]').prop('checked', true);
                if (data["x-axis_query"]['input']) {
                    $('input[name="x-axis-type"][value="' + data["x-axis_query"]['input'] + '"]').prop('checked', true);
                } else {
                    $('input[name="x-axis-type"][value="none"]').prop('checked', true);
                }

            }
        } else {
            isUpdate = false;
            selectedColumns = columnArray;
            toggleColumns(selectedColumns)
            updateMultiSelect();
            $('#sort_column').val('');
            $('#sort_direction').val('');
            $('.filter-input').val('');
            $('input[name^="filter-"]').prop('checked', false);
            $('input[name^="column-type-"]').prop('checked', false);
            $('.column-select').val('none');
            $('#datasets-col').val('');
            $('#dataset_query').val('');
            $('input[name="dataset_operator"]').prop('checked', false);
            $('#labels').val('');
            $('#label_operator').val('');
            $('#x-axis').val('');
            $('#x-axis_query').val('');
            $('input[name="x_axis_operator"]').prop('checked', false);
            $('input[name="x_axis_type"]').prop('checked', false);
            $('input[name=" dataset-type"]').prop('checked', false);
            $('#variable_name').val('')
        }
    }

    function addFilterRow(column, operator, query) {
        var $filterContainer = $('#filters');
        var $filterRow = $('<div class="form-group"></div>');

        $filterRow.append('<label>Column: ' + column + '</label><br>');
        $filterRow.append('<label>Operator: ' + operator + '</label><br>');
        $filterRow.append('<label>Query: ' + query.join(', ') + '</label><br>');

        $filterContainer.append($filterRow);
    }

    $('#elementIdSelect').change(function () {
        initBlock();
    });

    function updateMultiSelect() {
        $('.js-msdCheck').each(function() {
            let columnName = $(this).parent('label').text().trim();
            let isChecked = selectedColumns.includes(columnName);

            $(this).prop('checked', isChecked);
            $(this).parent().toggleClass('msd_options_option-check', isChecked);
        });

        updateSelectAllCheckbox();
        updateSelectedColumnsLabel();
        updateSortColumnOptions();
    }

    $(".js-msdCheck").change(function () {
        let columnName = $(this).parent('label').text().trim();
        if ($(this).prop("checked")) {
            selectedColumns.push(columnName);
        } else {
            selectedColumns = selectedColumns.filter(item => item !== columnName);
        }
        updateSelectedColumnsLabel();
        $(this).parent().toggleClass('msd_options_option-check', $(this).prop('checked'));
        updateSelectAllCheckbox();
        updateSortColumnOptions();
    });

    $('#js-selectAll').change(function () {
        let isChecked = $(this).prop('checked');
        $('.js-msdCheck').prop('checked', isChecked);
        updateSelectedColumnsArray();
        $('.msd_options_option').toggleClass('msd_options_option-check', isChecked);
        updateSortColumnOptions();
    });

    function updateSortColumnOptions() {
        let sortColumnSelect = $('#sort_column');
        sortColumnSelect.empty();
        sortColumnSelect.append($('<option>', {
            value: '',
            text: 'Select Column'
        }));

        $('.js-msdCheck').each(function() {
            let columnName = $(this).parent('label').text().trim();
            let isChecked = $(this).prop('checked');

            if (isChecked) {
                sortColumnSelect.append($('<option>', {
                    value: columnName,
                    text: columnName
                }));
            }
        });
    }


    function updateSelectAllCheckbox() {
        let allChecked = true;
        $('.js-msdCheck').each(function () {
            if (!$(this).prop('checked')) {
                allChecked = false;
                return false; // Exit loop early
            }
        });
        $('#js-selectAll').prop('checked', allChecked);
        $('#js-selectAll').parent().toggleClass('msd_options_option-check', allChecked);
    }

    function updateSelectedColumnsArray() {
        selectedColumns = [];
        $('.js-msdCheck:checked').each(function () {
            selectedColumns.push($(this).parent('label').text().trim());
        });
        updateSelectedColumnsLabel();
    }

    $(".filter-input").keyup(function () {
        let filterValue = $(this).val().toLowerCase();
        let optionsContainer = $(this).closest('.msd_options_container');
        optionsContainer.find(".msd_options_option").each(function () {
            let optionText = $(this).text().toLowerCase();
            if (optionText.includes(filterValue)) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });

    function updateSelectedColumnsLabel() {
        let label = $('.msd_label');
        if (selectedColumns.length > 0) {
            label.text(selectedColumns.join(', '));
            $('.column-select').each(function () {
                let column = $(this).attr('data-column');
                if (selectedColumns.includes(column)) {
                    $(this).closest('.form-group').show();
                } else {
                    $(this).closest('.form-group').hide();
                }
            });
        } else {
            label.text('Select columns');
            $('.column-select').closest('.form-group').hide();
        }
    }

    function determineColumnType(value) {
        if (!isNaN(parseFloat(value)) && isFinite(value)) {
            return 'number';
        }

        if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
            return 'date';
        }
        if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(value)) {
            return 'datetime';
        }
        return 'string';
    }

    $('.filter-option').change(function () {
        var optionValue = $(this).val();
        var columnId = $(this).attr('name').replace('filter-', '');

        console.log('123', optionValue, columnId);
        if (optionValue === 'between') {
            $('#between-inputs-' + columnId).show();
        } else {
            $('#between-inputs-' + columnId).hide();
        }
    });


    $('#filterForm').on('submit', function (event) {
        event.preventDefault();

        if ($('#elementIdSelect').val().includes('myChart')) {
            applyChartFilter();
        } else {
            applyTableFilter();
        }
    });

    function applyTableFilter() {
        let tableId = $('#elementIdSelect').val();
        let searchState = {
            filteredRows: [],
            queries: [],
            types: [],
            between: [],
            type_column: [],
            columnsNames: [],
            visibleRows: [],
            sort: {
                "column": $('#sort_column').val(),
                "direction": $('#sort_direction').val(),
            },
            groupBy: {
                group_columns: [],
                settings_columns: []
            }
        };

        $('.column-select').each(function () {
            if ($(this).is(':visible')) {
                let column = $(this).attr('data-column');
                let rule = $(this).val();
                let formCol = column.replace(/\s+/g, '');
                console.log(formCol, column)
                let filterValue = $('#filter-' + formCol).val().trim();
                let filterType = $('input[name="filter-' + formCol + '"]:checked').val();
                let columnType = determineColumnType(filterValue);


                if (filterType === 'between') {
                    let inputValue = $(`input[name='column-type-${formCol}']:checked`).val();
                    if (typeof inputValue == 'undefined' || inputValue === 'none') {
                        inputValue = null;
                    }
                    let fromValue = $('#from-' + formCol).val();
                    let toValue = $('#to-' + formCol).val();
                    searchState.queries.push({
                        operator: filterType,
                        column: column,
                        input: inputValue,
                        type_column: columnType,
                        from: fromValue,
                        to: toValue
                    });
                } else {
                    let inputValue = $(`input[name='column-type-${formCol}']:checked`).val();
                    if (typeof inputValue == 'undefined' || inputValue === 'none') {
                        inputValue = null;
                    }
                    console.log('inputValue', inputValue);
                    searchState.queries.push({
                        operator: filterType,
                        input: inputValue,
                        column: column,
                        query: (filterValue && (filterValue.length === 0)) ? [] : filterValue.length > 0 ? [filterValue] : []
                    });
                }
                let filterTypeValue = '';
                switch (filterType) {
                    case 'exact':
                        filterTypeValue = 'exact';
                        break;
                    case 'contains':
                        filterTypeValue = 'contains';
                        break;
                    case 'start_with':
                        filterTypeValue = 'start_with';
                        break;
                    case 'between':
                        filterTypeValue = 'between';
                        break;
                    default:
                        filterTypeValue = 'contains';
                        break;
                }
                searchState.types.push(filterTypeValue);
                searchState.columnsNames.push(column);

                if (rule === 'Group') {
                    searchState.groupBy.group_columns.push(column);
                } else if (rule.toLowerCase() !== 'none') {
                    searchState.groupBy.settings_columns.push({
                        column: column,
                        operator: rule.toLowerCase()
                    });
                }
            }
        });

        console.log('searchState', searchState);
        $('.errorOptionField').text('');
        $('#error-apply').addClass('d-none').text('');

        let optionName = $('#variable_name').val() ? $('#variable_name').val().trim() : "";
        let filteredDataSets = dataSets.filter(item => item.element_id === tableId);
        let isValid = filteredDataSets.some(item => item.option === optionName);

        if (isValid && !isUpdate) {
            $('.errorOptionField').text('This option name already exists');
            $('#error-apply').removeClass('d-none').text('This option name already exists');
            return;
        }

        let cleanedColumnsNames = searchState.columnsNames.filter(column => column !== null);
        if (optionName.length === 0) {
            $('.errorOptionField').text('This field is required');
            $('#error-apply').removeClass('d-none').text('Option name field is required');
            return;
        }
        let data = {
            sort: searchState.sort,
            filters: searchState.queries,
            group_by: searchState.groupBy,
            new_columns: cleanedColumnsNames
        }

        let dataToSend = isUpdate ? {
            id: selectedDataset.id,
            option: optionName,
            data: data
        }
        : {
            option: optionName,
            tenant: $('#tenantSelect').length > 0 && $('#tenantSelect').val() !== 'none' ? $('#tenantSelect').val() : null,
            element_id: tableId,
            data: data
        };

        let url = isUpdate ? '/dataset/update' : '/dataset/create';

        console.log('dataToSend',dataToSend);

        $.ajax({
            url: url,
            method: 'POST',
            data: JSON.stringify(dataToSend),
            contentType: 'application/json',
            success: function (response) {
                $('#notif').text('Filter applied successfully!');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    location.reload();
                }, 2000);
            },
            error: function (xhr, status, error) {
                $('#notif').text('Error applying filter.');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                }, 2000);
            }
        });
    }

    function applyChartFilter() {
        let datasetQueryValues = $('#dataset_query').val().split(',').map(item => item.trim());
        let inputDatasetValue = $('input[name="dataset-type"]:checked').val();
        if (typeof inputDatasetValue == 'undefined' || inputDatasetValue === 'none') {
            inputDatasetValue = null;
        }
        if (datasetQueryValues.length === 1 && datasetQueryValues[0] === "") {
            datasetQueryValues = [];
        }

        let xAxisQueryValues = $('#x-axis_query').val().split(',').map(item => item.trim());
        let inputXValue = $('input[name="x-axis-type"]:checked').val();
        if (typeof inputXValue == 'undefined' || inputXValue === 'none') {
            inputXValue = null;
        }
        if (xAxisQueryValues.length === 1 && xAxisQueryValues[0] === "") {
            xAxisQueryValues = [];
        }

        let dataToSend = {
            datasets: $('#datasets-col').val().trim(),
            dataset_query: {
                values: datasetQueryValues,
                input: inputDatasetValue,
                operator: $('input[name="dataset_operator"]:checked').val()
            },
            labels: $('#labels').val().trim(),
            label_operator: $('#label_operator').val(),
            'x-axis': $('#x-axis').val(),
            'x-axis_query': {
                values: xAxisQueryValues,
                input: inputXValue,
                operator: $('input[name="x_axis_operator"]:checked').val()
            }
        };

        let tableId = $('#elementIdSelect').val();
        let optionName = $('#variable_name').val() ? $('#variable_name').val().trim() : "";
        $('.errorOptionField').text('');
        $('#error-apply').addClass('d-none').text('');

        let filteredDataSets = dataSets.filter(item => item.element_id === tableId);
        let isValid = filteredDataSets.some(item => item.option === optionName);

        if (isValid && !isUpdate) {
            $('.errorOptionField').text('This option name already exists');
            $('#error-apply').removeClass('d-none').text('This option name already exists');
            return;
        }

        if (optionName.length === 0) {
            $('.errorOptionField').text('This field is required');
            $('#error-apply').removeClass('d-none').text('This field is required');
            return;
        }

        let data = isUpdate ? {
                id: selectedDataset.id,
                option: optionName,
                data: dataToSend
            } : {
            option: optionName,
            tenant: $('#tenantSelect').length > 0 && $('#tenantSelect').val() !== 'none' ? $('#tenantSelect').val() : null,
            element_id: tableId,
            data: dataToSend
        }

        let url = isUpdate ? '/dataset/update' : '/dataset/create';

        $.ajax({
            url: url,
            method: 'POST',
            data: JSON.stringify(data),
            contentType: 'application/json',
            success: function (response) {
                $('#notif').text('Filter applied successfully!');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    location.reload();
                }, 2000);
            },
            error: function (xhr, status, error) {
                $('#notif').text('Error applying filter.');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                }, 2000);
            }
        });
    }

    function updateColumnOptions() {
        var selectedColumns = [];
        $('#isChart select.column-select').each(function () {
            selectedColumns.push($(this).val());
        });

        $('#isChart select.column-select').each(function () {
            var currentSelect = $(this);
            var currentValue = currentSelect.val();
            currentSelect.find('option').each(function () {
                var optionValue = $(this).val();
                if (selectedColumns.includes(optionValue) && optionValue !== currentValue) {
                    $(this).hide();
                } else {
                    $(this).show();
                }
            });
        });
    }

    $('#isChart').on('change', 'select.column-select', function () {
        updateColumnOptions();
    });



    $('#deleteOptionBtn').click(function(event) {
        event.preventDefault();
        $('#deleteOptionModal').modal('show');
    });

    $('#confirmDeleteOptionBtn').click(function() {
        var selectedDatasetId = $('#datasets').val();

        $.ajax({
            url: '/dataset/delete',
            method: 'DELETE',
            data: { id: selectedDatasetId },
            success: function(response) {
                $('#notif').text('Option deleted successfully!');
                $('#notif').addClass('visible-notif');
                $('#deleteOptionModal').modal('hide');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                    location.reload();
                }, 2000);
            },
            error: function(xhr, status, error) {
                $('#notif').text('Error');
                $('#notif').addClass('visible-notif');
                setTimeout(() => {
                    $('#notif').removeClass('visible-notif');
                }, 2000);
                $('#deleteOptionModal').modal('hide');
            }
        });
    });
});


//
// let obj = {
//         // lines
//         datasets: col_name1,
//         dataset_query: {
//             values: ['Company1', 'Company2', 'Company3'],
//             operator: "where_in" / "where_not_in"
//         }
//
//         // y
//         labels: col_name2,
//         label_operator: 'none'/ 'Min'/'Max'/ 'Sum'/ 'Average'/ 'Count'
//
//         // x
//         x-axis:col_name3,
//         x-axis_query: {
//         values: ['uk', 'en', 'lg'],
//         operator: "where_in" / "where_not_in"
//         }
//     }
// }


