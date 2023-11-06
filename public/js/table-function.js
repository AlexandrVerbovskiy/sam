var tableColumnCount = 5;
var tableRowCount = 4;

var colorTextTable;
var colorTextTableRow;

var backColorHeaderEven;
var backColorHeaderOdd;
var backColorRowOdd;
var backColorRowEven;

var borderTableRadiusCount = 1;

$(document).on('click', '.build-table-wrapper', function () {
    removeActiveClassElement($(this));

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

})

function addColumnsToTable() {
    var table = $(".build-table-wrapper.active-element .build-table");

    var headerRow = table.find("thead tr");
    headerRow.append("<th contenteditable='true'><span contenteditable='true' style='color: #fff'>Header</span><i class='fa fa-sort'></i></th>");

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

    console.log(parseInt($(".build-table-wrapper.active-element table").css('height')));
    console.log(parseInt($(".build-table-wrapper.active-element").parent().css('height')));
    let hTable = parseInt($(".build-table-wrapper.active-element table").css('height'));
    let hTableParent = parseInt($(".build-table-wrapper.active-element").parent().css('height'));

    if(hTable > hTableParent) {
        $(".build-table-wrapper.active-element").parent().css('height', `${hTable + 10}px`)
    }

    var newRow = $("<tr></tr>");
    for (var i = 0; i < tableColumnCount; i++) {
        newRow.append("<th contenteditable='true'></th>");
    }

    table.find("tbody").append(newRow);
}


function removeLastRowFromTable() {
    var table = $(".build-table-wrapper.active-element .build-table");

    table.find("tbody tr:last-child").remove();
}

$(document).on('click', '#settings-table .row-table-up', function () {
    tableRowCount++;
    $('.row-table-result').text(tableRowCount);
    addRowsToTable();
});

$(document).on('click', '#settings-table .row-table-down', function () {
    if (tableRowCount <= 2) {
        tableRowCount = 2;
    } else {
        tableRowCount--;
        removeLastRowFromTable();
    }
    $('.row-table-result').text(tableRowCount);

});
$("#fileTableUpload").on("change", function () {
    var file = $(this)[0].files[0];
    var fileExtension = file.name.split('.').pop().toLowerCase();
    var headerRow = null; // Объявите переменную здесь

    if (fileExtension == 'csv' || fileExtension === 'txt' || fileExtension === 'xlsx') {
        if (typeof FileReader !== "undefined") {
            var reader = new FileReader();
            reader.onload = function (e) {
                var data = e.target.result;
                var table = $("<table class='build-table'/>");
                var tbody = $("<tbody />");
                var thead = $("<thead />");

                // CSV or TXT
                if (fileExtension === 'csv' || fileExtension === 'txt') {
                    var rows = data.split("\n");

                    for (var i = 0; i < rows.length; i++) {
                        var row = $("<tr />");
                        const separator = determineSeparator(rows[i]);
                        var cells = rows[i].split(separator);

                        for (var j = 0; j < cells.length; j++) {
                            var cell = $("<th />&nbsp;");
                            cell.html(cells[j].replace(',', '.'));
                            row.append(cell);
                        }

                        if (i === 0) {
                            headerRow = row;
                            headerRow.find('th').each(function(index) {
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

                        for (var R = range.s.r; R <= range.e.r; ++R) {
                            var row = $("<tr />");
                            for (var C = range.s.c; C <= range.e.c; ++C) {
                                var cellAddress = {c: C, r: R};
                                var cellRef = XLSX.utils.encode_cell(cellAddress);
                                var cell = worksheet[cellRef];
                                var cellValue = (cell ? cell.v : null);
                                var cellElement = $("<th />&nbsp;").html(cellValue);
                                row.append(cellElement);
                            }
                            if (R === range.s.r) {
                                headerRow = row;
                                headerRow.find('th').each(function (index) {
                                    var cellValue = $(this).text().trim();
                                    $(this).text('').click(sortTable)
                                        .append($('<span>&nbsp;</span>&nbsp; <i class="fa fa-sort">').text(cellValue));
                                });

                                thead.append(headerRow);
                            }
                            else {
                                tbody.append(row);
                            }
                        }
                    };
                    fileReader.readAsArrayBuffer(file);
                }

                table.append(thead);
                table.append(tbody);

                $(".build-table-wrapper.active-element").html('');
                $(".build-table-wrapper.active-element").append(table);
                console.log(parseInt($(".build-table-wrapper.active-element table").css('height')))
                console.log(parseInt($(".build-table-wrapper.active-element").parent().css('height')));
                let hTable = parseInt($(".build-table-wrapper.active-element table").css('height'));
                let hTableParent = parseInt($(".build-table-wrapper.active-element").parent().css('height'));

                if (hTable > hTableParent) {
                    $(".build-table-wrapper.active-element").parent().css('height', `${hTable + 10}px`)
                }
            };

            if (fileExtension === 'csv' || fileExtension === 'txt') {
                reader.readAsText(file);
            }
            else if (fileExtension === 'xlsx') {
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

// $("#fileTableUpload").on("change", function () {
//     var file = $(this)[0].files[0];
//     var fileExtension = file.name.split('.').pop().toLowerCase();
//
//     if (fileExtension == 'csv' || fileExtension === 'txt' || fileExtension === 'xlsx') {
//         if (typeof FileReader !== "undefined") {
//             var reader = new FileReader();
//             reader.onload = function (e) {
//                 var data = e.target.result;
//                 var table = $("<table class='build-table'/>");
//                 var tbody = $("<tbody />");
//                 var thead = $("<thead />");
//                 var headerRow = null;
//
//                 // CSV or TXT
//                 if (fileExtension === 'csv' || fileExtension === 'txt') {
//                     var rows = data.split("\n");
//
//                     for (var i = 0; i < rows.length; i++) {
//                         var row = $("<tr />");
//                         const separator = determineSeparator(rows[i]);
//                        // console.log('SEPARATOR', separator)
//                         var cells = rows[i].split(separator);
//                         // var cells = rows[i].split(/[,\;]/);
//                         for (var j = 0; j < cells.length; j++) {
//                             var cell = $("<th contenteditable='true'/>&nbsp;");
//                             // console.log(cells[j].replace(',', '.'))
//
//                             cell.html(cells[j].replace(',', '.'));
//                             row.append(cell);
//                         }
//                        // console.log(rows)
//                         if (i === 0) {
//                             // console.log(row)
//                             console.log(cells[j])
//                             row.find('th').text('').click(sortTable)
//                                 .append($('<span contenteditable="true">&nbsp;</span>&nbsp; <i class="fa fa-sort">')
//                                     .html(cells[j].replace(',', '.')));
//                             headerRow = row;
//                             thead.append(headerRow);
//                         } else {
//                             tbody.append(row);
//                         }
//                     }
//                 }
//                 //  XLSX
//                 else if (fileExtension === 'xlsx') {
//                     var fileReader = new FileReader();
//                     fileReader.onload = function (event) {
//                         var data = new Uint8Array(event.target.result);
//                         var workbook = XLSX.read(data, {type: 'array'});
//                         var sheetName = workbook.SheetNames[0];
//                         var worksheet = workbook.Sheets[sheetName];
//                         var range = XLSX.utils.decode_range(worksheet['!ref']);
//
//                         for (var R = range.s.r; R <= range.e.r; ++R) {
//                             var row = $("<tr />");
//                             for (var C = range.s.c; C <= range.e.c; ++C) {
//                                 var cellAddress = {c: C, r: R};
//                                 var cellRef = XLSX.utils.encode_cell(cellAddress);
//                                 var cell = worksheet[cellRef];
//                                 var cellValue = (cell ? cell.v : null);
//                                 var cellElement = $("<th contenteditable='true'/>&nbsp;").html(cellValue);
//                                 row.append(cellElement);
//                             }
//
//                             if (R === range.s.r) {
//                                 row.find('th').text('').click(sortTable).append($('<span contenteditable="true">&nbsp;</span>&nbsp; <i class="fa fa-sort">').html(cells[j].replace(',', '.')));
//                                 headerRow = row;
//                                 thead.append(headerRow);
//                             } else {
//                                 tbody.append(row);
//                             }
//                         }
//                     };
//                     fileReader.readAsArrayBuffer(file);
//
//                 }
//
//                 table.append(thead);
//                 table.append(tbody);
//
//
//                 // $(".output-table").html('');
//                 // $(".output-table").append(table);
//
//                 $(".build-table-wrapper.active-element").html('');
//                 $(".build-table-wrapper.active-element").append(table);
//                 console.log(parseInt($(".build-table-wrapper.active-element table").css('height')))
//                 console.log(parseInt($(".build-table-wrapper.active-element").parent().css('height')));
//                 let hTable = parseInt($(".build-table-wrapper.active-element table").css('height'));
//                 let hTableParent = parseInt($(".build-table-wrapper.active-element").parent().css('height'));
//
//                 if(hTable > hTableParent) {
//                     $(".build-table-wrapper.active-element").parent().css('height', `${hTable + 10}px`)
//                 }
//             };
//
//             if (fileExtension === 'csv' || fileExtension === 'txt') {
//                 reader.readAsText(file);
//             }
//             else if (fileExtension === 'xlsx') {
//                 reader.readAsBinaryString(file);
//
//             }
//
//         } else {
//             $('.error-csv').text("This browser does not support HTML5.");
//         }
//     } else {
//         $('.error-csv').text("Please upload a valid CSV or Excel file.");
//     }
//     getJsonDataFromTable()
// });

function sortTable() {
    $('.build-table thead th').off('click');
    $('.build-table thead th').on('click', function(e) {
        console.log('TABLE SORT')
        let $table = $(this).closest('.build-table');
        let columnIndex = $(this).index();
        let $tbody = $table.find('tbody');
        let rows = $tbody.find('tr').toArray();

        let currentDirection = $(this).attr('data-sort-direction') || 'asc';
        let newDirection = currentDirection === 'asc' ? 'desc' : 'asc';

        rows.sort(function(a, b) {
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
        $table.find('tbody').append(rows);

        let $icon = $(this).find('svg');
        console.log("Current direction:", newDirection, $icon);
        console.log("Icon before:", $icon.attr('class'));
        $('.build-table-wrapper.active-element .build-table th svg').removeClass('fa-sort-up fa-sort-down').addClass('fa-sort');

        if (newDirection === 'asc') {
            $icon.removeClass('fa-sort fa-sort-down').addClass('fa fa-sort-up');
        } else {
            $icon.removeClass('fa-sort fa-sort-up').addClass('fa fa-sort-down');
        }

        $(this).attr('data-sort-direction', newDirection);
    });
}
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

   // $('.build-table-wrapper').attr('data-table', jsonData);
    console.log('DataTable', jsonData);
}

//STYLE
    $('.header-color-even #shape-color-back').change(function () {
        backColorHeaderEven =  $(this).val();
        $('.build-table-wrapper.active-element .build-table thead th:nth-child(even)').css('background-color', $(this).val());
        $(`.header-color-even .back-size`).hide();
    })

    $('.header-color-odd #shape-color-back').change(function () {
        backColorHeaderOdd =  $(this).val();
        $('.build-table-wrapper.active-element .build-table thead th:nth-child(odd)').css('background-color', $(this).val());
        $(`.header-color-odd .back-size`).hide();
    })

$('.row-color-even #shape-color-back').change(function () {
    backColorRowEven =  $(this).val();
    console.log(backColorRowEven)
    $('.build-table-wrapper.active-element .build-table tr:nth-child(even)').css('background-color', $(this).val());
    $(`.row-color-even .back-size`).hide();
})

$('.row-color-odd #shape-color-back').change(function () {
    backColorRowOdd =  $(this).val();
    $('.build-table-wrapper.active-element .build-table tr:nth-child(odd)').css('background-color', $(this).val());
    $(`.row-color-odd .back-size`).hide();
})

$('.color-table-header #shape-color-btn').on('change', function () {
    colorTextTable = $(this).val();
    console.log(colorTextTable)
    $('.build-table-wrapper.active-element .build-table thead th').css("color", colorTextTable)
});

$('.color-table-row #shape-color-btn').on('change', function () {
    colorTextTableRow = $(this).val();
    console.log(colorTextTableRow)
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
    $('.build-table-wrapper.active-element').remove();
    $('#settings-table').hide();
})


function determineSeparator(csvRow) {
    // Попробуйте различные разделители в порядке приоритета
    const possibleSeparators = [',', ';', '\t'];

    for (const separator of possibleSeparators) {
        if (csvRow.includes(separator)) {
            return separator;
        }
    }

    // Если не удалось определить разделитель, вернем запятую как значение по умолчанию
    return ',';
}