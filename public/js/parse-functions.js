function getShowHideColumns(columnsNames, popupRules, tableId, fullTable, tableElem, pagTableId, perPage, blockT) {
    let columnsSelect = popupRules.querySelector('.msd_label[data-label="columns names"]');
    let select = columnsSelect.closest('.msd');
    select.querySelector('.msd_options').addEventListener('change', function () {
        let newColumns = columnsSelect.getAttribute('data-value') ? columnsSelect.getAttribute('data-value').split(',') : columnsNames;
        let originalColumns = Object.keys(fullTable[0]);
        newColumns = sortColumnsByOriginalOrder(newColumns, originalColumns);
        console.log(newColumns);
        searchState[tableId].newColumns = newColumns;
        let newTable = []
        if (searchState[tableId].newColumns) {
            newTable = fullTable.map(row => {
                let newRow = {};
                searchState[tableId].newColumns.forEach(column => {
                    if (column in row) {
                        newRow[column] = row[column];
                    }
                });
                return newRow;
            });
        } else {
            newTable = searchState[tableId].filteredRows ? searchState[tableId].filteredRows : fullTable;
        }
        parseGroupSelects(tableId, popupRules);
        updateTable(newColumns, tableId, newTable, tableElem, pagTableId, perPage, blockT);
    });
}
function sortColumnsByOriginalOrder(newColumns, originalColumns) {
    let sortedColumns = [];
    originalColumns.forEach(column => {
        if (newColumns.includes(column)) {
            sortedColumns.push(column);
        }
    });
    return sortedColumns;
}
function updateTable(newColumns, tableId, fullTable, tableElem, pagTableId, perPage, blockT) {
    searchState[tableId].filteredRows = updateFilteredRows(newColumns, fullTable);

    let tablePaginationBlock = document.getElementById(`${pagTableId}`);
    let paginationList = tablePaginationBlock.querySelector(".ydc-pagination");

    let inputs = tableElem.closest('.build-table-wrapper').querySelectorAll('.search-input, .searchFrom, .searchTo');
    inputs.forEach(input => {
        input.value = "";
    })

    let originalColumns = Object.keys(fullTable[0]);
    clearObj(newColumns, tableId);
    let tbody = tableElem.querySelector("tbody");
    tbody.innerHTML = '';
    searchState[tableId].filteredRows.forEach(row => {
        let dataRow = document.createElement("tr");
        originalColumns.forEach(column => {
            if (newColumns.includes(column)) {
                let td = document.createElement("th");
                td.textContent = row[column];
                dataRow.appendChild(td);
            }
        });
        tbody.appendChild(dataRow);
    });


    let tableHeader = tableElem.querySelector("thead");
    let allColumns = tableHeader.querySelectorAll("th");

    let columnIndexMap = {};
    allColumns.forEach((column, index) => {
        columnIndexMap[column.getAttribute('data-name')] = index;
    });

    let i = 0;

    allColumns.forEach((column, index) => {
        console.log(column, column.getAttribute('data-name'))
        if (!newColumns.includes(column.getAttribute('data-name'))) {
            column.style.display = "none";
            column.removeAttribute('data-column-index');
        } else {
            column.setAttribute('data-column-index', i);
            column.style.display = "";
            i++;
        }
    });

    updateTableDisplay(searchState[tableId].filteredRows, 1, perPage, pagTableId, 0)
    showRowCount(perPage, 1, searchState[tableId].filteredRows.length, pagTableId);

    updatePagination(searchState[tableId].filteredRows, paginationList, searchState[tableId].filteredRows.length,
        perPage, 1, pagTableId, 0);
}
function updateFilteredRows(newColumns, fullTable) {
    return fullTable.map(row => {
        let newRow = {};
        newColumns.forEach(column => {
            newRow[column] = row[column];
        });
        return newRow;
    });
}
function clearObj(newColumns, tableId) {
    searchState[tableId].queries = [];
    searchState[tableId].types = [];
    searchState[tableId].between = [];
    searchState[tableId].type_column = [];

    for (let i = 1; i <= newColumns.length; i++) {
        searchState[tableId].queries.push('');
        searchState[tableId].types.push('contains');
        searchState[tableId].between.push({ 'from': '', 'to': '' });
        searchState[tableId].type_column.push('');
    }
}
function parseGroupSelects(id, popupRules) {
    let wrapper = popupRules.querySelector('.block-group-rule');
    if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.classList.add('block-group-rule');
        popupRules.appendChild(wrapper);
    }

    let rules = ['none', 'Group', 'Min', 'Max', 'Sum', 'Average', 'Count'];
    let existingSelects = wrapper.querySelectorAll('.msd_name');
    let existingNames = Array.from(existingSelects).map(select => select.textContent);

    let columns = searchState[id].newColumns ? searchState[id].newColumns : searchState[id].columnsNames;

    searchState[id].groupBy.settings_columns = searchState[id].groupBy.settings_columns.filter(setting =>
        columns.includes(setting.column);
    );

    searchState[id].groupBy.group_columns = searchState[id].groupBy.group_columns.filter(item => columns.includes(item));

    columns.forEach(column => {
        const existsInSettings = searchState[id].groupBy.settings_columns.some(setting => setting.column === column);
        const existsInGroup = searchState[id].groupBy.group_columns.includes(column);
        if (!existsInSettings && !existsInGroup) {
            searchState[id].groupBy.settings_columns.push({ column, operator: 'none' });
            let select = createSingleSelect(rules, id, column);
            wrapper.appendChild(select);
        } else if (existsInGroup) {
            const settingIndex = searchState[id].groupBy.settings_columns.findIndex(setting => setting.column === column);
            if (settingIndex !== -1) {
                searchState[id].groupBy.settings_columns.splice(settingIndex, 1);
            }
        }
    });

    existingSelects.forEach(select => {
        let groupName = select.textContent;
        let groupColumns = [];
        let optionsContainer = select.nextElementSibling.querySelector('.msd_options');

        if (optionsContainer) {
            let selectedOptions = optionsContainer.querySelectorAll('input[type="checkbox"]:checked');

            selectedOptions.forEach(option => {
                groupColumns.push(option.value);
            });

            if (groupColumns.length > 0) {
                searchState[id].groupBy.group_columns.push(...groupColumns);
            }
        }

        if (!searchState[id].columnsNames.includes(groupName)) {
            searchState[id].groupBy.group_columns = searchState[id].groupBy.group_columns.filter(column => column !== groupName);
        }
    });

    existingSelects.forEach(select => {
        let columnName = select.textContent;
        let selectExistsInNewColumns = searchState[id].newColumns && searchState[id].newColumns.includes(columnName);
        let selectExistsInSettingsColumns = searchState[id].groupBy.settings_columns.some(setting => setting.column === columnName);
        let selectExistsInGroupColumns = searchState[id].groupBy.group_columns.includes(columnName);

        if (!selectExistsInNewColumns) {
            wrapper.removeChild(select.parentElement);
        } else {
            if (selectExistsInSettingsColumns) {
                let setting = searchState[id].groupBy.settings_columns.find(setting => setting.column === columnName);
                select.value = setting.operator;
            } else if (selectExistsInGroupColumns) {
                select.value = 'Group';
            } else {
                select.value = 'none';
            }
        }
    });
}
function getGroupTable(id, pagTableId, perPage) {
    let groupTable = {};

    searchState[id].groupBy.settings_columns.forEach(setting => {
        const operator = setting.operator;
        const column = setting.column;

        if (operator !== 'Group') {
            const operationResult = applyOperation(searchState[id].filteredRows, column, operator);
            groupTable[`${column}`] = operationResult;
        }
    });

    searchState[id].groupBy.group_columns.forEach(column => {
        const columnIndex = searchState[id].columnsNames.indexOf(column);
        let columnValue = searchState[id].queries[columnIndex];
        if (columnValue !== undefined && columnValue !== null && columnValue !== "") {
            groupTable[`${column}`] = columnValue;
        } else {
            groupTable[`${column}`] = columnValue;
        }
    });


    searchState[id].groupTable = [];

    searchState[id].groupTable.push(groupTable);

    setupPagination(id, searchState[id].groupTable.length, pagTableId, perPage, 0, searchState[id].groupTable);
    showRowCount(perPage, 1, searchState[id].groupTable.length, pagTableId);
    createTableGroupDisplay(searchState[id].groupTable, 1, perPage, pagTableId, 0);
}
function applyOperation(rows, column, operator) {
    let result = null;

    switch (operator) {
        case 'Sum':
            result = rows.reduce((acc, row) => {
                const value = parseFloat(row[column].replace(/[^\d.]/g, ''));
                return acc + (isNaN(value) ? 0 : value);
            }, 0).toFixed(2);
            break;
        case 'Min':
            result = Math.min(...rows.map(row => {
                const value = parseFloat(row[column].replace(/[^\d.]/g, ''));
                return isNaN(value) ? 0 : value;
            }));
            break;
        case 'Max':
            result = Math.max(...rows.map(row => {
                const value = parseFloat(row[column].replace(/[^\d.]/g, ''));
                return isNaN(value) ? 0 : value;
            }));
            break;
        case 'Average':
            const sum = rows.reduce((acc, row) => {
                const value = parseFloat(row[column].replace(/[^\d.]/g, ''));
                return acc + (isNaN(value) ? 0 : value);
            }, 0);
            result = (sum / rows.length).toFixed(2);
            break;
        case 'Count':
            result = rows.reduce((count, row) => {
                return count + (row[column] != null ? 1 : 0);
            }, 0);
            break;
        case 'none':
            result = "";
            break;
    }

    return result;
}
function createTableGroupDisplay(rows, currentPage, maxRows, pagTableId, columnIndex) {
    let pagination = document.getElementById(`${pagTableId}`);

    var activeTableId = pagination.previousElementSibling;
    let id = activeTableId.querySelector("table").getAttribute("id");

    let tableData = fullTableJson.filter(item => item.id === id);

    let data = []
    data = rows;

    let columnKeys = data.length > 0 ? Object.keys(data[0]) : '';

    let thead = activeTableId.querySelector("table thead");
    let headerRow = document.createElement("tr");
    columnKeys.forEach(columnName => {
        let operator = "";
        searchState[id].groupBy.settings_columns.forEach(item => {
            item.column === columnName ? operator = item.operator : "none";
        })
        let th = document.createElement("th");
        th.textContent = `${columnName} (${operator})`;
        th.setAttribute('data-name', columnName);
        headerRow.appendChild(th);
    });
    thead.innerHTML = '';
    thead.appendChild(headerRow);

    let tbody = activeTableId.querySelector("table tbody");
    tbody.innerHTML = '';

    data.forEach((rowData) => {
        let dataRow = document.createElement("tr");
        columnKeys.forEach((columnName) => {
            let th = document.createElement("th");
            th.textContent = rowData[columnName];
            dataRow.appendChild(th);
        });
        tbody.appendChild(dataRow);
    });

    tbody.classList.add('max-height');
}
function renderTableHead(tableElem, columnKeys, backgroundTableEven, colorEven, backgroundTableOdd, colorOdd,
                         tableId, pagTableId, paginationList, perPage) {
    let oldThead = tableElem.querySelector('thead');
    if (oldThead) {
        oldThead.remove();
    }

    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");

    columnKeys.forEach((key, j) => {
        columnIndex = j;

        let th = document.createElement("th");
        if (j % 2 === 0) {
            th.style.backgroundColor = backgroundTableEven;
            th.style.color = colorEven;
        } else {
            th.style.backgroundColor = backgroundTableOdd;
            th.style.color = colorOdd;
        }
        th.setAttribute('data-column-index', j);
        th.setAttribute('data-name', columnKeys[j] === "0" ? "name" : columnKeys[j])
        th.textContent = columnKeys[j] === "0" ? "name" : columnKeys[j];
        let svgHTML =
            '<svg class="svg-inline--fa fa-sort" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sort" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg=""><path fill="currentColor" d="M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z"></path></svg>';

        let searchInput = document.createElement("input");
        let b = document.createElement('div');
        b.classList.add('search-block-th');
        b.appendChild(searchInput);
        searchInput.type = "text";
        searchInput.placeholder = "Search...";
        searchInput.classList.add("search-input");
        let showBlock = document.createElement('div');
        showBlock.classList.add('show-btn-filter');
        showBlock.innerHTML = hideFilter;
        b.append(showBlock);

        let filterBlock = document.createElement("div");
        filterBlock.classList.add('filter-table-wrapper');
        filterBlock.innerHTML = `
            <div class="container-filter-block">
            <div class="block-radios">
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" value="exact" id="searchExact-${tableId}-${j}">
                    <label for="searchExact-${tableId}-${j}" class="radio-filter-table-label">Exact</label>
                </div>
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" checked value="contains" id="searchContains-${tableId}-${j}">
                    <label for="searchContains-${tableId}-${j}" class="radio-filter-table-label">Contains</label>
                </div>
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" value="start_with" id="searchStartsWith-${tableId}-${j}">
                    <label for="searchStartsWith-${tableId}-${j}" class="radio-filter-table-label">Start with</label>
                </div>
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" value="between" class="searchBetween" id="searchBetween-${tableId}-${j}">
                    <label for="searchBetween-${tableId}-${j}" class="radio-filter-table-label">Between</label>
                </div>
                </div>
            </div>
                <div class="extra-block-between">
                    <label>From: <input type="text" class="searchFrom" id="searchFrom-${tableId}-${j}"></label>
                    <label>To: <input type="text" class="searchTo" id="searchTo-${tableId}-${j}"></label>
                </div>`;

        th.insertAdjacentHTML("beforeend", svgHTML);
        b.appendChild(filterBlock);
        th.append(b);

        headerRow.appendChild(th);

        searchInput.addEventListener("input", function () {
            let query = this.value;
            let columnIndex = this.closest('th').getAttribute('data-column-index');
            let tableId = tableElem.getAttribute('id');

            searchState[tableId].queries[[columnIndex]] = query;
            searchType = searchState[tableId].types[columnIndex];

            filterTableByColumn(tableId, columnIndex, query, paginationList, perPage, pagTableId, searchState[tableId].types[columnIndex]);
        });

        setTimeout(() => {
            document.querySelectorAll(`input[name="searchType-${tableId}-${j}"]`).forEach((radio) => {
                radio.addEventListener('change', handleSearchTypeChange.bind(null, tableElem, tableId, pagTableId, columnIndex, perPage));
            });
        }, 200);
    });

    thead.appendChild(headerRow);
    tableElem.prepend(thead);
}

