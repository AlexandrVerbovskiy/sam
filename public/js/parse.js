var myChartInstances = {};
var datasetChart;
var typeChart;
var labelsChart;
var myChart;
document.addEventListener("DOMContentLoaded", async function () {
    let data;
    if (dataByApi && urlApi !== "") {
        try {
            let response = await fetch(urlApi);
            data = await response.json();
        } catch (error) {
            data = dataByJson;
        }
    } else {
        data = dataByJson;
    }
    let chartContainer = document.querySelectorAll('.chart-container canvas');
    if (chartContainer.length > 0) {
        chartContainer.forEach(function (canvas, event) {
            // let canvas = $(this)[0];
            let btnChart = document.createElement('button');
            btnChart.textContent = 'Export to Excel'
            btnChart.classList.add('btn-export');
            let nameChart = canvas.getAttribute('id');

            btnChart.addEventListener('click', () => {
                getTableExcelFromChart(canvas, nameChart);
            })

            canvas.closest('.isResizable').prepend(btnChart);
            //let ctx = canvas.getContext('2d');
            for (let i = 0; i < data.dataCharts.length; i++) {

                if (data.dataCharts[i].id == canvas.getAttribute('id')) {
                    let configChart = data.dataCharts[i].datasets;
                    let labelsChart = data.dataCharts[i].labels;
                    let typeChart = data.dataCharts[i].type;

                    let extraX = data.dataCharts[i].extraX;
                    let extraY = data.dataCharts[i].extraY;
                    let titleChart = data.dataCharts[i].chartTitle;
                    let isDatasetsLabels = data.dataCharts[i].datasetsLabels === "true";

                    data.dataCharts[i].datasets.forEach((item) => {
                        item.type = typeChart;
                    });
                    canvas.setAttribute('data-chart-config', JSON.stringify(configChart));
                    canvas.setAttribute('data-chart-labels', JSON.stringify(labelsChart));
                    canvas.setAttribute('data-chart-type', JSON.stringify(typeChart));

                    canvas.setAttribute('data-extraX', JSON.stringify(extraX));
                    canvas.setAttribute('data-extraY', JSON.stringify(extraY));
                    canvas.setAttribute('data-chart-title', JSON.stringify(titleChart));
                    canvas.setAttribute('data-datasets-labels', data.dataCharts[i].datasetsLabels);

                    labelsChart = labelsChart.replaceAll('"', '').split(',');
                    let displayTitle = titleChart.display;
                    let textTitle = titleChart.text;

                    myChart = new Chart(canvas, {
                        type: typeChart,
                        data: {
                            labels: labelsChart,
                            datasets: configChart
                        },
                        options: {
                            plugins: {
                                legend: {
                                    display: isDatasetsLabels
                                },
                                title: {
                                    display: displayTitle,
                                    text: textTitle,
                                }
                            }
                        }
                    });
                    myChartInstances[canvas.getAttribute('id')] = myChart;

                    let currentChart = myChartInstances[canvas.getAttribute('id')];

                    canvas.addEventListener('click', function (event) {
                        getExtraData(event, extraX, extraY, currentChart, this);
                    })
                    //  getExtraData(event, extraX, extraY, currentChart, this);

                    let chartTable = document.querySelectorAll('.chart-table');

                    if (chartTable.length > 0) {
                        chartTable.forEach(function (tableElem, i) {
                            let tableHeader = data.dataCharts[i].labels.split(',');
                            let tableRows = [];

                            data.dataCharts[i].datasets.forEach((item) => {
                                tableRows = item.data;
                            });

                            while (tableElem.firstChild) {
                                tableElem.removeChild(tableElem.firstChild);
                            }

                            let thead = document.createElement('thead');
                            let tbody = document.createElement('tbody');

                            let headerRow = document.createElement('tr');
                            let emptyTh = document.createElement('th');
                            emptyTh.textContent = "";
                            headerRow.appendChild(emptyTh);

                            for (let j = 0; j < tableHeader.length; j++) {
                                let th = document.createElement('th');
                                th.textContent = tableHeader[j];
                                headerRow.appendChild(th);
                            }

                            thead.appendChild(headerRow);
                            tableElem.appendChild(thead);

                            for (let d = 0; d < data.dataCharts[i].datasets.length; d++) {

                                let dataRow = document.createElement('tr');
                                let labelTh = document.createElement('th');
                                labelTh.textContent = data.dataCharts[i].datasets[d].label;
                                dataRow.appendChild(labelTh);

                                let rows = data.dataCharts[i].datasets[d].data;
                                for (let r = 0; r < rows.length; r++) {
                                    let dataTh = document.createElement('th');
                                    dataTh.textContent = rows[r];
                                    dataRow.appendChild(dataTh);
                                }

                                tbody.appendChild(dataRow);
                            }

                            tableElem.appendChild(tbody);
                        });
                    }
                }
                ;
            }
            ;
        })
    }

    document.querySelectorAll('.build-table').forEach((tableElem, index) => {
        let tableName = Object.keys(data.dataTables[index])[0];
        let tableRows = data.dataTables[index][tableName];
        tableElem.setAttribute('data-table', JSON.stringify({ tableName: tableName, tableRows: tableRows }));

        while (tableElem.firstChild) {
            tableElem.removeChild(tableElem.firstChild);
        }

        let btnTable = document.createElement('button');
        btnTable.textContent = 'Export to Excel'
        btnTable.classList.add('btn-export');
        btnTable.classList.add('btn-export-table');

        tableElem.parentElement.prepend(btnTable);

        btnTable.addEventListener('click', () => {
            getTableExcelFromTable(tableElem);
        })

        let thead = document.createElement('thead');
        let tbody = document.createElement('tbody');
        let headerRow = document.createElement('tr');
        let columnKeys = Object.keys(tableRows[0]);

        columnKeys.forEach((key, j) => {
            let th = document.createElement('th');
            th.textContent = columnKeys[j] === '0' ? 'name' : columnKeys[j];
            let svgHTML = '<svg class="svg-inline--fa fa-sort" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sort" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg=""><path fill="currentColor" d="M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z"></path></svg>'

            // input
            let searchInput = document.createElement('input');
            searchInput.type = 'text';
            searchInput.placeholder = 'Search...';
            searchInput.classList.add('search-input');

            searchInput.addEventListener('input', function () {
                filterTableByColumn(tableElem, j, this.value);
            });

            th.insertAdjacentHTML('beforeend', svgHTML);
            th.append(searchInput);
            headerRow.appendChild(th);
        });

        thead.appendChild(headerRow);
        tableElem.appendChild(thead);

        tableRows.forEach(rowData => {
            let dataRow = document.createElement('tr');

            columnKeys.forEach(columnName => {
                let th = document.createElement('th');
                th.textContent = rowData[columnName];
                dataRow.appendChild(th);
            });

            tbody.appendChild(dataRow);
        });

        tableElem.appendChild(tbody);
    });

    document.addEventListener('click', function (e) {
        if (e.target.closest('.build-table thead th') && !e.target.closest('input')) {
            let th = e.target.closest('.build-table thead th');
            let table = th.closest('.build-table');
            let columnIndex = Array.from(th.parentElement.children).indexOf(th);
            let tbody = table.querySelector('tbody');
            let rows = Array.from(tbody.querySelectorAll('tr'));
            let currentDirection = th.getAttribute('data-sort-direction') || 'asc';
            let newDirection = currentDirection === 'asc' ? 'desc' : 'asc';

            rows.sort(function (a, b) {
                let aTds = a.querySelectorAll('th');
                let bTds = b.querySelectorAll('th');
                let aValue = aTds[columnIndex] ? aTds[columnIndex].textContent.trim() : '';
                let bValue = bTds[columnIndex] ? bTds[columnIndex].textContent.trim() : '';


                let aIsNumber = !isNaN(aValue);
                let bIsNumber = !isNaN(bValue);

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

            tbody.innerHTML = '';
            rows.forEach(row => tbody.appendChild(row));

            let pathDataAsc = "M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z";
            let pathDataDesc = "M182.6 470.6c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128z";
            let pathDataNeutral = "M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z";

            document.querySelectorAll('table svg path').forEach(path => {
                path.setAttribute('d', pathDataNeutral);
            });

            th.querySelector('svg path').setAttribute('d', newDirection === 'asc' ? pathDataAsc : pathDataDesc);
            th.setAttribute('data-sort-direction', newDirection);
        }
    });

    let containersText = document.querySelectorAll('.containers-text');

    if (containersText.length > 0) {
        containersText.forEach(text => {
            for (let i=0; i < data.textEditor.length; i++) {
                if(data.textEditor[i].id == text.getAttribute('id')){
                    text.setAttribute('data-text', data.textEditor[i].text);

                    console.log(data.textEditor[i].text)
                    if (data.textEditor[i].text.includes('span')) {
                        text.innerHTML = data.textEditor[i].text
                    } else {
                        text.innerHTML = data.textEditor[i].text;
                        text.style.color = '#000';
                        text.style.fontSize = '14px';
                    }
                }
            }
        })
    }

    let parentContainers = document.querySelectorAll('.containers-card-wrapper');

    if (parentContainers) {
        parentContainers.forEach(parentContainer => {
            parentContainer.innerHTML = '';
        });
    }
    data.cards.forEach(cardData => {
        let parentID = cardData.parentID;
        let parentContainer = document.querySelector(`.containers-card-wrapper[id="${parentID}"]`);

        if (parentContainer) {
            let cardHTML = createCardHTML(cardData);
            parentContainer.insertAdjacentHTML("beforeend", cardHTML);
        }
    });
})
function getExtraData(event, extraDataXLabel, extraDataYLabel, currentChart, canvas) {
    if (currentChart) {
        var elements = currentChart.getElementsAtEventForMode(event, 'point', { intersect: true });

        console.log(extraDataYLabel, extraDataXLabel);

        if (elements.length) {
            var canvasPosition = canvas.getBoundingClientRect();
            var x = event.clientX - canvasPosition.left;
            var y = event.clientY - canvasPosition.top;

            var xAxisYPosition = currentChart.scales.x.bottom;
            var yAxisYPosition = currentChart.scales.x.left;

            var index = elements[0].index;
            var datasetIndex = elements[0].datasetIndex;
            var label = currentChart.data.labels[index];
            var value = currentChart.data.datasets[datasetIndex].data[index];
            var datasetName = currentChart.data.datasets[datasetIndex].label;

            var popupChart = document.getElementById('popupChart');
            if (popupChart) {
                popupChart.parentNode.removeChild(popupChart);
            }

            var popupWidth = 150;
            var popupHeight = 50;

            if (x + popupWidth > canvasPosition.width) {
                x = canvasPosition.width - popupWidth;
            }

            if (y + popupHeight > canvasPosition.height) {
                y = canvasPosition.height - popupHeight;
            }

            var popup = document.createElement('div');
            popup.id = 'popupChart';
            popup.style.position = 'absolute';
            popup.style.top = y + 10 + 'px';
            popup.style.left = x + 10 + 'px';
            let divLabel = document.createElement('div');
            let strongLabel = document.createElement('strong');
            strongLabel.innerHTML = 'Label: ';
            divLabel.append(strongLabel);
            divLabel.append(label);
            popup.appendChild(divLabel);

            let divValue = document.createElement('div');
            let strongValue = document.createElement('strong');
            strongValue.innerHTML = 'Value: ';
            divValue.append(strongValue);
            divValue.append(value)
            popup.appendChild(divValue);
            canvas.closest('.chart-container').appendChild(popup);

            if (extraDataYLabel.length > 0) {
                for (var i = 0; i < extraDataYLabel.length; i++) {
                    if (datasetName == extraDataYLabel[i].datasetName
                        && +extraDataYLabel[i].y == value
                        && label == extraDataYLabel[i].x
                        && extraDataYLabel[i].title.length > 0) {
                        let divTitle = document.createElement('div');
                        let strong = document.createElement('strong');
                        strong.innerHTML = 'Title: ';
                        divTitle.append(strong);
                        divTitle.append(extraDataYLabel[i].title);
                        popup.appendChild(divTitle);
                    }
                    if (datasetName == extraDataYLabel[i].datasetName
                        && +extraDataYLabel[i].y == value
                        && label == extraDataYLabel[i].x
                        && extraDataYLabel[i].text.length > 0) {
                        let divText = document.createElement('div');
                        let strongText = document.createElement('strong');
                        strongText.innerHTML = 'Text: ';
                        divText.append(strongText);
                        divText.append(extraDataYLabel[i].text);
                        popup.appendChild(divText);
                    }
                    if (datasetName == extraDataYLabel[i].datasetName
                        && +extraDataYLabel[i].y == value
                        && label == extraDataYLabel[i].x
                        && extraDataYLabel[i].link.length > 0) {
                        let divLink = document.createElement('div');
                        let strong = document.createElement('strong');
                        strong.innerHTML = 'Link: ';
                        let link = document.createElement('a');
                        link.setAttribute("href", extraDataYLabel[i].link);
                        link.innerHTML = 'link'
                        divLink.appendChild(strong);
                        divLink.appendChild(link);
                        popup.appendChild(divLink);
                    }
                }
            }
        } else {
            var myData = currentChart.data.datasets;
            if (myData.length > 0) {
                let p = document.querySelectorAll('#popupChart');
                p.forEach(item => {
                    item.remove();
                })
                var canvasPosition = canvas.getBoundingClientRect();
                var x = event.clientX - canvasPosition.left;
                var y = event.clientY - canvasPosition.top;

                var xAxisYPosition = currentChart.scales.x.bottom;
                var pieLabels = [];
                var pieData = [];
                var labelText;
                if (Math.abs(y - xAxisYPosition) <= 20) {

                    var ticks = currentChart.scales.x.ticks;
                    for (var i = 0; i < ticks.length; i++) {
                        var tickXPosition = currentChart.scales.x.getPixelForTick(i);

                        if (Math.abs(x - tickXPosition) <= 20) {
                            labelText = currentChart.data.labels[i];

                            if (labelText && labelText.length > 0) {
                                currentChart.config._config.data.datasets.forEach(function (dataset) {
                                    if (dataset.data.length > i) {
                                        pieLabels.push(dataset.label);
                                        pieData.push(dataset.data[i]);
                                    }
                                });
                                var popupWidth = 150;

                                var popupChart = document.getElementById('popupChart');

                                if (popupChart) {
                                    popupChart.parentNode.removeChild(popupChart);
                                }

                                var popupChartElement = document.createElement('div');
                                popupChartElement.id = 'popupChart';
                                popupChartElement.style.display = 'block';
                                popupChartElement.style.position = 'absolute';
                                popupChartElement.style.top = '0px';
                                popupChartElement.style.left = x + 'px';

                                var labelElement = document.createElement('strong');
                                labelElement.textContent = 'Label: ';
                                popupChartElement.appendChild(labelElement);

                                var labelTextElement = document.createTextNode(labelText);
                                popupChartElement.appendChild(labelTextElement);
                                canvas.closest('.chart-container').appendChild(popupChartElement);

                                if (extraDataXLabel.length > 0) {
                                    for (var j = 0; j < extraDataXLabel.length; j++) {
                                        if (labelText == extraDataXLabel[j].label) {
                                            if (extraDataXLabel[j].title.length > 0) {
                                                let divTitle = document.createElement('div');
                                                let strong = document.createElement('strong');
                                                strong.innerHTML = 'Title: ';
                                                divTitle.append(strong);
                                                divTitle.append(extraDataXLabel[j].title);
                                                popupChartElement.appendChild(divTitle);
                                            }
                                            if (extraDataXLabel[j].text.length > 0) {
                                                let divText = document.createElement('div');
                                                let strongText = document.createElement('strong');
                                                strongText.innerHTML = 'Text: ';
                                                divText.append(strongText);
                                                divText.append(extraDataXLabel[j].text);
                                                popupChartElement.appendChild(divText);
                                            }
                                            if (extraDataXLabel[j].link.length > 0) {
                                                let divLink = document.createElement('div');
                                                let strong = document.createElement('strong');
                                                strong.innerHTML = 'Link: ';
                                                let link = document.createElement('a');
                                                link.setAttribute("href", extraDataXLabel[j].link);
                                                link.innerHTML = 'link'
                                                divLink.appendChild(strong);
                                                divLink.appendChild(link);
                                                popupChartElement.appendChild(divLink);

                                            }
                                        }
                                    }
                                }

                                var popupHeight = popupChartElement.offsetHeight;
                                var w = popupChartElement.offsetWidth;

                                // X
                                if (x + popupWidth > canvasPosition.left + canvas.width) {
                                    x = canvasPosition.left + canvas.width - popupWidth;
                                }

                                var yAxis = event.clientY - canvasPosition.top - popupHeight;
                                if (event.clientX < tickXPosition) {
                                    x = event.clientX - w - 15;
                                }
                                popupChartElement.style.top = (yAxis - 30) + 'px';
                                popupChartElement.style.left = x + 'px';
                            }
                        }
                    }
                }
            }
        }

    }
}

function createCardHTML(cardData) {
    return `
        <div class="containers-card" id="${cardData.id}">
            <div class="card-content">
                <div class="card-title">${cardData.header.trim()}</div>
                <div class="card-text">${cardData.text.trim()}</div>
            </div>
            <a class="card-btn" href="${cardData.link.trim()}">
                <svg width="800px" height="800px" viewBox="0 0 1024 1024" fill="#fff" class="icon" version="1.1" xmlns="http://www.w3.org/2000/svg" stroke="#fff">
                    <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                    <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                        <path d="M642.174 504.594c7.99 7.241 7.897 17.58-0.334 24.782L332.62 799.945c-8.867 7.759-9.766 21.236-2.007 30.103 7.758 8.867 21.236 9.766 30.103 2.007l309.221-270.569c27.429-24 27.792-64.127 0.89-88.507L360.992 192.192c-8.73-7.912-22.221-7.248-30.133 1.482-7.912 8.73-7.248 22.222 1.482 30.134l309.833 280.786z" fill=""></path>
                    </g>
                </svg>
            </a>
        </div>
    `;
}

function filterTableByColumn(tableElem, columnIndex, query) {
    tableElem.querySelectorAll('tbody tr').forEach(row => {
        let cell = row.cells[columnIndex];
        if (cell.textContent.toLowerCase().includes(query.toLowerCase())) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}
async function getTableExcelFromChart(chartCanvas, nameChart) {
    const chartData = {
        type: chartCanvas.getAttribute('data-chart-type'),
        labels: JSON.parse(chartCanvas.getAttribute('data-chart-labels')),
        datasets: JSON.parse(chartCanvas.getAttribute('data-chart-config')),
    };

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Test');

    const titleCell = worksheet.getCell(1, 1);
    titleCell.value = `Data from Chart ${nameChart}`;
    titleCell.font = {
        size: 14,
        bold: true
    };
    worksheet.mergeCells(1, 1, 1, chartData.labels.length);

    let labels = chartData.labels.split(',');
    let temp = [" "];
    labels = temp.concat(labels);
    labels.forEach((label, idx) => {
        let cell = worksheet.getCell(3, idx + 1);
        cell.value = label;
        cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: '5ed690' },
        };
        applyBorderStyle(cell);
        cell.font = {
            bold: true
        };
    });

    chartData.datasets.forEach((dataset) => {
        let rowIdx = chartData.datasets.indexOf(dataset) + 4;
        let labelCell = worksheet.getCell(rowIdx, 1);
        labelCell.value = dataset.label;
        applyBorderStyle(labelCell);
        dataset.data.forEach((data, colIdx) => {
            let dataCell = worksheet.getCell(rowIdx, colIdx + 2);
            dataCell.value = data;

            applyBorderStyle(dataCell);
        });
    });

    await exportExcelFile(workbook, nameChart);
}

async function exportExcelFile(workbook, nameChart) {
    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer]), `${nameChart}.xlsx`);
}
function applyBorderStyle(cell) {
    cell.border = {
        top: { style: 'thin' },
        left: { style: 'thin' },
        bottom: { style: 'thin' },
        right: { style: 'thin' }
    };
}

async function getTableExcelFromTable(tableElem) {
    const tableData = JSON.parse(tableElem.getAttribute('data-table'));
    const tableName = tableData.tableName;
    const tableRows = tableData.tableRows;

    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Test');

    const titleCell = worksheet.getCell(1, 1);
    titleCell.value = `Data from Table: ${tableName}`;
    titleCell.font = {
        size: 16,
        bold: true
    };
    worksheet.mergeCells(1, 1, 1, Object.keys(tableRows[0]).length);

    let columnKeys = Object.keys(tableRows[0]);

    let headerRow = worksheet.addRow(columnKeys.map(key => key === '0' ? 'name' : key));
    headerRow.font = { bold: true };
    headerRow.eachCell((cell) => {
        cell.fill = {
            type: 'pattern',
            pattern: 'solid',
            fgColor: { argb: '5ed690' },
        };
        applyBorderStyle(cell);
    });

    tableRows.forEach(rowData => {
        let dataRow = worksheet.addRow(columnKeys.map(columnName => rowData[columnName]));
        dataRow.eachCell((cell) => {
            applyBorderStyle(cell);
            cell.font = {
                bold: true
            };
        });
    });

    await exportExcelFile(workbook, tableName);
}
