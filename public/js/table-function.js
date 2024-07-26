var tableColumnCount = 5;
var tableRowCount = 3;
var tableRows;

var colorTextTable;
var colorTextTableRow;

var backColorHeaderEven;
var backColorHeaderOdd;
var backColorRowOdd;
var backColorRowEven;

var borderTableRadiusCount = 1;
// var perPage;
var tableActive;


$(document).on('click', '.build-table-wrapper', function () {
    removeActiveClassElement($(this));
    let infoId = $(this).find('.build-table').attr('id');
    $('.info-id-text').text(`ID: ${infoId}`);
    let perPage = $(this).attr('data-perpage');

    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-table').show();

    tableRowCount = $(this).find('.build-table tbody tr').length;
    tableColumnCount = $(this).find('.build-table thead th').length;
    $('.column-table-result').text(tableColumnCount);
    $('.row-table-result').text(tableRowCount);
    $('#per-page-table').val(perPage);

    backColorHeaderEven = $(this).find('.build-table thead th:nth-child(even)').css('background-color');
    backColorHeaderOdd = $(this).find('.build-table thead th:nth-child(odd)').css('background-color');
    $('.header-color-even #shape-color-back').val(rgbToHex(backColorHeaderEven));
    $('.header-color-odd #shape-color-back').val(rgbToHex(backColorHeaderOdd));

    backColorRowEven = $(this).find('.build-table tr:nth-child(even)').css('background-color');
    backColorRowOdd = $(this).find('.build-table tr:nth-child(odd)').css('background-color');
    $('.row-color-even #shape-color-back').val(rgbToHex(backColorRowEven));
    $('.row-color-odd #shape-color-back').val(rgbToHex(backColorRowOdd));

    colorTextTable = $(this).find('.build-table thead th').css('color');
    colorTextTableRow = $(this).find('.build-table tbody th').css('color');
    $('.color-table-header #shape-color-btn').val(rgbToHex(colorTextTable));
    $('.color-table-row #shape-color-btn').val(rgbToHex(colorTextTableRow));

    borderTableRadiusCount = parseInt($(this).css('border-radius'));
    $(`.border-radius-table .border-radius-btn-result`).text(`${borderTableRadiusCount}px`);

    var colorSelect = $(this).closest('.build-table-container').find('.select-container').css('color');
    $('#shape-color-select-text-table').val(rgbToHex(colorSelect));

    var horPosition = $(this).closest('.build-table-container').find('.select-container').attr('data-hor-pos');
    console.log(horPosition)
    $('#hor-select-pos-table').val(horPosition)

    var verPosition = $(this).closest('.build-table-container').find('.select-container').attr('data-ver-pos');
    console.log(verPosition)
    $('#vertical-select-pos-table').val(verPosition)

})

function addColumnsToTable() {
    var table = $(".build-table-wrapper.active-element .build-table");

    var headerRow = table.find("thead tr");
    headerRow.append(`<th contenteditable='true'><span contenteditable='true' style='color: #fff'>Header ${tableColumnCount}</span><i class='fa fa-sort'></i></th>`);

    var bodyRows = table.find("tbody tr");
    bodyRows.each(function () {
        $(this).append("<th contenteditable='true'></th>");
    });
}

function removeLastColumnFromTable() {
    var table = $(".build-table-wrapper.active-element .build-table");

    var headerRow = table.find("thead tr");
    headerRow.find("th:last-child").remove();

    var bodyRows = table.find("tbody tr");
    bodyRows.each(function () {
        $(this).find("th:last-child").remove();
    });
}

$(document).on('click', '#settings-table .column-table-up', function () {
    tableColumnCount++;
    $('.column-table-result').text(tableColumnCount);

    addColumnsToTable();
});

$(document).on('click', '#settings-table .column-table-down', function () {
    if (tableColumnCount <= 2) {
        tableColumnCount = 2;
    } else {
        tableColumnCount--;
        removeLastColumnFromTable();
    }
    $('.column-table-result').text(tableColumnCount);
});

function addRowsToTable() {
    var table = $(".build-table-wrapper.active-element .build-table");
    let hTable = parseInt($(".build-table-wrapper.active-element table").css('height'));
    let hTableParent = parseInt($(".build-table-wrapper.active-element").parent().css('height'));

    if (hTable > hTableParent) {
        $(".build-table-wrapper.active-element").parent().css('height', `${hTable + 10}px`)
    }

    var newRow = $("<tr></tr>");
    for (var i = 0; i < tableColumnCount; i++) {
        newRow.append("<th contenteditable='true'></th>");
    }

    table.find("tbody").append(newRow);
    rowsAdded = true;
}


function removeLastRowFromTable() {
    var table = $(".build-table-wrapper.active-element .build-table");

    table.find("tbody tr:last-child").remove();
}

$(document).on('click', '#settings-table .row-table-up', function () {
    if (tableRowCount < tableRowCount + 1) {
        tableRowCount++;
        const tableActive = $(".build-table-wrapper.active-element");
        const tableId = tableActive.find('table').attr('id');
        const pagTableId = `p-${tableId}`;
        const tableRows = tableActive.find('tbody tr').toArray();
        let columnIndex = 0;
        $('.row-table-result').text(tableRowCount);
        addRowsToTable();
        setupPagination(tableId, tableRows.length, pagTableId, columnIndex, tableRows);
    }
});

$(document).on('click', '#settings-table .row-table-down', function () {
    if (tableRowCount <= 2) {
        tableRowCount = 2;
        $('.row-table-result').text(tableRowCount);
    } else {
        tableRowCount--;
        const tableActive = $(".build-table-wrapper.active-element");
        const tableId = tableActive.find('table').attr('id');
        const pagTableId = `p-${tableId}`;
        const tableRows = tableActive.find('tbody tr').toArray();
        let columnIndex = 0;
        removeLastRowFromTable();
        $('.row-table-result').text(tableRowCount);
        setupPagination(tableId, tableRows.length, pagTableId, columnIndex, tableRows);
    }

});

$("#fileTableUpload").on("change", function () {
    var file = $(this)[0].files[0];
    var fileExtension = file.name.split('.').pop().toLowerCase();
    var headerRow = null;
    var tableId = $('.build-table-wrapper.active-element table').attr('id');
    // tableActive.attr('data-perPage', $('#per-page-table').val())
    var pagTableId = `p-${tableId}`;
    var tbody;
    var thead;
    var table = $("<table class='build-table'/>");

    if (fileExtension == 'csv' || fileExtension === 'txt' || fileExtension === 'xlsx') {
        if (typeof FileReader !== "undefined") {
            var reader = new FileReader();
            reader.onload = function (e) {
                var data = e.target.result.trim();
                tbody = $("<tbody />");
                thead = $("<thead />");
                table.attr("id", tableId);

                // CSV or TXT
                if (fileExtension === 'csv' || fileExtension === 'txt') {
                    var rows = data.split("\n");


                    // Check if the length of rows is less than 2
                    if (rows.length < 2) {
                        let r = [];
                        let h = determineSeparator(rows[0]);
                        let rowFirst = rows[0].split(h)
                        // Add empty rows to make the length 2
                        for (var i = 0; i < rowFirst.length; i++) {
                            r.push(" ")

                        }
                        r = r.join();
                        rows.push(r)
                    }

                    for (var i = 0; i < rows.length; i++) {
                        var row = $("<tr />");
                        const separator = determineSeparator(rows[i]);
                        var cells = rows[i].split(separator);

                        for (var j = 0; j < cells.length; j++) {
                            var cell = $("<th contenteditable='true'/>&nbsp;");
                            cell.html(cells[j].replace(',', '.', ';'));
                            row.append(cell);
                        }

                        if (i === 0) {
                            headerRow = row;
                            headerRow.find('th').each(function (index) {
                                $(this).attr('contenteditable', true)
                                $(this).text('').click(sortTable)
                                    .append($('<span >&nbsp;</span>&nbsp; <i class="fa fa-sort">').text(cells[index].trim()));
                            });

                            thead.append(headerRow);

                            // row.find('th').text('').click(sortTable)
                            //     .append($('<span contenteditable="true">&nbsp;</span>&nbsp; <i class="fa fa-sort">'));
                            // headerRow = row;
                            // thead.append(headerRow);
                        } else {
                            tbody.append(row);
                        }
                    }


                }
                // XLSX
                else if (fileExtension === 'xlsx') {
                    var fileReader = new FileReader();
                    fileReader.onload = function (event) {
                        var data = new Uint8Array(event.target.result);
                        var workbook = XLSX.read(data, {type: 'array'});
                        var sheetName = workbook.SheetNames[0];
                        var worksheet = workbook.Sheets[sheetName];
                        var range = XLSX.utils.decode_range(worksheet['!ref']);

                        if (range.e.r === 0) {
                            range.e.r += 1;
                        }

                        if (worksheet['A1'] && typeof worksheet['B1'] === 'undefined' && worksheet['B2']) {
                            for (var R = range.s.r + 1; R <= range.e.r; ++R) {
                                var row = $("<tr />");
                                for (var C = range.s.c; C <= range.e.c; ++C) {
                                    var cellAddress = {c: C, r: R};
                                    var cellRef = XLSX.utils.encode_cell(cellAddress);
                                    var cell = worksheet[cellRef];

                                    var cellValue = (cell ? cell.w : null);
                                    var cellElement = $("<th contenteditable='true'/>&nbsp;").html(cellValue);
                                    row.append(cellElement);
                                }

                                if (R === range.s.r + 1) {
                                    headerRow = row;

                                    headerRow.find('th').each(function (index) {
                                        var cellValue = $(this).text().trim();
                                        $(this).attr('contenteditable', true);
                                        $(this).text('').click(sortTable)
                                            .append($('<span>&nbsp;</span>&nbsp; <i class="fa fa-sort">').text(cellValue));
                                    });

                                    thead.append(headerRow);
                                } else {
                                    tbody.append(row);
                                }
                            }
                        } else {
                            for (var R = range.s.r; R <= range.e.r; ++R) {
                                var row = $("<tr />");
                                for (var C = range.s.c; C <= range.e.c; ++C) {
                                    var cellAddress = {c: C, r: R};
                                    var cellRef = XLSX.utils.encode_cell(cellAddress);
                                    var cell = worksheet[cellRef];
                                    var cellValue = (cell ? cell.w : null);

                                    var cellElement = $("<th />&nbsp;").html(cellValue);
                                    cellElement.attr('contenteditable', true)
                                    row.append(cellElement);
                                }

                                if (R === range.s.r) {
                                    headerRow = row;

                                    headerRow.find('th').each(function (index) {
                                        var cellValue = $(this).text().trim();
                                        $(this).attr('contenteditable', true)
                                        $(this).text('').click(sortTable)
                                            .append($('<span>&nbsp;</span>&nbsp; <i class="fa fa-sort">').text(cellValue));
                                    });

                                    thead.append(headerRow);
                                } else {
                                    tbody.append(row);
                                }
                            }
                        }

                    };
                    fileReader.readAsArrayBuffer(file);
                }

                table.append(thead);
                table.append(tbody);

                tableRows = table.find('tbody tr').toArray();


                $(".build-table-wrapper.active-element").html('');
                $(".build-table-wrapper.active-element").append(table);
                const maxRowsSelect = document.getElementById('per-page-table');
                const pagTableId = `p-${tableId}`;


                let columnIndex = 0;
                const tableActive = $(".build-table-wrapper.active-element");
                setTimeout(() => {
                    tableRows = table.find('tbody tr').toArray();

                    tableActive.attr('data-perPage', maxRowsSelect.value);
                    updateTableDisplay(tableRows, 1, parseInt(maxRowsSelect.value), pagTableId, columnIndex);

                    setupPagination(tableId, tableRows.length, pagTableId, columnIndex, tableRows);
                    showRowCount(parseInt(maxRowsSelect.value), 1, tableRows.length, pagTableId);
                    sortTable();
                }, 100)


                let hTable = parseInt($(".build-table-wrapper.active-element table").css('height'));
                let hTableParent = parseInt($(".build-table-wrapper.active-element").parent().css('height'));

                if (hTable > hTableParent) {
                    $(".build-table-wrapper.active-element").parent().css('height', `${hTable + 10}px`)
                }
            };

            if (fileExtension === 'csv' || fileExtension === 'txt') {
                reader.readAsText(file);
            } else if (fileExtension === 'xlsx') {
                reader.readAsBinaryString(file);
            }

        } else {
            $('.error-csv').text("This browser does not support HTML5.");
        }
    } else {
        $('.error-csv').text("Please upload a valid CSV or Excel file.");
    }
    getJsonDataFromTable();

});


$("#per-page-table").on("change", function () {
    const selectedPerPage = this.value;
    const tableActive = $(".build-table-wrapper.active-element");
    const tableId = tableActive.find('table').attr('id');
    const pagTableId = `p-${tableId}`;
    const tableRows = tableActive.find('tbody tr').toArray();
    let columnIndex = 0;

    tableActive.attr('data-perPage', selectedPerPage);
    setupPagination(tableId, tableRows.length, pagTableId, columnIndex, tableRows);
});

function setupPagination(tableId, totalRows, pagTableId, perPage, columnIndex, tableRows) {
    let maxRows;
    if (!perPage) {
        let maxRowsSelect = document.getElementById('per-page-table')
        maxRows = parseInt(maxRowsSelect.value);
    } else {
        maxRows = perPage;
    }

    const tablePaginationBlock = document.getElementById(`${pagTableId}`);
    const paginationList = tablePaginationBlock.querySelector('.ydc-pagination');

    let currentPage = 1;

    updateTableDisplay(tableRows, currentPage, maxRows, pagTableId, columnIndex);
    updatePagination(paginationList, totalRows, maxRows, currentPage, pagTableId);
}

function updateTableDisplay(rows, currentPage, maxRows, pagTableId, columnIndex) {
    let pagination = document.getElementById(`${pagTableId}`);
    let visibleRows = [];
    let currentDirection = $(this).attr('data-sort-direction') || 'asc';

    var activeTableId = pagination.previousElementSibling;
    let id = $(activeTableId).find('table').attr('id');

    var activeTableRows = $('#' + id).find('tbody tr').toArray();


    activeTableRows.forEach((row) => {
        row.style.display = '';
    });

    activeTableRows.forEach((row, index) => {
        if (index >= (currentPage - 1) * maxRows && index < currentPage * maxRows) {
            row.style.display = '';
            visibleRows.push(row);
        } else {
            row.style.display = 'none';
        }
    });
}


function updatePagination(paginationList, totalRows, maxRows, currentPage, pagTableId) {

    let pagination = document.getElementById(`${pagTableId}`);

    var activeTableId = pagination.previousElementSibling;

    let id = $(activeTableId).find('table').attr('id');

    var activeTableRows = $('#' + id).find('tbody tr').toArray();

    paginationList.innerHTML = '';

    const maxVisiblePages = 3;
    var columnIndex = 0;
    let startPage = 1;
    let endPage = Math.min(maxVisiblePages, Math.ceil(activeTableRows.length / maxRows));

    if (currentPage >= maxVisiblePages) {
        startPage = currentPage - Math.floor(maxVisiblePages / 2);
        endPage = currentPage + Math.floor(maxVisiblePages / 2);

        if (endPage > activeTableRows.length / maxRows) {
            endPage = Math.ceil(activeTableRows.length / maxRows);
        }
    }

    if (startPage > 1) {
        paginationList.insertAdjacentHTML(
            'beforeend',
            '<li data-page="1">1</li>' +
            '<li data-text="...">...</li>'
        );
    }

    for (let i = startPage; i <= endPage; i++) {
        paginationList.insertAdjacentHTML(
            'beforeend',
            `<li data-page="${i}">${i}</li>`
        );
    }

    if (endPage < activeTableRows.length / maxRows) {
        paginationList.insertAdjacentHTML(
            'beforeend',
            '<li data-text="...">...</li>' +
            `<li data-page="${Math.ceil(activeTableRows.length / maxRows)}">${Math.ceil(activeTableRows.length / maxRows)}</li>`
        );
    }

    paginationList.querySelectorAll('li').forEach((pageItem) => {
        pageItem.addEventListener('click', function (e) {

            if (e.target.innerHTML == "...") {
                return;
            } else {
                const pageNum = parseInt(this.getAttribute('data-page'));
                currentPage = pageNum;

                updateTableDisplay(activeTableRows, currentPage, maxRows, pagTableId, columnIndex);
                updatePagination(paginationList, activeTableRows.length, maxRows, currentPage, pagTableId);

                paginationList.querySelectorAll('li').forEach((item) => {
                    item.classList.remove('active');
                });
                getActivePage(currentPage, pagTableId)
            }
        });
    });
    getActivePage(currentPage, pagTableId)
    // updateTableDisplay(tableRows, currentPage, maxRows, pagTableId, columnIndex);
    showRowCount(maxRows, currentPage, activeTableRows.length, pagTableId)
};

function showRowCount(maxRows, currentPage, totalRows, pagTableId) {
    const start_index = (currentPage - 1) * maxRows + 1;

    let end_index = currentPage * maxRows;

    if (end_index > totalRows) {
        end_index = totalRows;
    }
    const tablePaginationBlock = document.getElementById(`${pagTableId}`);
    const rowsCountElement = tablePaginationBlock.querySelector('.ydc-rows-count');
    const string = `Showing ${start_index} to ${end_index} of ${totalRows} entries`;

    if (rowsCountElement) {
        rowsCountElement.textContent = string;
    }
}

function sortTable() {
    $('.build-table thead th').off('click');
    $('.build-table thead th').on('click', function (e) {
        let $table = $(this).closest('.build-table');
        let columnIndex = $(this).index();
        let $tbody = $table.find('tbody');
        let rows = $tbody.find('tr').toArray();

        let visibilityState = rows.map(function (row) {
            return $(row).css('display');
        });

        rows.forEach(function (row) {
            $(row).css('display', 'block');
        });

        let currentDirection = $(this).attr('data-sort-direction') || 'asc';
        let newDirection = currentDirection === 'asc' ? 'desc' : 'asc';

        rows.sort(function (a, b) {
            var aValue = $(a).find('th').eq(columnIndex).text().trim();
            var bValue = $(b).find('th').eq(columnIndex).text().trim();

            var aIsNumber = !isNaN(aValue);
            var bIsNumber = !isNaN(bValue);

            let compareResult;

            if (aIsNumber && bIsNumber) {
                compareResult = parseFloat(aValue) - parseFloat(bValue);
            } else if (aIsNumber && !bIsNumber) {
                compareResult = -1;
            } else if (!aIsNumber && bIsNumber) {
                compareResult = 1;
            } else {
                compareResult = aValue.localeCompare(bValue);
            }

            return currentDirection === 'asc' ? compareResult : -compareResult;
        });

        $tbody.remove();
        $table.append($('<tbody>'));

        rows.forEach(function (row, index) {
            $(row).css('display', visibilityState[index]);
        });

        $table.find('tbody').append(rows);

        let $icon = $(this).find('svg');
        $('.build-table-wrapper.active-element .build-table th svg').removeClass('fa-sort-up fa-sort-down').addClass('fa-sort');

        if (newDirection === 'asc') {
            $icon.removeClass('fa-sort fa-sort-down').addClass('fa fa-sort-up');
        } else {
            $icon.removeClass('fa-sort fa-sort-up').addClass('fa fa-sort-down');
        }

        $(this).attr('data-sort-direction', newDirection);

    });
}

function getActivePage(currentPage, pagTableId) {
    const tablePaginationBlock = document.getElementById(`${pagTableId}`);
    let li = tablePaginationBlock.querySelector(`li[data-page="${currentPage}"]`);
    if (li) {
        li.classList.add('active');
    }
}

// function sortTable() {
//     $('.build-table thead th').off('click');
//     $('.build-table thead th').on('click', function(e) {
//         let $table = $(this).closest('.build-table');
//         let columnIndex = $(this).index();
//         let $tbody = $table.find('tbody');
//         let rows = $tbody.find('tr').toArray(); // Участвуют все строки, включая display: none
//
//         let currentDirection = $(this).attr('data-sort-direction') || 'asc';
//         let newDirection = currentDirection === 'asc' ? 'desc' : 'asc';
//
//         rows.sort(function(a, b) {
//             var aValue = $(a).find('th').eq(columnIndex).text().trim();
//             var bValue = $(b).find('th').eq(columnIndex).text().trim();
//
//             var aIsNumber = !isNaN(aValue);
//             var bIsNumber = !isNaN(bValue);
//
//             let compareResult;
//
//             if (aIsNumber && bIsNumber) {
//                 compareResult = parseFloat(aValue) - parseFloat(bValue);
//             } else if (aIsNumber && !bIsNumber) {
//                 compareResult = -1;
//             } else if (!aIsNumber && bIsNumber) {
//                 compareResult = 1;
//             } else {
//                 compareResult = aValue.localeCompare(bValue);
//             }
//
//             return currentDirection === 'asc' ? compareResult : -compareResult;
//         });
//
//         $tbody.remove();
//         $table.append($('<tbody>'));
//         $table.find('tbody').append(rows);
//
//         let $icon = $(this).find('svg');
//         $('.build-table-wrapper.active-element .build-table th svg').removeClass('fa-sort-up fa-sort-down').addClass('fa-sort');
//
//         if (newDirection === 'asc') {
//             $icon.removeClass('fa-sort fa-sort-down').addClass('fa fa-sort-up');
//         } else {
//             $icon.removeClass('fa-sort fa-sort-up').addClass('fa fa-sort-down');
//         }
//
//         $(this).attr('data-sort-direction', newDirection);
//     });
// }

sortTable();

function getJsonDataFromTable() {
    var data = [];
    var keys = [];

    $('.build-table thead th').each(function () {
        keys.push($(this).text().trim());
    });

    $('.build-table tbody tr').each(function () {
        var values = [];

        $(this).find('th').each(function () {
            values.push($(this).text().trim());
        });

        var entry = {};

        for (var i = 0; i < keys.length; i++) {
            var key = keys[i] === "" && i === 0 ? "name" : keys[i];
            entry[key] = values[i];
        }

        data.push(entry);
    });

    var jsonData = JSON.stringify(data, null, 4);

    // $('.build-table-wrapper').attr('data-perPage', perPage);
    // console.log('DataTable !!!!!!', jsonData);
}


// function getJsonDataFromTable() {
//     var data = [];
//     var keys = [];
//     $('.build-table thead th').each(function () {
//         keys.push($(this).text().trim());
//     });
//
//
//     $('.build-table tbody tr').each(function () {
//         var values = [];
//
//         $(this).find('th').each(function () {
//             values.push($(this).text().trim());
//         });
//
//         var entry = {};
//
//         for (var i = 0; i < keys.length; i++) {
//             var key = keys[i] === "" && i === 0 ? "name" : keys[i];
//             entry[key] = values[i];
//
//         }
//
//         data.push(entry);
//     });
//
//     var jsonData = JSON.stringify(data, null, 4);
//
//    // $('.build-table-wrapper').attr('data-table', jsonData);
//    console.log('DataTable', jsonData);
// }

//STYLE
$('.header-color-even #shape-color-back').change(function () {
    backColorHeaderEven = $(this).val();
    $('.build-table-wrapper.active-element .build-table thead th:nth-child(even)').css('background-color', $(this).val());
    $(`.header-color-even .back-size`).hide();
})

$('.header-color-odd #shape-color-back').change(function () {
    backColorHeaderOdd = $(this).val();
    $('.build-table-wrapper.active-element .build-table thead th:nth-child(odd)').css('background-color', $(this).val());
    $(`.header-color-odd .back-size`).hide();
})

$('.row-color-even #shape-color-back').change(function () {
    backColorRowEven = $(this).val();
    $('.build-table-wrapper.active-element .build-table tr:nth-child(even)').css('background-color', $(this).val());
    $(`.row-color-even .back-size`).hide();
})

$('.row-color-odd #shape-color-back').change(function () {
    backColorRowOdd = $(this).val();
    $('.build-table-wrapper.active-element .build-table tr:nth-child(odd)').css('background-color', $(this).val());
    $(`.row-color-odd .back-size`).hide();
})

$('.color-table-header #shape-color-btn').on('change', function () {
    colorTextTable = $(this).val();
    $('.build-table-wrapper.active-element .build-table thead th').css("color", colorTextTable)
});

$('.color-table-row #shape-color-btn').on('change', function () {
    colorTextTableRow = $(this).val();
    $('.build-table-wrapper.active-element .build-table tbody th').css("color", colorTextTableRow)
});


// Border Table
let intervalUp;
$(document).on('mousedown', `.border-radius-table .border-btn-radius-up`, function () {
    intervalUp = setInterval(increaseBorderUpTable, 100);
});

$(document).on('mouseup', `.border-radius-table .border-btn-radius-up`, function () {
    clearInterval(intervalUp);
});

$(document).on('mouseleave', `.border-radius-table .border-btn-radius-up`, function () {
    clearInterval(intervalUp);
});

$(document).on('click', `.border-radius-table .border-btn-radius-up`, function () {
    increaseBorderUpTable();
});

function increaseBorderUpTable() {
    $(`.border-radius-table .border-radius-btn-result`).text(`${borderTableRadiusCount}px`);
    $(`.build-table-wrapper.active-element`).css("border-radius", `${borderTableRadiusCount}px`);
    borderTableRadiusCount++;
}


let intervalDown;
$(document).on('mousedown', `.border-radius-table .border-btn-radius-down`, function () {
    intervalDown = setInterval(increaseBorderDownTable, 100);
});

$(document).on('mouseup', `.border-radius-table .border-btn-radius-down`, function () {
    clearInterval(intervalDown);
});

$(document).on('mouseleave', `.border-radius-table .border-btn-radius-down`, function () {
    clearInterval(intervalDown);
});

$(document).on('click', `.border-radius-table .border-btn-radius-down`, function () {
    increaseBorderDownTable();
});

function increaseBorderDownTable() {
    $(`.containers-text.active-element`).css("margin", `0`);
    if (borderTableRadiusCount <= 1) {
        borderTableRadiusCount = 1;
    }
    borderTableRadiusCount--;
    $(`.border-radius-table .border-radius-btn-result`).text(`${borderTableRadiusCount}px`);
    $(`.build-table-wrapper.active-element`).css("border-radius", `${borderTableRadiusCount}px`)
}

//Delete Table
$(document).on('click', '.delete-table', function () {
    var activeElement = $('.build-table-wrapper.active-element');
    let id = $('.build-table-wrapper.active-element .build-table').attr('id');
    console.log('id', id);
    let tables = builderJson.dataTables ? builderJson.dataTables.filter(item => item.id !== id) : [];
    builderJson.dataTables = tables;
    activeElement.next().remove();
    activeElement.remove();
    $('#settings-table').hide();
});


function determineSeparator(csvRow) {
    const possibleSeparators = [',', ';', '\t'];

    for (const separator of possibleSeparators) {
        if (csvRow.includes(separator)) {
            return separator;
        }
    }
    return ',';
}

$('#shape-color-select-text-table').on('input', function () {
    var color = $(this).val();
    var activeElement = $('.build-table-wrapper.active-element').closest('.build-table-container');
    var selectContainer = activeElement.find('.select-container');

    selectContainer.css('color', color);
});


$('#hor-select-pos-table').on('change', function () {
    var position = $(this).val();
    var activeElement = $('.build-table-wrapper.active-element').closest('.build-table-container');
    var selectContainer = activeElement.find('.select-container');
    selectContainer.attr('data-hor-pos', position);
    switch (position) {
        case 'left':
            selectContainer.css({
                'margin-left': '0',
                'margin-right': 'auto'
            });
            break;
        case 'right':
            selectContainer.css({
                'margin-right': '0',
                'margin-left': 'auto'
            });
            break;
        case 'center':
            selectContainer.css({
                'margin-right': 'auto',
                'margin-left': 'auto'
            });
            break;
    }
});

$('#vertical-select-pos-table').on('change', function () {
    var position = $(this).val();
    var activeElement = $('.build-table-wrapper.active-element').closest('.build-table-container');
    var selectContainer = activeElement.find('.select-container');
    activeElement.find('.select-container').attr('data-ver-pos', position);
    var buildTable = activeElement.find('.build-table-wrapper.active-element');
    var controlBlock = activeElement.find('.ydc-control-table-block');

    if (position === 'top') {
        selectContainer.insertBefore(buildTable);
    } else if (position === 'bottom') {
        selectContainer.insertAfter(controlBlock);
    }
});

