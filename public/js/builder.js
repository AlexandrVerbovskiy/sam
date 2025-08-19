var datasetChart;
var labelsChart;
var typeChart;
var myChart;
var imgObj = [];
var myChartInstances = {};

var saveJson = [];

var builderId = '';

if (window.location.href.indexOf('/update-builder') !== -1) {
    if (builderJson) {
        builderId = $('.build-main-field').attr('data-id');

        if (builderId) {
            $('.info-id-block').text(`Block: ${builderId}`)
        }
    }
}

// if ((window.location.pathname === "/builder"
//     || window.location.pathname.includes('/update-builder')) && localStorage.getItem('update') !== 'true') {
//     window.addEventListener('beforeunload', function (event) {
//         if (window.location.pathname.includes('/update-builder') && localStorage.getItem('update') !== 'true') {
//             var confirmationMessage = "Are you sure you want to leave this page? All unsaved changes will be lost.";
//             event.returnValue = confirmationMessage;
//         } else if (window.location.pathname === "/builder" && localStorage.getItem('update') !== 'true') {
//             var confirmationMessage = "Are you sure you want to leave this page? All unsaved changes will be lost.";
//             event.returnValue = confirmationMessage;
//         }
//     });
// }


if (window.location.pathname === "/builder" && localStorage.getItem('isSave') === true) {
    localStorage.setItem('isSave', false);
    window.addEventListener('beforeunload', function (event) {
        var confirmationMessage = "Are you sure you want to leave this page? All unsaved changes will be lost.";
        event.returnValue = confirmationMessage;
    });
}

//localStorage.setItem('update', false);
var builderDataHtml = ``;
var selectProjectId = null;


$(document).ready(function () {
    builderDataHtml = `${document.querySelector('.drop-wrapper').outerHTML}`;
    if (localStorage.getItem('projectId')) {
        selectProjectId = localStorage.getItem('projectId');
        localStorage.removeItem('projectId');
    }

    let gap = $('.drop-wrapper').children().first().attr('data-parent-gap');
    $('.drop-wrapper').css('gap', gap);
    var myChart;
    if ((window.location.href.indexOf('/builder') !== -1) || (window.location.href.indexOf('/update') !== -1)) {
        $('.area-eclipses').hide();
        $('#html-code-input').val("");
        $('#html-code-input').attr('placeholder', 'Write HTML code here');
        $('#css-code-input').val("");
        $('#css-code-input').attr('placeholder', 'Write CSS code here');
        $('input[id="rf2"]').prop('checked', true);

        if (localStorage.getItem('data')) {
            $('.build-main-field .drop-wrapper').html(localStorage.getItem('data'));
            builderJson = JSON.parse(localStorage.getItem('data-obj'));
            // changeClassFromBuilderJson(JSON.parse(builderJson));
            builderJson = JSON.parse(builderJson);
            localStorage.removeItem('data-obj');
            localStorage.removeItem('data');
        }
    }

    const regEx = /[^\d\+]/g;
    let sliderLine = document.getElementById('slider_line');
    let sliderLineScale = document.getElementById('slider_line-scale');
    if (sliderLine && sliderLineScale) {
        document.getElementById('slider_line').style.width = (+$('#widthValue').text().replace(regEx, '') - 8) / 10 + '%';
        document.getElementById('slider_line-scale').style.width = (+$('#scaleValue').text().replace(regEx, '') - 8) / 10 + '%';
    }
    // document.getElementById('slider_line').style.width = (+$('#widthValue').text().replace(regEx, '') - 8) / 10 + '%';
    // document.getElementById('slider_line-scale').style.width = (+$('#scaleValue').text().replace(regEx, '') - 8) / 10 + '%';

    getOpenTabs('#tabs-nav', '.tab-content');
    getOpenTabs('#tabs-nav-column', '.tab-content-column');
    getOpenTabs('#tabs-nav-html', '.tab-content-html');
    getOpenTabs('#tabs-nav-image', '.tab-content-image');
    getOpenTabs('#tabs-nav-chart', '.tab-content-chart');
    getOpenTabs('#tabs-nav-text', '.tab-content-text');
    getOpenTabs('#tabs-nav-button', '.tab-content-button');
    getOpenTabs('#tabs-nav-table', '.tab-content-table');
    getOpenTabs('#tabs-nav-card', '.tab-content-card');


    if ($('.build-row1').length > 0 || $('.build-column').length > 0) {
        $('.temp-title').remove();
        $('.drop-wrapper').addClass('drop-container');
        $('#elements-block .btn-build').each(function () {
            $(this).removeClass('disabled-btn-build');
        });
    }
    function truncateTenantName(name, maxLength = 10) {
        return name.length > maxLength ? name.slice(0, maxLength) + '...' : name;
    }

    $(document).on('change', '#tenant', function () {
        let tenant = $(this).val();

        $('.box-builder').removeClass('loader-hidden');
        if (tenant !== '0') {
            $.ajax({
                url: `/api/dashboard/tenant?id=${builderId}&tenant=${tenant}`,
                method: 'GET',
                success: function (response) {
                    $('.box-builder').addClass('loader-hidden');
                    if (response.error == false) {
                        const shortTenant = truncateTenantName(tenant);
                        $('#notif').text(`Tenant - ${shortTenant} loaded`);
                        $('#notif').addClass('visible-notif');
                        document.getElementsByClassName('build-main-field')[0].innerHTML = '<div class="box-builder loader-hidden">\n' +
                            '                    <div class="loader-item"></div>\n' +
                            '                </div>' + builderDataHtml;
                        renderingBuilder(response.data.json);
                        $('.update-btn-block').hide();
                        $('.drop-wrapper').css('margin', '0');
                        $('.drop-wrapper').css('width', '100%');
                        $('#download-html').attr('href', `/builder/export?id=${builderId}&tenant=${tenant}`)
                    }
                },
                error: function (xhr, status, error) {
                    if (xhr.status == 500) {
                        $('#notif').text(error)
                        $('#notif').addClass('visible-notif');
                    } else {
                        $('#notif').text(error)
                        $('#notif').addClass('visible-notif');
                    }
                }
            });
        } else {
            window.location.href = `/update-builder/${builderId}`
        }


    })


    console.log('Builder', builderJson);
    if (builderJson) {
        renderingBuilder(builderJson)
    }

    function createCardHTML(cardData, style) {
        return `
        <div class="containers-card" id="${cardData.id}" style="${style ? style : ''}">
            <div class="card-content">
                <div class="card-title">${cardData.header ? cardData.header.trim() : ""}</div>
                <div class="card-text">${cardData.text ? cardData.text.trim() : ""}</div>
            </div>
            <a class="card-btn" href="${
            cardData.link ? cardData.link.trim() : ""
        }" style="background: ${cardData.colorBtn}">
                <svg width="800px" height="800px" viewBox="0 0 1024 1024" fill="#fff" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" stroke="#fff">
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                        <path d="M642.174 504.594c7.99 7.241 7.897 17.58-0.334 24.782L332.62 799.945c-8.867 7.759-9.766 21.236-2.007 30.103 7.758 8.867 21.236 9.766 30.103 2.007l309.221-270.569c27.429-24 27.792-64.127 0.89-88.507L360.992 192.192c-8.73-7.912-22.221-7.248-30.133 1.482-7.912 8.73-7.248 22.222 1.482 30.134l309.833 280.786z" fill=""></path>
                    </g>
                </svg>
            </a>
        </div>`;
    }

    function renderingBuilder(builderJson) {
        if (builderJson && builderJson.dataCharts && builderJson.dataCharts.length) {

            // Create an array to store existing chart canvas IDs
            const existingChartIds = [];
            const blocksCharts = document.querySelectorAll('.isResizable canvas');

            // Loop through existing chart canvases and populate the array
            blocksCharts.forEach(item => {
                const canvasId = item.getAttribute('id');
                existingChartIds.push(canvasId);
            });

            builderJson.dataCharts.forEach((chartData) => {
                const canvasId = chartData.id;
                const canvas = document.getElementById(canvasId);
                if (typeof chartData.variables !== "undefined" && chartData.variables && typeof chartData.variables.id !== "undefined" && chartData.variables.id) {

                    const selectId = chartData.variables.id;
                    const selectElement = document.getElementById(selectId);
                    let select = selectElement.querySelector('select');
                    if (select) {
                        select.innerHTML = '';

                        console.log('chartData.variables.options', chartData.variables.options)

                        chartData.variables.options.forEach(option => {
                            const optionElement = document.createElement('option');
                            if (typeof option === 'object' && option !== null) {
                                optionElement.textContent = option.name;
                                optionElement.value = option.dataset_id;
                            } else {
                                optionElement.textContent = option;
                                optionElement.value = option;
                                optionElement.setAttribute('data-id', '')
                            }
                            select.appendChild(optionElement);
                        });

                        const labelElement = select.previousElementSibling;
                        if (labelElement) {
                            labelElement.textContent = chartData.variables.name;
                        }
                    }
                }

                const ctx = canvas.getContext("2d");
                if (chartData.labels) {
                    let config = {
                        type: chartData.type,
                        data: {
                            labels: chartData.labels,
                            datasets: chartData.datasets,
                            showDatasetLabels: chartData.showDatasetLabels
                        },
                        options: {
                            plugins: {
                                legend: {
                                    display: chartData.showDatasetLabels,
                                },
                                title: {
                                    display: chartData.titleChart.display,
                                    text: chartData.titleChart.text,
                                },
                            },
                            responsive: true,
                            maintainAspectRatio: true,
                            aspectRatio: 2,
                            scales: {
                                x: {
                                    type: 'category',
                                }
                            }
                        },
                    };

                    if (myChartInstances[canvasId]) {
                        myChartInstances[canvasId].destroy();
                    }
                    let myChart = new Chart(ctx, config);
                    myChartInstances[canvasId] = myChart;
                } else {
                    console.error(`chartData.labels is undefined for canvas with id ${canvasId}.`);
                }

                const index = existingChartIds.indexOf(canvasId);
                if (index !== -1) {
                    existingChartIds.splice(index, 1);
                }

                const chartContainer = canvas.closest(".isResizable");
                const table = chartContainer.querySelector(".chart-table");

                if (table) {
                    const tbody = table.querySelector("tbody");
                    const datasets = chartData.datasets;

                    const rows = tbody.querySelectorAll("tr:not(:first-child)");

                    rows.forEach((row, rowIndex) => {
                        const cells = row.querySelectorAll("td, th");

                        if (rowIndex < datasets.length) {
                            const dataset = datasets[rowIndex];

                            const labelCell = cells[0];
                            labelCell.textContent = dataset.label;

                            cells.forEach((cell, cellIndex) => {
                                if (cellIndex < dataset.data.length) {
                                    if (cellIndex > 0) {
                                        cell.textContent = dataset.data[cellIndex - 1];
                                    }
                                }
                            });
                        }
                    });
                }
            });

            existingChartIds.forEach((canvasId) => {
                const canvasToRemove = document.getElementById(canvasId);
                if (canvasToRemove) {
                    let parent = canvasToRemove.closest('.isResizable');
                    canvasToRemove.remove();
                    canvasToRemove.parentElement.style.minHeight = 'max-content';
                    canvasToRemove.parentElement.style.height = 'max-content';
                    parent.remove();
                }
            });
        } else {
            let blocksCharts = document.querySelectorAll('.isResizable');
            if (blocksCharts) {
                blocksCharts.forEach(item => {
                    item.parentElement.style.minHeight = 'max-content';
                    item.parentElement.style.height = 'max-content';
                    item.innerHTML = ""

                    if (item.parentElement.parentElement.classList.contains('build-column')) {
                        item.parentElement.parentElement.style.height = 'max-content';
                    }
                    item.parentElement.remove();
                });
            }
        }


        if (builderJson.dataTables) {
            let tables = document.querySelectorAll(".build-table");

            if (tables) {
                tables.forEach(item => {
                    let id = item.getAttribute("id");
                    let tmp = false;

                    builderJson.dataTables.forEach(item2 => {
                        if (id == item2.id) {
                            tmp = true;
                        }
                    });

                    if (!tmp) {
                        let otherElements = item.parentElement;
                        otherElements.nextElementSibling.remove();
                        item.innerHTML = "";
                        otherElements.parentElement.style.minHeight = 'max-content';
                        otherElements.parentElement.style.height = 'max-content';
                    }
                });
            }

            for (let tableData of builderJson.dataTables) {
                const tableId = tableData.id;

                const tableDataArray = tableData.table;
                const perPage = +tableData.perPage;

                const tableElement = document.getElementById(tableId);
                let pagBlock = tableElement.closest('.build-table-wrapper').nextElementSibling;
                let block = tableElement.closest('.build-table-wrapper');
                pagTableId = pagBlock.getAttribute('id');
                block.setAttribute('data-perpage', perPage);
                let tableRows = [];

                if (tableElement) {
                    const tbody = tableElement.querySelector('tbody');

                    if (tbody) {
                        tbody.innerHTML = '';

                        for (let rowIndex in tableDataArray) {
                            const rowData = tableDataArray[rowIndex];
                            const row = document.createElement('tr');

                            for (let cellKey in rowData) {
                                const cell = document.createElement('th');
                                cell.textContent = rowData[cellKey];
                                row.appendChild(cell);
                            }
                            tbody.appendChild(row);
                            tableRows.push(row);
                        }

                        updateTableDisplay(tableRows, 1, perPage, pagTableId, 0);
                    } else {
                        console.error(`Table body not found in table with id '${tableId}'.`);
                    }
                } else {
                    console.error(`Table with id '${tableId}' not found.`);
                }

                setupPagination(tableId, tableDataArray.length, pagTableId, perPage, 0, tableDataArray);
            }

            for (let tableData of builderJson.dataTables) {
                const tableId = tableData.id;
                // const tableDataArray = tableData.table;
                const tableDataArray = tableData.table.slice(0, 98);

                const perPage = +tableData.perPage;

                const tableElement = document.getElementById(tableId);
                let pagBlock = tableElement.closest('.build-table-wrapper').nextElementSibling;
                let block = tableElement.closest('.build-table-wrapper');
                pagTableId = pagBlock.getAttribute('id');
                block.setAttribute('data-perpage', perPage);
                let tableRows = [];
                if (typeof tableData.variables !== "undefined" && tableData.variables && typeof tableData.variables.id !== "undefined" && tableData.variables.id) {

                    // Select
                    const tableVarName = tableData.variables.name;
                    const tableOptions = tableData.variables.options;
                    const selectId = tableData.variables.id;

                    console.log('OPTIONS', tableOptions);

                    let select = document.getElementById(selectId);

                    let label = document.querySelector(`#${selectId} label`);
                    let selectOptions = select.querySelector('select');

                    if (label) {
                        label.textContent = tableVarName;
                    }

                    selectOptions.innerHTML = '';

                    if (Array.isArray(tableOptions) && tableOptions.length > 0) {
                        tableOptions.forEach(option => {
                            let optionElement = document.createElement('option');
                            if (typeof option === 'object' && option !== null) {
                                optionElement.textContent = option.name;
                                optionElement.value = option.dataset_id;
                            } else {
                                optionElement.textContent = option;
                                optionElement.value = option;
                            }
                            selectOptions.appendChild(optionElement);
                        });
                    }

                }
                let colorOdd = typeof tableData.colorTable !== "undefined" ? tableData.colorTable.colorOdd : null;
                let colorEven = typeof tableData.colorTable !== "undefined" ? tableData.colorTable.colorEven : null;

                let backgroundTableEven = typeof tableData.colorTable !== "undefined" ? tableData.colorTable.backgroundColorEven : null;

                let backgroundTableOdd = typeof tableData.colorTable !== "undefined" ? tableData.colorTable.backgroundColorOdd : null;
                let backColorRowEven = typeof tableData.colorTable !== "undefined" ? tableData.colorTable.backColorRowEven : null;
                let backColorRowOdd = typeof tableData.colorTable !== "undefined" ? tableData.colorTable.backColorRowOdd : null;
                let colorTextTableRow = typeof tableData.colorTable !== "undefined" ? tableData.colorTable.colorTextTableRow : null;

                if (tableElement) {
                    const thead = tableElement.querySelector('thead');
                    const tbody = tableElement.querySelector('tbody');

                    if (thead && tbody) {
                        thead.innerHTML = '';
                        tbody.innerHTML = '';

                        const headerRow = document.createElement('tr');
                        for (let j = 0; j < Object.keys(tableDataArray[0]).length; j++) {
                            const header = Object.keys(tableDataArray[0])[j];
                            const th = document.createElement('th');
                            th.setAttribute('contenteditable', true)

                            const sortingSpan = document.createElement('span');
                            sortingSpan.innerHTML = '&nbsp;<i class="fa fa-sort"></i>';

                            th.textContent = header;
                            th.appendChild(sortingSpan);

                            if (j % 2 === 0) {
                                th.style.backgroundColor = backgroundTableOdd;
                                th.style.color = colorEven;
                            } else {
                                th.style.backgroundColor = backgroundTableEven;
                                th.style.color = colorOdd;
                            }

                            headerRow.appendChild(th);
                        }

                        // for (let header of Object.keys(tableDataArray[0])) {
                        //     const th = document.createElement('th');
                        //
                        //     const sortingSpan = document.createElement('span');
                        //     sortingSpan.innerHTML = '&nbsp;<i class="fa fa-sort"></i>';
                        //
                        //     th.textContent = header;
                        //
                        //     th.appendChild(sortingSpan);
                        //
                        //     headerRow.appendChild(th);
                        // }
                        thead.appendChild(headerRow);

                        for (let rowData of tableDataArray) {
                            const row = document.createElement('tr');

                            for (let j = 0; j < Object.keys(rowData).length; j++) {
                                const cellKey = Object.keys(rowData)[j];
                                const cell = document.createElement('th');
                                cell.setAttribute('contenteditable', true)

                                cell.textContent = rowData[cellKey];
                                row.appendChild(cell);
                            }

                            if (tableRows.length % 2 === 0) {
                                row.style.backgroundColor = backColorRowOdd;
                                row.style.color = colorTextTableRow;
                            } else {
                                row.style.backgroundColor = backColorRowEven;
                                row.style.color = colorTextTableRow;
                            }

                            tbody.appendChild(row);
                            tableRows.push(row);
                        }


                        // for (let rowData of tableDataArray) {
                        //     const row = document.createElement('tr');
                        //     for (let cellKey in rowData) {
                        //         const cell = document.createElement('th');
                        //         cell.textContent = rowData[cellKey];
                        //         row.appendChild(cell);
                        //     }
                        //     tbody.appendChild(row);
                        //     tableRows.push(row);
                        // }


                        updateTableDisplay(tableRows, 1, perPage, pagTableId, 0);
                    } else {
                        console.error(`Table head or body not found in table with id '${tableId}'.`);
                    }
                } else {
                    console.error(`Table with id '${tableId}' not found.`);
                }

                setupPagination(tableId, tableDataArray.length, pagTableId, perPage, 0, tableDataArray);
            }

            sortTable();
        }


        // if (builderJson.dataTables) {
        //     let tables = document.querySelectorAll(".build-table");
        //     if (tables) {
        //         tables.forEach(item => {
        //             let id = item.getAttribute("id");
        //             let tmp = false;
        //             builderJson.dataTables.forEach(item2 => {
        //                 if (id == item2.id) {
        //                     tmp = true;
        //                 }
        //             });
        //             if (!tmp) {
        //                 let otherElements = item.parentElement;
        //                 console.log(otherElements);
        //                 otherElements.nextElementSibling.remove();
        //                 item.innerHTML = "";
        //             }
        //         })
        //     }
        //     builderJson.dataTables.forEach((tableData) => {
        //         const tableId = tableData.id;
        //         const tableDataArray = tableData.table;
        //         console.log(tableData.perPage);
        //         const perPage = +tableData.perPage;
        //
        //         const tableElement = document.getElementById(tableId);
        //         let pagBlock = tableElement.closest('.build-table-wrapper').nextElementSibling;
        //         let block = tableElement.closest('.build-table-wrapper');
        //         pagTableId = pagBlock.getAttribute('id');
        //         block.setAttribute('data-perpage', perPage);
        //         let tableRows = [];
        //
        //         console.log(tableElement)
        //
        //         if (tableElement) {
        //             const tbody = tableElement.querySelector('tbody');
        //
        //             if (tbody) {
        //                 tbody.innerHTML = '';
        //                 for (let rowIndex in tableDataArray) {
        //                     const rowData = tableDataArray[rowIndex];
        //                     const row = document.createElement('tr');
        //
        //                     for (let cellKey in rowData) {
        //                         const cell = document.createElement('th');
        //                         cell.textContent = rowData[cellKey];
        //                         row.appendChild(cell);
        //                     }
        //
        //                     tbody.appendChild(row);
        //                     tableRows.push(row);
        //                 }
        //
        //                 // tableDataArray.forEach((rowData) => {
        //                 //
        //                 //     const row = document.createElement('tr');
        //                 //
        //                 //     Object.keys(rowData).forEach((cellKey) => {
        //                 //         const cell = document.createElement('th');
        //                 //
        //                 //         console.log(cellKey)
        //                 //         cell.textContent = rowData[cellKey];
        //                 //         row.appendChild(cell);
        //                 //     });
        //                 //
        //                 //     tbody.appendChild(row);
        //                 //     tableRows.push(row);
        //                 // });
        //
        //                 updateTableDisplay(tableRows, 1, perPage, pagTableId, 0)
        //             } else {
        //                 console.error(`Table body not found in table with id '${tableId}'.`);
        //             }
        //         } else {
        //             console.error(`Table with id '${tableId}' not found.`);
        //         }
        //         setupPagination(tableId, tableDataArray.length, pagTableId, perPage, 0, tableDataArray);
        //     });
        //
        //     builderJson.dataTables.forEach((tableData) => {
        //         const tableId = tableData.id;
        //         const tableDataArray = tableData.table;
        //
        //         console.o
        //         console.log(tableData.perPage);
        //         const perPage = +tableData.perPage;
        //
        //         const tableElement = document.getElementById(tableId);
        //         let pagBlock = tableElement.closest('.build-table-wrapper').nextElementSibling;
        //         let block = tableElement.closest('.build-table-wrapper');
        //         pagTableId = pagBlock.getAttribute('id');
        //         block.setAttribute('data-perpage', perPage);
        //         let tableRows = [];
        //
        //         console.log("tableElement", tableElement, typeof tableElement)
        //
        //         if (tableElement) {
        //             const thead = tableElement.querySelector('thead');
        //             const tbody = tableElement.querySelector('tbody');
        //
        //             if (thead && tbody) {
        //                 thead.innerHTML = '';
        //                 tbody.innerHTML = '';
        //
        //                 const headerRow = document.createElement('tr');
        //                 Object.keys(tableDataArray[0]).forEach((header) => {
        //                     const th = document.createElement('th');
        //
        //                     const sortingSpan = document.createElement('span');
        //                     sortingSpan.innerHTML = '&nbsp;<i class="fa fa-sort"></i>';
        //
        //                     th.textContent = header;
        //
        //                     th.appendChild(sortingSpan);
        //
        //                     headerRow.appendChild(th);
        //                 });
        //                 thead.appendChild(headerRow);
        //
        //                 tableDataArray.forEach((rowData) => {
        //                     const row = document.createElement('tr');
        //                     Object.keys(rowData).forEach((cellKey) => {
        //                         const cell = document.createElement('th');
        //                         cell.textContent = rowData[cellKey];
        //                         row.appendChild(cell);
        //                     });
        //                     tbody.appendChild(row);
        //                     tableRows.push(row);
        //                 });
        //
        //                 updateTableDisplay(tableRows, 1, perPage, pagTableId, 0);
        //             } else {
        //                 console.error(`Table head or body not found in table with id '${tableId}'.`);
        //             }
        //         } else {
        //             console.error(`Table with id '${tableId}' not found.`);
        //         }
        //         setupPagination(tableId, tableDataArray.length, pagTableId, perPage, 0, tableDataArray);
        //     });
        //
        //     sortTable();
        // }

        if (builderJson && builderJson.textEditor && builderJson.textEditor.length) {
            let blocksText = document.querySelectorAll('.containers-text');
            if (blocksText) {
                blocksText.forEach(item => {
                    let id = item.getAttribute("id");
                    let found = false;
                    builderJson.textEditor.forEach(item2 => {
                        if (id == item2.id) {
                            item.style.color = "grey";
                            item.innerHTML = item2.text;
                            found = true;
                        }
                    });
                    if (!found) {
                        item.innerHTML = "";
                    }
                });
            }
        } else {
            let blocksText = document.querySelectorAll('.containers-text');
            if (blocksText) {
                blocksText.forEach(item => item.innerHTML = "");
            }
        }

        if (builderJson.cards && builderJson.cards.length) {
            let parentContainers = {};
            let parentContainer = document.querySelectorAll('.containers-card-wrapper');
            parentContainer = Array.from(parentContainer);

            let containerCardExists = {};

            builderJson.cards.forEach((cardData) => {
                let parentID = cardData.parentID;

                if (!parentContainers[parentID]) {
                    parentContainers[parentID] = [];
                }

                parentContainer.forEach(container => {
                    let id = container.getAttribute('id');
                    let style = container.querySelector('.containers-card').getAttribute('style');

                    if (id === parentID) {
                        let cardHTML = createCardHTML(cardData, style);
                        parentContainers[parentID].push(cardHTML);
                        containerCardExists[parentID] = true;
                    }
                });
            });

            for (let parentID in parentContainers) {
                let parentContainer = document.querySelector(`.containers-card-wrapper[id="${parentID}"]`);
                if (parentContainer) {
                    parentContainer.innerHTML = parentContainers[parentID].join('');
                }
            }

            parentContainer.forEach(container => {
                let id = container.getAttribute('id');
                if (!containerCardExists[id]) {
                    container.remove();
                }
            });
        } else {
            let blocksCards = document.querySelectorAll('.containers-card-wrapper');
            blocksCards.forEach(item => item.remove());
        }

        if (builderJson && builderJson.images && builderJson.images.length) {
            let blocksImg = document.querySelectorAll('.containers-img .image');
            if (blocksImg) {
                blocksImg.forEach(item => {
                    let id = item.getAttribute("id");
                    builderJson.images.forEach((imageBlock) => {
                        if (id == imageBlock.id) {
                            let imageBlockId = imageBlock.id;
                            item.src = imageBlock.src;

                        } else {
                            item.innerHTML = "";
                        }
                    });
                });
            }
        } else {
            let blocksImg = document.querySelectorAll('.containers-img');
            if (blocksImg) {
                blocksImg.forEach(item => item.innerHTML = "");
            }
        }
    }

    if ($('.html-block-content').length > 0) {
        $('.html-block-content').each(function () {
            $('<style></style>').append($(this).attr('data-style')).appendTo('head');
        });
    }


    const blockColumn = document.querySelectorAll('.build-column');
    const blockRow = document.querySelectorAll('.build-row1');

    blockColumn.forEach(item => {
        if (isBlockEmpty(item)) {
            item.remove();
        }
    })
    blockRow.forEach(item => {
        if (isBlockEmpty(item)) {
            item.remove();
        }
    })


});

function isBlockEmpty(element) {
    if (element.children.length > 0) {
        return false;
    }
    const textContent = element.textContent.trim();
    if (textContent.length > 0) {
        return false;
    }
    return true;
}

var columns;
var contentWidth;
var columnGap = 12;
var rowsHeight;
var rowCount = 1;
var dragclass;
var dragRow = false;
var dragColumn = false;
var dragImage = false;
var dragChart = false;
var dragTable = false;
var dragCard = false;
var cardCount = 1;
var columnCount = 1;
var borderCount = 1;
var colorBorder;
var colorText;
var marginUnits;
var paddingUnits;
var indexChart = 1;
var topEl = 0;
var right = 0;
var bottom = 0;
var left = 0;

var widthText;

// button padding
var btnPaddingTop;
var btnPaddingRight;
var btnPaddingLeft;
var btnPaddingBottom;
var btnPaddingUnit = 'px';
// var btnLineHeight = 1;
var btnFontSize = '16';
var textBtn = 'Button';

var displayRow = 'block';
var flexDirectionRow = "row";
var justifyContentRow = 'flex-start';
var alignItemRow = 'stretch';

var displayCol = "block";
var flexDirectionCol = "row";
var justifyContentCol = 'flex-start';
var alignItemCol = 'stretch';

// setings ROW and COLUMNS
$('#settings-row #content-width').on('change', function () {
    contentWidth = $(this).find(':selected').val();
    $('.build-row1.active-element').css('width', `${contentWidth}`);
    $('.build-row1.active-element').attr('data-width', `${contentWidth}`)
});

$('#settings-column #content-width').on('change', function () {
    contentWidth = $(this).find(':selected').val();
    $('.column-elem.active-element').css('width', `${contentWidth}`);
    $('.column-elem.active-element').attr('data-width', `${contentWidth}`)
});

$('#settings-row #columns-gap').on('change', function () {
    columnGap = $(this).find(':selected').val();
    $('.drop-wrapper').css('gap', `${columnGap}px`);
    $('.drop-wrapper').children().attr('data-parent-gap', `${columnGap}px`);
});

// $('#settings-column #columns-gap').on('change', function () {
//     columnGap = $(this).find(':selected').val();
//     $('.column-elem.active-element').parent().css('gap', `${columnGap}px`);
//     $('.drop-wrapper').children().first().attr('data-parent-gap', `${columnGap}px`);
// });

$('#settings-column #columns-gap').on('change', function () {
    var columnGap = $(this).val();
    $('.column-elem.active-element').parent().css('gap', `${columnGap}px`);
    $('.drop-wrapper').children().first().attr('data-parent-gap', `${columnGap}px`);
});


$('#settings-row #height').on('change', function () {
    rowsHeight = $(this).find(':selected').val();
    $('.build-row1.active-element').css('height', `${rowsHeight}`);
});

$('#settings-row .height-row').on('input', function () {
    rowsHeight = $(this).val();
    $('.build-row1.active-element').css('height', `${rowsHeight}`);
});

// $('#settings-column #height').on('change', function () {
//     rowsHeight = $(this).find(':selected').val();
//     $('.column-elem.active-element').parent().css('height', `${rowsHeight}`);
// });


// $('#settings-column .height-col').on('input', function () {
//     rowsHeight = $(this).val();
//     $('.column-elem.active-element').parent().css('height', `${rowsHeight}`);
//     $('.column-elem.active-element').css('height', `${rowsHeight}`);
//     $('.column-elem.active-element').parent().css('padding', `0px`);
// });

$('#settings-column .height-col').on('input', function () {
    var rowsHeight = $(this).val();
    $('.column-elem.active-element').parent().css('height', `auto`);
    // $('.column-elem.active-element').parent().find('.column-elem').css('height', `${rowsHeight}`);
    $('.column-elem.active-element').css('height', `${rowsHeight}`);
    $('.column-elem.active-element').parent().find('.column-elem').css('padding', '0px');
});

$('#tab2-row-style #shape-color').on('change', function () {
    let color = $(this).val();
    $('.build-row1.active-element').css('color', color);
    $('#tab2-row-style #global-color .select-title').text(color);
});

$('#tab2-column-style #shape-color').on('change', function () {
    let color = $(this).val();
    $('.column-elem.active-element').css('color', color);
    $('#tab2-column-style #global-color .select-title').text(color);
});

$('.row-display').on('click', function () {
    displayRow = $(this).val();
    $('.build-row1.active-element').css('display', `${displayRow}`);
    if (displayRow == 'flex') {
        $('.extra-block-setting').show("slow");
    } else {
        $('.extra-block-setting').hide("slow");
    }
});

$('#settings-row #row-flex-direction').on('change', function () {
    flexDirectionRow = $(this).find(':selected').val();
    $('.build-row1.active-element').css('flex-direction', `${flexDirectionRow}`);
});

$('#settings-row #row-justify-content').on('change', function () {
    justifyContentRow = $(this).find(':selected').val();
    $('.build-row1.active-element').css('justify-content', `${justifyContentRow}`);
});

$('#settings-row #row-align-items').on('change', function () {
    alignItemRow = $(this).find(':selected').val();
    $('.build-row1.active-element').css('align-items', `${alignItemRow}`);
});


$('.col-display').on('click', function () {
    displayCol = $(this).val();
    $('.column-elem.active-element').css('display', `${displayCol}`);
    if (displayCol == 'flex') {
        $('.extra-block-setting-col').show("slow");
    } else {
        $('.extra-block-setting-col').hide("slow");
    }
});

$('#settings-column #col-flex-direction').on('change', function () {
    flexDirectionCol = $(this).find(':selected').val();
    $('.column-elem.active-element').css('flex-direction', `${flexDirectionCol}`);
});

$('#settings-column #col-justify-content').on('change', function () {
    justifyContentCol = $(this).find(':selected').val();
    $('.column-elem.active-element').css('justify-content', `${justifyContentCol}`);
});

$('#settings-column #col-align-items').on('change', function () {
    alignItemCol = $(this).find(':selected').val();
    $('.column-elem.active-element').css('align-items', `${alignItemCol}`);
});

// COLUMN
$(document).on('drag', '.column-build', function (e) {
    let dropTarget = e.target;
    dragclass = dropTarget.className;
    removeActiveClass('.build-row1')
    dragColumn = true;
    dragChart = false;
    dragTable = false;
    dragCard = false;
    dragRow = false;
    dragText = false;
    dragButton = false;
    dragHTML = false;

    $('.active-element').removeClass('active-element')

});

$(document).on('dragstart', '.column-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
});

$(document).on('dragend', '.column-build', function (e) {
    columns = $('.build-column .column-elem.active-element').parent().find('.column-elem').length;
    $('.column-result').text(columns);
    if (columns > 0) {
        $('#settings-column').show();
        $('#settings-row').hide();
    }
});

// add remove columns from element
$(document).on('click', '#settings-column .column-up', function () {
    columns++;
    $('.column-elem.active-element').parent().append(`
        <div class="build-column1 column-elem block-drag" data-attr="${columns}"><span class="temp-span">Col ${columns}</span></div>
    `);

    $('.column-result').text(columns);
});

$(document).on('click', '#settings-column .column-down', function () {
    $('.active-element').parent().find('.column-elem[data-attr="' + columns + '"]').remove();
    columns--;
    if (columns <= 2) {
        columns = 2;
    }
    $('.column-result').text(columns);

});

// add remove card from element
$(document).on('click', '#settings-card .card-up', function () {
    cardCount = $('.containers-card-wrapper.active-element .containers-card').length;
    let parentID = $('.containers-card-wrapper.active-element').attr('id');
    cardCount++;
    let id = `card-${Date.now()}`;
    $('.containers-card-wrapper.active-element').append(`
        <div class="containers-card" data-attr="${cardCount}" id="${id}">
            <div class="card-content">
                 <div class="card-title">
                       title
                 </div>
                 <div class="card-text">
                      text
                 </div>
                 </div>
                    <a class="card-btn" href="">
                                        <svg width="800px" height="800px" viewBox="0 0 1024 1024" fill="#fff" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" stroke="#fff">
<g id="SVGRepo_bgCarrier" stroke-width="0"/>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>
<g id="SVGRepo_iconCarrier">
<path d="M642.174 504.594c7.99 7.241 7.897 17.58-0.334 24.782L332.62 799.945c-8.867 7.759-9.766 21.236-2.007 30.103 7.758 8.867 21.236 9.766 30.103 2.007l309.221-270.569c27.429-24 27.792-64.127 0.89-88.507L360.992 192.192c-8.73-7.912-22.221-7.248-30.133 1.482-7.912 8.73-7.248 22.222 1.482 30.134l309.833 280.786z" fill=""/>
</g>
</svg>
                 </a>
            </div>
        </div>
    `);

    $('.card-result').text(cardCount);
    // let obj = {
    //     "parentID": parentID,
    //     "id": id,
    //     "header": "",
    //     "text": "",
    //     "link": ""
    // }
    // cards.push(obj);

});

// $(document).on('click', '#settings-card .card-down', function () {
//     let item = cards.pop();
//     cards = cards.filter(card => card.id !== item.id);
//     cardCount = $('.containers-card-wrapper.active-element .containers-card').length;
//
//     $('.containers-card-wrapper.active-element').find('.containers-card[data-attr="' + cardCount + '"]').remove();
//     cardCount--;
//     if (cardCount <= 1) {
//         cardCount = 1;
//     }
//     $('.card-result').text(cardCount);
//
// });

$(document).on('click', '#settings-card .card-down', function () {
    let item = cards.pop();
    cards = cards.filter(card => card.id !== item.id);

    let activeElement = $('.containers-card-wrapper.active-element');

    let cardToRemove = activeElement.find('.containers-card[data-attr="' + cardCount + '"]');


    if (cardCount > 1) {
        if (cardToRemove.attr('data-attr')) {
            cardToRemove.remove();
        } else {
            activeElement.find('.containers-card:last').remove();
        }
    }

    cardCount = activeElement.find('.containers-card').length;

    if (cardCount <= 1) {
        cardCount = 1;
    }
    $('.card-result').text(cardCount);
});


// Click on active Element of Column
$(document).on('click', '.column-elem', function (e) {
    // removeActiveClass('.build-column2')
    // removeActiveClass('.build-column1')
    removeActiveClass('.build-row1');

    removeActiveClass('.column-elem');
    $('.disabled-btn-build').each(function () {
        $(this).removeClass('disabled-btn-build')
    })

    let gap = $('.drop-wrapper').css('gap');

    heightValue = $(this).css('height');

    $('.height-col').val(heightValue)

    $('#settings-column #columns-gap').val(parseInt(gap.toString()));

    $(this).addClass('active-element');
    borderCount = getBorderNumber($(this).css('border'))
    $(`.border-result`).text(`${borderCount}px`);
    colorBorder = $(this).css('border-color');
    columnGap = parseInt($(this).parent().css('gap'));

    var styleAttribute = $(this).attr("style");
    var heightValue = "";

    if (styleAttribute) {
        var styleProperties = styleAttribute.split(";");
        for (var i = 0; i < styleProperties.length; i++) {
            var property = styleProperties[i].trim();
            if (property.indexOf("height:") === 0) {
                heightValue = property.split(":")[1].trim();
                break;
            }
        }

        $('.height-col').val(heightValue);
    }


    // $(this).parent().attr('style', 'height: 100%');

    let cWidth = parseInt($(this).css('width'))
    let elWidth = parseInt($(this).parent().css('width'))

    $('#settings-column #content-width').val(Math.round(Math.ceil(Math.ceil(cWidth + columnGap) / elWidth * 100) / 10) * 10 + '%')
    displayCol = $(this).css('display');

    $(`#settings-column input[name='col-radio'][value='${displayCol}']`).prop("checked", true);


    if (displayCol == "flex") {
        $('.extra-block-setting-col').show("slow");
        flexDirectionCol = $(this).css('flex-direction');
        justifyContentCol = $(this).css('justify-content');
        alignItemCol = $(this).css('align-items');
    } else {
        $('.extra-block-setting-col').hide("slow");
    }
    getNumbersOfMarginOrPadding($(this).parent().css('padding'), 'padding', 'column');
    getNumbersOfMarginOrPadding($(this).parent().css('margin'), 'margin', 'column');
    $('.delete-column').removeClass('delete-btn-disabled')
    $('#settings-column').show();
    columns = $('.build-column .column-elem.active-element').parent().find('.column-elem').length;
    $('.column-result').text(columns);
    $('#settings-row').hide();

    if ($(this).css('background-image') === 'none') {
        $('.back-fit').removeClass('back-size')
        $('.back-fit').addClass('back-none')
    } else {
        $('.back-fit').addClass('back-size')
        $('.back-fit').removeClass('back-none')
    }
});

// ROW
// Click on active Element of Column
$(document).on('click', '.build-row1', function (e) {
    removeActiveClass('.build-row1')
    // removeActiveClass('.build-column2')
    // removeActiveClass('.build-column1')
    removeActiveClass('.column-elem');


    $('.disabled-btn-build').each(function () {
        $(this).removeClass('disabled-btn-build')
    })

    let gap = $('.drop-wrapper').css('gap');

    $('#settings-row #columns-gap').val(parseInt(gap.toString()));

    $(this).addClass('active-element');
    borderCount = getBorderNumber($(this).css('border'));
    colorBorder = $(this).css('border-color');
    contentWidth = $(this).attr('data-width');

    $('#settings-row #content-width').val(contentWidth ? contentWidth : '100%')


    if ($(this).css('background-image') === 'none') {
        $('.back-fit').removeClass('back-size')
        $('.back-fit').addClass('back-none')
    } else {
        $('.back-fit').addClass('back-size')
        $('.back-fit').removeClass('back-none')
    }

    $('.height-row').val($(this).css('height'));

    displayRow = $(this).css('display');
    $(`#settings-row input[name='row-radio'][value='${displayRow}']`).prop("checked", true);

    if (displayRow == "flex") {
        $('.extra-block-setting').show("slow");
        flexDirectionRow = $(this).css('flex-direction');
        justifyContentRow = $(this).css('justify-content');
        alignItemRow = $(this).css('align-items');
    } else {
        $('.extra-block-setting').hide("slow");
    }

    getNumbersOfMarginOrPadding($(this).css('padding'), 'padding', 'row');
    getNumbersOfMarginOrPadding($(this).css('margin'), 'margin', 'row');

    $(`#tab2-row-style .border-result`).text(`${borderCount}px`);
    $('.delete-row').removeClass('delete-btn-disabled')
    $('#settings-column').hide();
    $('#settings-row').show();
});

$(document).on('drag', '.row-build', function (e) {
    // dragRow = true;
    let dropTarget = e.target;
    dragclass = dropTarget.className;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')
            || targetElement.classList.contains('column-elem')
            || targetElement.classList.contains('build-main-field') || targetElement.classList.contains('build-main-field')
            || targetElement.classList.contains('drop-wrapper') || targetElement.classList.contains('temp-title')) {
            dragRow = true;
        } else {
            dragRow = false;
        }
    } else {
        dragRow = true;
    }

});

$(document).on('dragstart', '.row-build', function (e) {
    // e.dataTransfer.setDragImage(e.target, 0, 0);
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }

    let dropTarget = e.target;
    dragclass = dropTarget.className;
    dragChart = false;
    dragTable = false;
    dragCard = false;
    dragText = false;
    dragButton = false;
    dragColumn = false;
    dragHTML = false;

});

$(document).on('dragend', '.row-build', function (e) {
    $('.block-drag.active-element').css('height', '300px');
});

$(document).on('dragover', '.block-drag', function (e) {
    e.preventDefault();
});

function deleteElementFromJson(elements, arr) {
    elements.each(function () {
        let id = $(this).attr('id');
        arr = arr.filter(item => item.id !== id);
    });
    return arr;
}

function getAllElementsInBlock(classElem) {
    var buildTableElementsTable = classElem.find('.build-table-wrapper .build-table');
    builderJson.dataTables = builderJson.dataTables ? deleteElementFromJson(buildTableElementsTable, builderJson.dataTables) : [];
    var buildTableElementsCharts = classElem.find('.isResizable active-element canvas');
    builderJson.dataCharts = builderJson.dataCharts ? deleteElementFromJson(buildTableElementsCharts, builderJson.dataCharts) : [];

    var buildTableElementsCards = classElem.find('.containers-card');
    builderJson.cards = builderJson.cards ? deleteElementFromJson(buildTableElementsCards, builderJson.cards) : [];
    var buildTableElementsText = classElem.find('.containers-text');
    builderJson.textEditor = builderJson.textEditor ? deleteElementFromJson(buildTableElementsText, builderJson.textEditor) : [];
    var buildTableElementsImgs = classElem.find('.imageWrapper .image');
    builderJson.images = builderJson.images ? deleteElementFromJson(buildTableElementsImgs, builderJson.images) : [];
}

// delete Row
$(document).on('click', '.delete-row', function () {
    getAllElementsInBlock($('.build-row1.active-element'))

    $('.build-row1.active-element').remove();
    $('.build-row1').each(function () {
        if (!$(this).hasClass('active-element')) {
            $('.delete-row').addClass('delete-btn-disabled');
        } else {
            $('.delete-row').removeClass('delete-btn-disabled');
        }
    });
    if ($('.build-row1').length == 0) {
        $('#settings-row').hide();
        $('#elements-block .btn-build').addClass('disabled-btn-build');
    }
    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
});

// delete Column
$(document).on('click', '.delete-column', function () {
    getAllElementsInBlock($('.column-elem.active-element').parent())

    $('.column-elem.active-element').parent().remove();
    $('.column-elem').each(function () {
        if (!$(this).hasClass('active-element')) {
            $('.delete-column').addClass('delete-btn-disabled');
        } else {
            $('.delete-column').removeClass('delete-btn-disabled');
        }
    });
    if ($('.column-elem').length == 0) {
        $('#settings-column').hide();
        $('#elements-block .btn-build').addClass('disabled-btn-build');
    }
    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
});

$(document).on('click', '.delete-card', function () {
    $('.containers-card.active-element').remove();

    if ($('.containers-card-wrapper.active-element .containers-card').length == 0) {
        let item = cards.pop();
        cards = cards.filter(card => card.id !== item.id)
        $('.containers-card-wrapper.active-element').remove();
    }

    let item = cards.pop();
    cards = cards.filter(card =>
        card.id !== item.id)
})

// parent field for dragable elements
$(document).on('dragover', '.drop-wrapper', function (e) {
    e.preventDefault();
});

$(document).on('dragover', '.build-main-field', function (e) {
    e.preventDefault();
});

$(document).on('dragenter', '.build-main-field', function (e) {
    e.preventDefault();
    removeActiveClass('.build-row1')
    removeActiveClass('.build-column2')
    removeActiveClass('.build-column1')
});

$(document).on('drop', '.build-main-field', function (e) {
    e.preventDefault();
    if (dragclass) {
        if (dragclass.includes('row-build')) {
            dropRow();
        } else if (dragclass.includes('column-build')) {
            dropColumn();
        }
    }
});

// CARD ELEMENT
$(document).on('dragstart', '.card-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
    dragRow = false;
    dragColumn = false;
    dragImage = false;
    dragChart = false;
    dragButton = false;
    dragText = false;
    dragTable = false;
    dragHTML = false;
})

$(document).on('drag', '.card-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragButton = false;
    dragText = false;
    dragTable = false;
    dragHTML = false;
    dragColumn = false;
    dragRow = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragCard = true;
            // $('#settings-button').show();
        } else {
            dragCard = false;
        }
    } else {
        dragCard = true;
    }
});

$(document).on('dragend', '.card-build', function (e) {
    e.preventDefault();
    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragCard = true;
            $('#settings-card').show();
            getHeightElements();
        } else {
            dragCard = false;
        }
    } else {
        dragCard = true;
        $('#settings-card').show();
        getHeightElements();
    }

})

// CHART Element

$(document).on('dragstart', '.chart-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
})

$(document).on('drag', '.chart-build', function (e) {
    dragImage = false;
    dragChart = true;
    dragHTML = false;
    dragButton = false;
    dragText = false;
    dragTable = false;
    dragCard = false;
    dragColumn = false;
    dragRow = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragChart = true;
            // $('#settings-chart').show();
        } else {
            dragChart = false;
        }
    } else {
        dragChart = true;
    }
});

$(document).on('dragend', '.chart-build', function (e) {
    e.preventDefault();
    // $('#settings-chart').show();
    $('#settings-image').hide();
    $('#settings-html').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-button').hide();
    dragImage = false;
    dragTable = false;
    dragCard = false;
    dragChart = true;
    dragColumn = false;
    dragRow = false;
    dragButton = false;
    dragText = false;
    dragHTML = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }
    if (!targetElement.classList.contains('block-drag') && hasBlockDragParent == true) {
        dragChart = true;
        $('#settings-chart').show();
    }
    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragChart = true;
            $('#settings-chart').show();
            getHeightElements()
        } else {
            dragChart = false;
        }
    } else {
        dragChart = true;
        $('#settings-chart').show();
        getHeightElements();
    }
})


// HTML Element
var dragHTML = false;
$(document).on('dragstart', '.html-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragTable = false;
    dragHTML = true;
    dragCard = false;
    dragRow = false;
    dragColumn = false;
})

$(document).on('drag', '.html-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragTable = false;
    dragCard = false;
    dragRow = false;
    dragColumn = false;
    // dragHTML = true;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragHTML = true;
            // $('#settings-text').show();
        } else {
            dragHTML = false;
        }
    } else {
        dragHTML = true;
    }
});

$(document).on('dragend', '.html-build', function (e) {
    e.preventDefault();
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragTable = false;
    dragCard = false;
    dragColumn = false;
    dragRow = false;
    // dragHTML = true;
    $('.block-drag.active-element .temp-span').remove();
    $('#html-code-input').val('');
    $('#css-code-input').val('');
    $('.save-btn-html').addClass('html-btn-hidden');
    $('.apply-btn-html').removeClass('html-btn-hidden');
    cssCode = "";

    // $('#settings-html').show();
    $('#settings-image').hide();
    $('#settings-button').hide();
    $('#settings-card').hide();
    $('#settings-text').hide();

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        dragHTML = true;
        $('#settings-html').show();
        // getHeightElements()
    } else {
        dragHTML = false;
    }
})

// IMAGE Element
$(document).on('dragstart', '.image-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
    dragImage = true;

    dragRow = false;
    dragColumn = false;
    dragChart = false;
    dragTable = false;
    dragCard = false;
    dragButton = false;
    dragText = false;
    dragHTML = false;

})

$(document).on('drag', '.image-build', function (e) {
    dragImage = true;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragHTML = false;
    dragTable = false;
    dragCard = false;
    dragColumn = false;
    dragRow = false;

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    // if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
    //     dragImage = true;
    //     // $('#settings-text').show();
    // } else {
    //     dragImage = false;
    // }
});

$(document).on('dragend', '.image-build', function (e) {
    // $('#settings-image').show();
    e.preventDefault();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-table').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-card').hide();


    $('.imageWrapper').each(function () {
        $(this).removeClass('active-element');
    });
    $('#settings-image').show();

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'

    let parentElement = targetElement;
    let hasBlockDragParent = false;


    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        $('#settings-image').show();
        dragImage = true;
        getHeightElements()
    } else {
        $('#settings-image').hide();
        dragImage = false;
    }
    dragImage = false;

    // imgObj.push({
    //     'id': $('.imageWrapper img').attr('id'),
    //     'src': ''
    // })

})

// TEXT Element
var dragText = false;
$(document).on('dragstart', '.text-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
    dragRow = false;
    dragColumn = false;
    dragButton = false;
    dragImage = false;
    dragChart = false;
    dragTable = false;
    dragText = true;
    dragCard = false;
    dragHTML = false;
})

$(document).on('drag', '.text-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragButton = false;
    dragTable = false;
    dragHTML = false;
    dragCard = false;
    dragColumn = false;
    dragHTML = false;
    dragRow = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'

    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }
    // if (!navigator.userAgent.includes("Firefox")) {
    //     if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
    //         dragText = true;
    //       // $('#settings-text').show();
    //     } else {
    //         dragText = false;
    //     }
    // } else {
    //     dragText = true;
    // }
});

$(document).on('dragend', '.text-build', function (e) {
    e.preventDefault();
    $('#settings-image').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-table').hide();
    $('#settings-card').hide();
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragText = true;
            $('#settings-text').show();
            // getHeightElements()
        } else {
            dragText = false;
        }
    } else {
        dragText = true;
    }

})

// BUTTON Element
var dragButton = false;
$(document).on('dragstart', '.button-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
    dragRow = false;
    dragColumn = false;
    dragCard = false;
    dragTable = false;
    dragText = false;
    dragImage = false;
    dragChart = false;
    dragHTML = false;
})

$(document).on('drag', '.button-build', function (e) {
    dragImage = false;
    dragChart = false;
    dragText = false;
    dragTable = false;
    dragCard = false;
    dragColumn = false;
    dragHTML = false;
    dragRow = false;
    // dragButton = true;
    dragHTML = false;
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragButton = true;
            // $('#settings-button').show();
        } else {
            dragButton = false;
        }
    } else {
        dragButton = true;
        $('#settings-button').show();
    }
});

$(document).on('dragend', '.button-build', function (e) {
    e.preventDefault();
    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-html').hide();
    $('#settings-card').hide();
    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragButton = true;
            $('#settings-button').show();
            getHeightElements()
        } else {
            dragButton = false;
        }
    } else {
        dragButton = true;
        $('#settings-button').show();
        getHeightElements()
    }

})

// Table Element
$(document).on('dragstart', '.table-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
    $('#settings-image').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-chart').hide();
    $('#settings-text').hide();
    $('#settings-table').hide();
    $('#settings-card').hide();
    dragRow = false;
    dragColumn = false;
    dragChart = false;
    dragTable = false;
    dragCard = false;
    dragHTML = false;
    dragButton = false;
    dragText = false;
})

$(document).on('drag', '.table-build', function (e) {
    // dragImage = true;
    dragChart = false;
    dragText = false;
    dragButton = false;
    dragHTML = false;
    dragImage = false;
    dragCard = false;

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    let parentElement = targetElement;
    let hasBlockDragParent = false;

    while (parentElement !== null) {
        if (parentElement.classList.contains('block-drag')) {
            hasBlockDragParent = true;
            break;
        }
        parentElement = parentElement.parentElement;
    }

    // Check if the target element is '.block-drag'
    if (!navigator.userAgent.includes("Firefox")) {
        if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
            dragTable = true;
            $('#settings-table').show();

        } else {
            dragTable = false;
        }
    } else {
        dragTable = true;
        $('#settings-table').show();
    }
});

$(document).on('dragend', '.table-build', function (e) {
    var dt = e.originalEvent.dataTransfer;
    if (dt) {
        dt.setData('text', 'Data to drag');
    }
    $('#settings-image').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-card').hide();

    const targetElement = document.elementFromPoint(e.clientX, e.clientY);
    // Check if the target element is '.block-drag'
    if (targetElement.classList.contains('block-drag') || targetElement.classList.contains('temp-span')) {
        $('#settings-table').show();
        getHeightElements()
    }
})

$(document).on('drop', '.block-drag', function (e) {
    if (dragHTML == true) {
        let htmlId = 'html-' + Math.random().toString(16).slice(2);
        $('.block-drag').children().removeClass('active-element');
        let html = `<div class="html-block-content active-element" id="${htmlId}">
                       HTML code here
                   </div>`;
        $(this).append(html);
        $('.block-drag.active-element .temp-span').remove();

        dragHTML = false;
    }

    if (dragText == true) {
        let textId = 'text-' + Math.random().toString(16).slice(2);
        $('.editor').text('text');
        $('.block-drag').children().removeClass('active-element');
        let text = `<div class="containers-text active-element" style="font-size: 16px; left: 1%; top: 1%" id="${textId}">
                       text
                   </div>`;
        $(this).append(text);
        $('.block-drag.active-element .temp-span').remove();
        $('.toolbar-text #size').val(`${Math.floor(parseInt($('.containers-text.active-element').css('font-size')))}`).prop('selected', true);
        $('.sp-preview-inner').attr('style', "background-color: rgb(0, 0, 0)");
        $('.toolbar-text #fonts').val('Arial').prop('selected', true);
        dragText = false;
        textLeftCount = 1;
        textTopCount = 1;
    }
    if (dragChart == true) {
        $('.block-drag').children().removeClass('active-element');
        indexChart++;

        $('.settings-chart').show();
        let chartId = 'myChart-' + Date.now();
        let count = indexChart + 1;

        let chart = `<div class="isResizable" style="height: max-content">
<div class="select-container" id="select-${chartId}">
<label>Options</label>
<select>

</select>
</div>
      <div class="chart-container" index="${count}" style="position: relative;">
        <canvas id="${chartId}" class="active-element" style="width: 100%;height: 100%"></canvas>
      </div></div>`;
        $(this).append(chart);
        $('.block-drag.active-element .temp-span').remove();

        dragChart = false;

        var ctx = document.getElementById(chartId).getContext('2d');
        createChart(ctx, chartId);

        let chartContainer = $('.isResizable:last')[0];

        $('.isResizable:last canvas.active-element').click();

        dragChart = false;
    }
    if (dragButton == true) {
        let btnId = 'button-' + Math.random().toString(16).slice(2);
        $('.block-drag').children().removeClass('active-element');

        let btn = `<div class="containers-button active-element">
                       <input type="button" class="button-btn" value="Button" id="${btnId}">
                   </div>`;
        $(this).append(btn);
        $('.block-drag.active-element .temp-span').remove();

        dragButton = false;
        // $(".containers-button").resizable({
        //     containment: ".block-drag",
        // });
    }

    if (dragTable == true) {
        $('.block-drag').children().removeClass('active-element');
        let tableId = 'table-' + Math.random().toString(16).slice(2);
        var tableBlockContent =
            $(`<div class="build-table-container">
<div class="select-container pb-2" id="select-${tableId}">
<label>Options</label>
<select>

</select>
</div>
<div class="build-table-wrapper active-element" data-perpage="5">
        <table class="build-table" id="${tableId}">
        <thead>
        <tr>
            <th><span contenteditable="true">&nbsp; Header 1</span>&nbsp; <i class="fa fa-sort fa-lg "></i></th>
            <th><span contenteditable="true">&nbsp; Header 2</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
            <th><span contenteditable="true">&nbsp; Header 3</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
            <th><span contenteditable="true">&nbsp; Header 4</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
            <th><span contenteditable="true">&nbsp; Header 5</span>&nbsp; <i class="fa fa-sort fa-lg"></i></th>
        </tr>
        </thead>
<tbody>
    <tr>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
    </tr>
    <tr>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
    </tr>
    <tr>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
        <th contenteditable="true"></th>
    </tr>
</tbody>
    </table>
</div>
  <div class="ydc-control-table-block" id="p-${tableId}" data-table-id="${tableId}">
        <div class="ydc-rows-count"></div>
        <div class="ydc-pagination-block">
          <ul class="ydc-pagination"></ul>
        </div>
      </div></div>`);
        $('.block-drag.active-element .temp-span').remove();
        $('.block-drag.active-element').append(tableBlockContent);

        dragTable = false;

        $('#per-page-table').val(5);

        sortTable()
    }

    if (dragImage == true) {
        let imgId = 'img-' + Date.now();
        let img = `<div class="containers-img">
      <div class="imageWrapper active-element">
        <img class="image" src="/img/add-img.jpg" id="${imgId}">
      </div>
    </div>`;
        $('.block-drag.active-element .temp-span').remove();

        $(this).append(img);

        dragImage = false;
        dragChart = false;
        dragTable = false;
        dragCard = false;
    }

    if (dragCard == true) {
        $('.block-drag').children().removeClass('active-element');

        let id = `card-${Math.random().toString(16).slice(2)}`;
        let parentID = `cardBlock-${Date.now()}-1`;
        cards = [{
            "parentID": parentID,
            "id": id,
            "header": "",
            "text": "",
            "link": "",
        }]
        let card = `<div class="containers-card-wrapper active-element" id="${parentID}">
                       <div class="containers-card active-element" id="${id}">
            <div class="card-content">
                 <div class="card-title">
                       title
                 </div>
                 <div class="card-text">
                      text
                 </div>
                 </div>
                    <a class="card-btn" href="">
                    <svg width="800px" height="800px" viewBox="0 0 1024 1024" fill="#fff" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" stroke="#fff">
<g id="SVGRepo_bgCarrier" stroke-width="0"/>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"/>
<g id="SVGRepo_iconCarrier">
<path d="M642.174 504.594c7.99 7.241 7.897 17.58-0.334 24.782L332.62 799.945c-8.867 7.759-9.766 21.236-2.007 30.103 7.758 8.867 21.236 9.766 30.103 2.007l309.221-270.569c27.429-24 27.792-64.127 0.89-88.507L360.992 192.192c-8.73-7.912-22.221-7.248-30.133 1.482-7.912 8.73-7.248 22.222 1.482 30.134l309.833 280.786z" fill=""/>
</g>
</svg>
                 </a>
            </div></div>`;
        $(this).append(card);
        $('.block-drag.active-element .temp-span').remove();
        dragCard = false;
    }
});

$(document).on('click', '.containers-card', function (e) {
    e.preventDefault();
    e.stopPropagation();
    removeActiveClassElement($(this))
    $(this).parent().addClass('active-element');

    $('.card-result').text(`${$('.containers-card-wrapper.active-element .containers-card').length}`);


    let width = $(this).css('width');
    let height = $(this).css('height');
    let gap = $('.containers-card-wrapper.active-element').css('gap');

    let infoId = $(this).attr('id');

    let parentId = $(this).parent().attr('id');


    $('.info-id-text').text(`ID: ${infoId}`);
    $('.info-id-parent-block').text(`ParentID: ${parentId}`);

    let flexDirection = $('.containers-card-wrapper.active-element').css('flex-direction');

    $(`#settings-card #card-flex-direction option[value=${flexDirection}]`).prop('selected', true);

    $('#settings-card .width-card').val(width);
    $('#settings-card .height-card').val(height)
    $('#settings-card .gap-card').val(gap);

    $('#settings-image').hide();
    $('#settings-table').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-card').show();

    $('.header-card').val(`${$(this).find('.card-title').text().trim()}`);
    $('.text-card').val(`${$(this).find('.card-text').text().trim()}`);
    $('.link-card').val(`${$(this).find('.card-btn').attr('href').trim()}`);

    $('.save-card-info').text('Save');
})

// $(document).on('click', '.containers-card', function (e) {
//     e.preventDefault();
//     let infoId = $(this).attr('id');
//     console.log($(this))
//     $('.info-id-text').text(`ID: ${infoId}`);
//     let parentId = $('.containers-card-wrapper.active-element').attr('id');
//     $('.info-id-parent-block').text(`ParentID: ${parentId}`);
//     let colors = $('.containers-card.active-element .card-btn').css('background-image');
//
//     let colorValues = colors.match(/rgba?\([^)]+\)/g);
//
//     if (colorValues && colorValues.length >= 2) {
//         $('#shape-color-overlay1').val(rgbToHexColorCard(colorValues[0]));
//         $('#shape-color-overlay2').val(rgbToHexColorCard(colorValues[1]));
//     }
// })

$(document).on('click', '.containers-card .card-btn', function (e) {
    e.preventDefault();

    let infoId = $(this).closest('.containers-card').attr('id');

    let parentId = $('.containers-card-wrapper.active-element').attr('id');

    $('.info-id-text').text(`ID: ${infoId}`);
    $('.info-id-parent-block').text(`ParentID: ${parentId}`);

    let colors = $(this).css('background-image');
    let colorValues = colors.match(/rgba?\([^)]+\)/g);

    if (colorValues && colorValues.length >= 2) {
        $('#shape-color-overlay1').val(rgbToHexColorCard(colorValues[0]));
        $('#shape-color-overlay2').val(rgbToHexColorCard(colorValues[1]));
    }

    window.open($(this).attr('href'), '_blank');
});


function rgbToHexColorCard(rgb) {
    let values = rgb.match(/\d+/g);
    if (values && values.length === 3) {
        return '#' + values.map(val => {
            let hex = parseInt(val).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        }).join('');
    }
    return '';
}

$(document).on('click', '.containers-card-wrapper', function (e) {
    e.preventDefault();
    removeActiveClassElement($(this));
    let infoId = $(this).attr('id');
    $('.info-id-text').text(`ID: ${infoId}`);
    let parentId = $('.containers-card-wrapper.active-element').attr('id');
    $('.info-id-parent-block').text(`ParentID: ${parentId}`);

    $(this).parent().addClass('active-element');
    $('.card-result').text(`${$(this).find('.containers-card').length}`);
    cardCount = $(this).find('.containers-card').length;

    let width = $(this).find('.containers-card').css('width');
    let height = $(this).find('.containers-card').css('height');
    let gap = $('.containers-card-wrapper.active-element').css('column-gap');
    let flexDirection = $('.containers-card-wrapper.active-element').css('flex-direction');

    $(`#settings-card #card-flex-direction option[value=${flexDirection}]`).prop('selected', true);

    $('#settings-card .width-card').val(width);
    $('#settings-card .height-card').val(height)
    $('#settings-card .gpa-card').val(gap);

    $('#settings-image').hide();
    $('#settings-table').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-card').show();
})

$(document).on('click', '.containers-button', function () {
    removeActiveClassElement($(this))
    $(this).parent().addClass('active-element');

    buttonLeftCount = Math.floor(parseInt($(this).css('left')) / parseInt($(this).parent().css('width')) * 100);
    buttonTopCount = Math.floor(parseInt($(this).css('top')) / parseInt($(this).parent().css('height')) * 100);
    $('.left-button-result').text(buttonLeftCount + '%');
    $('.top-button-result').text(buttonTopCount + '%');

    let arrBorder = $(this).find('.button-btn').css('border').split(' ');
    let borderButtonWidth = Math.ceil(parseInt(arrBorder[0]));
    borderButtonRadiusCount = Math.ceil(parseInt($(this).find('.button-btn').css('border-radius')));
    $('#settings-button .border-result').text(`${borderButtonWidth}px`);
    borderCount = borderButtonWidth;


    $('#settings-button .border-radius-btn-result').text(borderButtonRadiusCount);

    colorBorder = $(this).find('.button-btn').css('border-color');
    $('#settings-button #shape-color-border').val(`${rgbToHex(colorBorder)}`);

    colorText = $(this).find('.button-btn').css('color');
    $('#settings-button #shape-color-btn').val(`${rgbToHex(colorText)}`);

    let colorBack = $(this).find('.button-btn').css('background-color');
    $('#settings-button #shape-color-back').val(`${rgbToHex(colorBack)}`);


    btnPaddingTop = parseInt($(this).find('.button-btn').css('padding-top'));
    $(`#tab2-button-style #padding-top`).val(btnPaddingTop);
    btnPaddingRight = parseInt($(this).find('.button-btn').css('padding-right'));
    $(`#tab2-button-style #padding-right`).val(btnPaddingRight);
    btnPaddingLeft = parseInt($(this).find('.button-btn').css('padding-left'));
    $(`#tab2-button-style #padding-left`).val(btnPaddingLeft);
    btnPaddingBottom = parseInt($(this).find('.button-btn').css('padding-bottom'));
    $(`#tab2-button-style #padding-bottom`).val(btnPaddingBottom);


    btnFontSize = $(this).find('.button-btn').css('font-size');
    $(`#tab2-button-style .font-size-input-btn`).text(btnFontSize);

    textBtn = $(this).find('.button-btn').val();
    $(`#tab1-button-layout .text-btn-input`).val(textBtn);

    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').show();
    $('#settings-card').hide();

});

$(document).on('click', '.containers-text', function () {
    removeActiveClassElement($(this));
    let infoId = $(this).attr('id');
    $('.info-id-text').text(`ID: ${infoId}`);

    textLeftCount = Math.floor(parseInt($(this).css('left')) / parseInt($(this).parent().css('width')) * 100);
    textTopCount = Math.floor(parseInt($(this).css('top')) / parseInt($(this).parent().css('height')) * 100) + 1;

    let width = $(this).css('width');
    let border = $(this).css('border');
    let borderRadius = $(this).css('border-radius')
    $('.border-result').text(`${border.split(' ')[0]}`)
    $('.width-text').val(width);
    $('.border-radius-text-result').text(parseInt(borderRadius))
    var newStyles = 'border-radius:' + borderRadius + '; border:' + border + '; width:' + width + '; font-size: 16px; left: ' + textLeftCount + '% !important; top: ' + textTopCount + '%;';
    if ((parseInt($(this).css('margin-left')) >= 20) && (parseInt($(this).css('margin-right')) >= 20)) {
        newStyles += ' margin-left: auto; margin-right: auto;';
        // $('.containers-text.active-element').css('margin-left', 'auto');
        // $('.containers-text.active-element').css('margin-right', 'auto');
    }

    $('.left-texteditor-result').text(textLeftCount + '%');
    $('.top-texteditor-result').text(textTopCount + '%');

    // var currentStyles = $(this).attr('style') || '';


    var currentBackgroundColor = $(this).css('background-color');

    if (currentBackgroundColor) {
        newStyles += ' background-color: ' + currentBackgroundColor + ';';
    }

    // var combinedStyles = currentStyles + newStyles;

    $(this).attr('style', newStyles);

    let fontColor = $(this).find('font').last().attr('color');
    let fontFace = $(this).find('font').last().attr('face');

    if (fontColor) {
        $('.sp-preview-inner').attr('style', `background-color: ${fontColor}`);
    } else {
        $('.sp-preview-inner').attr('style', `background-color: #fff`);
    }

    if (fontFace) {
        $('.toolbar-text #fonts').val(fontFace).prop('selected', true);
    } else {
        $('.toolbar-text #fonts').val('Arial').prop('selected', true);
    }

    if ($(this).css('margin').length > 4) {
        $('#text-center').prop('checked', true);
    } else {
        $('#text-center').prop('checked', false);
    }

    if (!$(this).hasClass('active-element')) {
        $('.active-element').removeClass('active-element');
        $(this).addClass('active-element');
        let draggableContainer = $(this).parent();
        var parentWidth = draggableContainer.width();
        var elementWidth = $(this).width();
        var widthPercentage = (elementWidth / parentWidth) * 100;
        $('#tab2-text-style .width-text').val(Math.floor(widthPercentage) + '%');
    }

    $('.editor').html($(this).html());
    $('#settings-image').hide();
    $('#settings-text').show();
    $('#settings-chart').hide();
    $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-card').hide();
});

$(document).on('click', '.html-block-content', function () {

    removeActiveClassElement($(this));
    // $(".html-block-content").draggable({ disabled: true });
    // let draggableContainer = $(this).parent();
    // $(this).draggable({
    //     disabled: false,
    //     containment: draggableContainer,
    //     scroll: false
    // });
    // $(".html-block-content").each( function(){
    // $(this).draggable({ disabled: true }
    // });
    // $(this).draggable({
    //     disabled: false,
    //     containment: '.active-element',
    //     scroll: false
    // });
    $('#settings-image').hide();
    $('#settings-text').hide();
    // $('#settings-chart').hide();
    $('#settings-html').show();
    $('#settings-button').hide();
    $('#settings-card').hide();

    $('.delete-html').removeClass('html-btn-hidden');
    // $('.html-block-content').removeClass('active-element');
    // $(this).addClass('active-element');

    htmlCode = $(this).html();
    cssCode = $(this).attr('data-style');

    $('#html-code-input').val(htmlCode);
    $('#css-code-input').val(cssCode);
    $('.save-btn-html').removeClass('html-btn-hidden');
    $('.apply-btn-html').addClass('html-btn-hidden');

    $('.advanced-html-block').removeClass('style-hidden');
})


$(document).on('click', '.chart-container.active-element', function () {
    $('#settings-chart').show();
});

$(document).on('click', '.isResizable', function () {
    removeActiveClassElement($(this));
    $(this).find('canvas').addClass('active-element');
    let infoId = $(this).find('canvas').attr('id')
    $('.info-id-text').text(`ID: ${infoId}`);

    $(this).addClass('active-element');
    chartLeftCount = Math.floor(parseInt($(this).css('left')) / parseInt($(this).parent().css('width')) * 100);
    chartTopCount = Math.floor(parseInt($(this).css('top')) / parseInt($(this).parent().css('height')) * 100);

    $('.left-chart-result').text(chartLeftCount + '%');
    $('.top-chart-result').text(chartTopCount + '%');


    chartWidthCount = Math.floor(parseInt($(this).css('width')) / parseInt($(this).parent().css('width')) * 100);

    $('.chart-width-result').text(chartWidthCount + '%');

    if (chartWidthCount == 100) {
        $('#full-width').prop('checked', true);
    } else {
        $('#full-width').prop('checked', false);
    }

    let border = Math.ceil(+$(this).css('border').split(' ')[0].split('px')[0]);
    $('.border-chart-result').text(`${border}px`);
    borderCount = border;
    $('.border-radius-chart-result').text(parseInt($(this).css('border-radius')))


    let bool = $(this).find('canvas').attr('data-datasets-labels') == "true";
    $('#show-datasets').prop('checked', bool);

    $('.label-show-datasets').text('Show datasets title:');

    let textColor = $('.isResizable.active-element .select-container').css('color');
    $('#shape-color-select-text').val(rgbToHex(textColor));

    let horPosition = $('.isResizable.active-element .select-container').attr('data-hor-pos');
    $('#hor-select-pos-chart').val(horPosition);

    var verPosition = $('.isResizable.active-element .select-container').attr('data-ver-pos');
    $('#vertical-select-pos-chart').val(verPosition);

    $('#settings-image').hide();
    $('#settings-text').hide();
    $('#settings-chart').show();
    $('#settings-table').hide();
    // $('#settings-html').hide();
    $('#settings-button').hide();
    $('#settings-card').hide();
});

$(document).on('click', '.imageWrapper, .img-error-message', function (e) {
    removeActiveClassElement($(this))
    e.stopPropagation();

    let infoId = $(this).find('img').attr('id');
    $('.info-id-text').text(`ID: ${infoId}`);

    if (unitWidthHeight == "px") {
        widthImgSize = parseInt($(this).parent().css('width'));
        heightImgSize = parseInt($(this).parent().css('height'));
    } else {
        widthImgSize = Math.floor(parseInt($(this).parent().css('width'))
            / parseInt($(this).parent().parent().css('width')) * 100);

        heightImgSize = Math.floor(parseInt($(this).parent().css('height'))
            / parseInt($(this).parent().parent().css('height')) * 100);
    }

    $(`#settings-image .width-img-result`).text(`${widthImgSize}${unitWidthHeight}`);
    $(`#settings-image .height-img-result`).text(`${heightImgSize}${unitWidthHeight}`);
    //
    // var $wrapper = $(e.target).closest('.imageWrapper');
    // $('.imageWrapper').removeClass('active-element');
    // $wrapper.addClass('active-element');


    var $wrapper = $(e.target).closest('.imageWrapper') || $(e.target).hasClass('imageWrapper');
    //  $('.imageWrapper').removeClass('active-element');
    $wrapper.addClass('active-element');


    // makeImageDraggable();
    $('#settings-image').show();
    $('#settings-html').hide();
    $('#settings-text').hide();
    $('#settings-chart').hide();
    $('#settings-table').hide();
    $('#settings-button').hide();
    $('#settings-card').hide();

    leftImgCount = Math.round(parseInt($(this).parent().css('left'))
        / parseInt($(this).parent().parent().css('width')) * 100);
    $(`#settings-image .left-img-result`).text(`${leftImgCount}%`);

    topImgCount = Math.round(parseInt($(this).parent().css('top'))
        / parseInt($(this).parent().parent().css('width')) * 100);
    $(`#settings-image .top-img-result`).text(`${topImgCount}%`);

    if ($(this).parent().css('margin').length > 4) {
        $('#img-center').prop('checked', true);
        $(`#settings-image .left-img-result`).text(`0%`);
    } else {
        $('#img-center').prop('checked', false);
    }
})

$(document).on('click', '.build-main-field', function (event) {
    var clickedElement = $(event.target);

    if (clickedElement.hasClass('block-drag') || clickedElement.hasClass('temp-span')
        || clickedElement.hasClass('column-elem')) {

        $('.block-drag').each(function () {
            if ($('canvas').length > 0) {
                $('canvas').removeClass('active-element');
            }
            $('#settings-table').hide();
            $('#settings-image').hide();
            $('#settings-html').hide();
            $('#settings-text').hide();
            $('#settings-chart').hide();
            $('#settings-button').hide();
            $('#settings-card').hide();

        });

        $('.column-elem').each(function () {
            $(this).children().removeAttr("draggable")
            $(this).children().removeClass('active-element');
            if ($('canvas').length > 0) {
                $('canvas').removeClass('active-element');
                $('canvas').attr('draggable', false);
            }
        });

    }

    if (!$(event.target).hasClass('image')) {
        $('.imageWrapper').removeClass('active-element');
    } else if (!$(event.target).hasClass('chart-container')) {
        $('.chart-container canvas').removeClass('active-element');
        $('.isResizable').removeClass('active-element');
    } else if (!$(event.target).hasClass('containers-button')) {
        $('containers-button').removeClass('active-element');
    } else if (!$(event.target).hasClass('containers-text')) {
        $('containers-text').removeClass('active-element');
    } else {
        $(this).addClass('active-element');
    }

    $('.build-main-field').removeClass('active-element');
});


$(document).on('dragover', '.block-drag', function (e) {
    e.preventDefault();
    $(this).addClass('active-element');
    if (dragRow == true || dragColumn == true) {
        $('.active-element').removeClass('active-element');
    }
})

$(document).on('dragleave', '.block-drag', function (e) {
    e.preventDefault();
    $(this).removeClass('active-element');

})

$(document).on('drop', '.block-drag', function (e) {
    e.preventDefault();
    $('.block-drag').each(function () {
        $(this).removeClass('active-element');
    })
    $(this).addClass('active-element');
})


// OBJECT FIT STYLE BACKGROUND IMAGE
var objectFit = $(".object-fit:checked").val();
$(document).on('click', '.object-fit input', function () {
    objectFit = $(this).val();
});


var countBlock = 1;
var htmlCode;
var cssCode;

$(document).on('click', '.apply-btn-html', function () {
    applyStyles();
    dragRow = false;
    dragColumn = false;
    $('.block-drag').each(function () {
        if ($(this).hasClass('active-element')) {
            $(this).find('.temp-span').remove();
            htmlCode = $('#html-code-input').val();
            cssCode = $('#css-code-input').val();
            $('.html-block-content').attr('data-style', cssCode);
            let blockClass = generateBlockClass();

            $('.html-block-content').attr('data-style', cssCode)
            $('.html-block-content').html(htmlCode);
            if (htmlCode.includes('isResizable')) {
                $('.isResizable:last').click();
            }
        }
    });
});

$(document).on('click', '.save-btn-html', function () {
    applyStyles();
    htmlCode = $('#html-code-input').val();
    cssCode = $('#css-code-input').val();
    $('.html-block-content.active-element').text('');
    $('.html-block-content.active-element').html(htmlCode);
    $('.html-block-content.active-element').attr('data-style', cssCode);

})

// $(document).on('click', '.html-block-content', function () {
//     $('.delete-html').removeClass('html-btn-hidden');
//     $('.html-block-content').removeClass('active-element');
//     $(this).addClass('active-element');
//     $('#settings-html').show();
//
//     htmlCode = $(this).html();
//     cssCode = $(this).attr('data-style');
//
//     $('#html-code-input').val(htmlCode);
//     $('#css-code-input').val(cssCode);
//     $('.save-btn-html').removeClass('html-btn-hidden');
//     $('.apply-btn-html').addClass('html-btn-hidden');
// });

$('.advanced-html-block').on('click', function () {
    $('.box').removeClass('loader-hidden');
    if (!cssCode) {
        getStyle();
    } else {
        $('#css-code-input').val(cssCode);
        $('.box').addClass('loader-hidden');
    }
});


function generateBlockClass() {
    return 'html-' + countBlock++;
}

$('#html-code-input').on('input', function () {
    var classNames = extractClassNames($(this).val());
    var cssText = generateCSS(classNames);

    $('#css-code-input').val(cssText);
});

$(document).on('change', '#html-code-input', function () {
    if ($(this).val().length > 0) {
        $('.advanced-html-block').removeClass('style-hidden');
    }
});

//
// $('.img-file-input').change(function (e) {
//     const reader = new FileReader();
//     const inputTarget = e.target;
//     const file = inputTarget.files[0];
//     const imgElement = $('.imageWrapper.active-element .image');
//     const imgId = imgElement.attr('id');
//
//     reader.addEventListener("load", function (e) {
//         const readerTarget = e.target;
//         imgElement.attr('src', readerTarget.result);
//         if (imgObj.length) {
//             for (let i = 0; i < imgObj.length; i++) {
//                 if (imgObj[i].id === imgId) {
//                     imgObj[i].src = readerTarget.result;
//                     break;
//                 }
//             }
//         }
//         // else {
//         //     imgObj.push({
//         //         'id': imgId,
//         //         'src': readerTarget.result
//         //     })
//         // }
//     });
//
//     reader.readAsDataURL(file);
// });


$('.img-file-input').change(function (e) {
    let reader = new FileReader();
    let inputTarget = e.target;
    let file = inputTarget.files[0];
    inputTarget.value = '';

    $(this).click();

    let imgElement = $('.imageWrapper.active-element .image');
    let blockImg = imgElement.parent();
    let error = null;
    let imgId = imgElement.attr('id');

    let allowedFormats = ['jpeg', 'jpg', 'png', 'gif', 'bmp', 'webp', 'svg'];
    let maxFileSize = 10 * 1024 * 1024;

    let formatValid = validateFormat(file, allowedFormats);
    let sizeValid = validateSize(file, maxFileSize);

    if (!formatValid && !sizeValid) {
        error = 'Invalid format and size (max 10MB).';
    } else if (!formatValid) {
        error = 'Invalid format.';
    } else if (!sizeValid) {
        error = 'Exceeds max size (10MB).';
    }

    if (error) {
        imgElement.attr('src', "/img/add-img.jpg");
        const errorSpan = $('<span>').text(error).addClass('img-error-message');
        blockImg.append(errorSpan);
    } else {
        blockImg.find('.img-error-message').remove();

        reader.addEventListener("load", function (e) {
            let readerTarget = e.target;
            imgElement.attr('src', readerTarget.result);
            if (imgObj.length) {
                for (let i = 0; i < imgObj.length; i++) {
                    if (imgObj[i].id === imgId) {
                        imgObj[i].src = readerTarget.result;
                        break;
                    }
                }
            }
        });

    }

    reader.readAsDataURL(file);
    file = null;

});

function validateFormat(file, allowedFormats) {
    const fileNameParts = file.name.split('.');
    const fileFormat = fileNameParts[fileNameParts.length - 1].toLowerCase();
    return allowedFormats.includes(fileFormat);
}

function validateSize(file, maxFileSize) {
    return file.size <= maxFileSize;
}


//DELETE ELEMENTS
$(document).on('click', '.delete-html', function () {
    $('.html-block-content.active-element').remove();
    $(this).addClass('html-btn-hidden');
    $('#html-code-input').val("");
    $('#css-code-input').val("");
})

$(document).on('click', '.delete-image', function () {
    let id = $('.imageWrapper.active-element img').attr('id');
    imgObj = imgObj.filter(item => item.id !== id);

    $('.imageWrapper.active-element').parent().remove();
    $('#settings-image').hide();
});

$(document).on('click', '.delete-button', function () {
    $('.containers-button.active-element').remove();
    $('#settings-button').hide();
})

$(document).on('click', '.delete-text', function () {
    $('.containers-text.active-element').remove();
    $('#settings-text').hide();
})


changeMarginUnits('#tab3-row-advanced');
changeMarginUnits('#tab3-column-advanced');

changePaddingUnits('#tab3-row-advanced');
changePaddingUnits('#tab3-column-advanced');


// changePaddingUnits('#tab3-row-advanced');
// changePaddingUnits('#tab3-column-advanced');

getMarginRow('margin-top', topEl);
getMarginRow('margin-left', left);
getMarginRow('margin-right', right);
getMarginRow('margin-bottom', bottom);

getMarginColumn('margin-top', topEl);
getMarginColumn('margin-left', left);
getMarginColumn('margin-right', right);
getMarginColumn('margin-bottom', bottom);

getPaddingRow('padding-top', topEl);
getPaddingRow('padding-left', left);
getPaddingRow('padding-right', right);
getPaddingRow('padding-bottom', bottom);

getPaddingColumn('padding-top', top);
getPaddingColumn('padding-left', left);
getPaddingColumn('padding-right', right);
getPaddingColumn('padding-bottom', bottom);

backgroundImageSize('#settings-row', '.build-row1');
backgroundImageSize('#settings-column', '.column-elem');

backgroundImage('#settings-column', '.column-elem');
backgroundImage('#settings-row', '.build-row1');

backgroundColor('#settings-column', '.column-elem.active-element');
backgroundColor('#settings-row', '.build-row1.active-element');

backgroundColor('#settings-text', '.containers-text.active-element');
backgroundColor('#settings-button', '.containers-button.active-element .button-btn');

colorOverlay('#settings-column', '.column-elem');
colorOverlay('#settings-row', '.build-row1');

colorOverlayCard('#settings-card', '.containers-card .card-btn');

resetOverlay('#settings-column', '.column-elem');
resetOverlay('#settings-row', '.build-row1');

backgroundImagePosition('#settings-column', '.column-elem');

borderUp('#settings-column', '.column-elem.active-element');
borderUp('#settings-row', '.build-row1.active-element');

borderUp('#settings-text', '.containers-text.active-element');
borderDown('#settings-text', '.containers-text.active-element');

borderUp('#settings-button', '.containers-button.active-element .button-btn');
borderDown('#settings-button', '.containers-button.active-element .button-btn');

borderDown('#settings-column', '.column-elem.active-element');
borderDown('#settings-row', '.build-row1.active-element');

borderColor('#settings-column', '.column-elem.active-element');
borderColor('#settings-row', '.build-row1.active-element');

borderColor('#settings-text', '.containers-text.active-element');

borderColor('#settings-button', '.containers-button.active-element .button-btn');


widthImgUp('#tabs-content-image', '.imageWrapper');
widthImgDown('#tabs-content-image', '.imageWrapper');

heightImgUp('#tabs-content-image', '.imageWrapper');
heightImgDown('#tabs-content-image', '.imageWrapper');

objectFitImg('#tabs-content-image', '.imageWrapper');

borderImgUp('#tabs-content-image', '.imageWrapper');
borderImgDown('#tabs-content-image', '.imageWrapper');
borderImgColor('#tabs-content-image', '.imageWrapper');

borderImgRadiusUp('#tabs-content-image', '.imageWrapper');
borderImgRadiusDown('#tabs-content-image', '.imageWrapper');

borderChartRadiusUp('#tabs-content-chart', '.isResizable');
borderChartRadiusDown('#tabs-content-chart', '.isResizable');

borderChartUp('#tabs-content-chart', '.isResizable');
borderChartDown('#tabs-content-chart', '.isResizable');

borderTextRadiusUp('#settings-text', '.containers-text');
borderTextRadiusDown('#settings-text', '.containers-text');

textLeftUp('#settings-text', '.containers-text');
textLeftDown('#settings-text', '.containers-text');

textTopUp('#settings-text', '.containers-text');
textTopDown('#settings-text', '.containers-text');

chartLeftUp('#settings-chart', '.isResizable');
chartLeftDown('#settings-chart', '.isResizable');

chartWidthUp('#settings-chart', '.isResizable');
chartWidthDown('#settings-chart', '.isResizable');

chartTopUp('#settings-chart', '.isResizable');
chartTopDown('#settings-chart', '.isResizable');

borderButtonRadiusUp('#settings-button', '.containers-button');
borderButtonRadiusDown('#settings-button', '.containers-button');

buttonLeftUp('#settings-button', '.containers-button');
buttonLeftDown('#settings-button', '.containers-button');

buttonTopUp('#settings-button', '.containers-button');
buttonTopDown('#settings-button', '.containers-button');

imgLeftUp('#settings-image', '.containers-img');
imgLeftDown('#settings-image', '.containers-img');

imgTopUp('#settings-image', '.containers-img');
imgTopDown('#settings-image', '.containers-img');

colorText('#settings-button  #shape-color-btn', '.containers-button.active-element .button-btn');


function vwToPx(value) {
    var w = window,
        d = document,
        e = d.documentElement,
        g = d.getElementsByTagName('body')[0],
        x = w.innerWidth || e.clientWidth || g.clientWidth,
        y = w.innerHeight || e.clientHeight || g.clientHeight;

    var result = (x * value) / 100;
    return +result;
}
