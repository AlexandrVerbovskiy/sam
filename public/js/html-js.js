var myChartInstances = {};
var datasetChart;
var typeChart;
var labelsChart;
var myChart;

let activeElement = document.querySelectorAll('.active-element');
activeElement.forEach(item => {
    item.classList.remove('active-element');
})

$(document).ready(function () {
    if ($('.chart-container canvas').length > 0) {
        var canvas = document.querySelectorAll('.chart-container canvas');
        $('.chart-container canvas').each(function () {
            let canvas = $(this)[0];
            let ctx = canvas.getContext('2d');
            let configString = canvas.getAttribute('data-chart-config');
            let labelsString = canvas.getAttribute('data-chart-labels');
            let typeString = canvas.getAttribute('data-chart-type');
            let config = JSON.parse(configString);
            let labels = labelsString.replaceAll('"', '').split(',');
            let titleCh = canvas.getAttribute('data-chart-title');
            let title = titleCh ? JSON.parse(titleCh) : { display: false, text: "" };
            let isDatasetsLabels = canvas.getAttribute('data-datasets-labels') === "true";

            // console.log(configString, labelsString, typeString);

            datasetChart = configString;
            labelsChart = labelsString;
            typeChart = typeString;


            myChart = new Chart(canvas, {
                type: typeString,
                data: {
                    labels: labels,
                    datasets: config,
                },
                options: {
                    plugins: {
                        legend: {
                            display: isDatasetsLabels
                        },
                        title: {
                            display: title.display,
                            text: title.text,
                        }
                    }
                }
            });
            myChartInstances[$(this).attr('id')] = myChart;
        })
    }

    let chartCanvases = document.querySelectorAll('.chart-container canvas');

    chartCanvases.forEach(function (canvas) {
        let btnChart = document.createElement('button');
        btnChart.textContent = 'Export to Excel'
        btnChart.classList.add('btn-export');
        let nameChart = canvas.getAttribute('id');

        btnChart.addEventListener('click', () => {
            getTableExcelFromChart(canvas, nameChart);
        })
        canvas.closest('.isResizable').prepend(btnChart);

        canvas.addEventListener('click', function (event) {
            var currentChart = myChartInstances[this.id];

            if ($('#popupChart').length > 0) {
                $('#popupChart').remove();
            }

            let dataExtraxAttribute = this.getAttribute('data-extrax');
            let extraDataXLabel = dataExtraxAttribute ? JSON.parse(dataExtraxAttribute) : [];

            let dataExtraYAttribute = this.getAttribute('data-extray');
            let extraDataYLabel = dataExtraYAttribute ? JSON.parse(dataExtraYAttribute) : [];



            if (currentChart) {
                var elements = currentChart.getElementsAtEventForMode(event, 'point', { intersect: true });

                console.log('extraYLabels', extraDataYLabel);
                console.log('extraXLabels', extraDataXLabel);

                if (elements.length) {
                    var canvasPosition = this.getBoundingClientRect();
                    var x = event.clientX - canvasPosition.left;
                    var y = event.clientY - canvasPosition.top;

                    if (currentChart.scales.x) {
                        var xAxisYPosition = currentChart.scales.x.bottom;
                        var yAxisYPosition = currentChart.scales.x.left;
                    }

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

                    this.closest('.chart-container').appendChild(popup);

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
                }else {
                    console.log('myChart', myChart);
                    var myData = currentChart.data.datasets;
                    if (myData.length > 0) {
                        $('#popupChart').remove();
                        var canvasPosition = this.getBoundingClientRect();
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
                                    console.log('labelText', labelText);

                                    if (labelText && labelText.length > 0) {
                                        currentChart.config._config.data.datasets.forEach(function (dataset) {
                                            if (dataset.data.length > i) {
                                                pieLabels.push(dataset.label);
                                                pieData.push(dataset.data[i]);
                                            }
                                        });
                                        var popupWidth = 150;

                                        // create 'popupChart'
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
                                        this.closest('.chart-container').appendChild(popupChartElement);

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
        });
    });


    // input search for table
    let headerTable = document.querySelectorAll('.build-table thead th');

    let tableBlock = document.querySelectorAll('.build-table');

    tableBlock.forEach(t => {
        let btnTable = document.createElement('button');
        btnTable.textContent = 'Export to Excel'
        btnTable.classList.add('btn-export');
        btnTable.classList.add('btn-export-table');
        t.parentElement.prepend(btnTable);

        let attr = t.getAttribute('data-table');
        let name = attr.split(': ')[0]

        btnTable.addEventListener('click', (e) => {
            console.log(e.target.closest('.build-table-wrapper'))
            let block = e.target.closest('.build-table-wrapper');
            let table = block.querySelector('table');
            getTableExcelFromHTMLTable(table, name);
        })
    })

    headerTable.forEach((t) => {
        let searchInput = document.createElement('input');
        searchInput.type = 'text';
        searchInput.placeholder = 'Search...';
        searchInput.classList.add('search-input');
        searchInput.addEventListener('input', function () {
            filterTableByColumn(t.closest('.build-table'), Array.from(t.parentElement.children).indexOf(t), this.value);
        });
        t.append(searchInput);
    })

    $(document).on('click', '.build-table thead th', function (e) {
        if (!e.target.closest('input')) {


            let $table = $(this).closest('.build-table');
            let columnIndex = $(this).index();
            let $tbody = $table.find('tbody');
            let $rows = $tbody.find('tr').toArray();

            let currentDirection = $(this).attr('data-sort-direction') || 'asc';
            let newDirection = currentDirection === 'asc' ? 'desc' : 'asc';

            $rows.sort(function (a, b) {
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

            $tbody.empty();
            $.each($rows, function (index, row) {
                $tbody.append(row);
            });

            if (newDirection === 'asc') {
                $('thead svg path').attr("d", "M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z")
                $(this).find('svg path').attr("d", "M182.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-128 128c-9.2 9.2-11.9 22.9-6.9 34.9s16.6 19.8 29.6 19.8H288c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-128-128z");
            } else {
                $('thead svg path').attr("d", "M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z")
                $(this).find('svg path').attr("d", "M182.6 470.6c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128z");
            }

            $(this).attr('data-sort-direction', newDirection);
        }
    });

    let containersText = document.querySelectorAll('.containers-text');

    if(containersText.length > 0) {
        containersText.forEach(text => {
            let id = text.getAttribute('id');
            let t = text.getAttribute('data-text');
            text.innerHTML = t;
        })
    }
})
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

    console.log(chartData)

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
        console.log(dataset);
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
async function getTableExcelFromHTMLTable(tableElem, tableName) {
    console.log(tableElem);
    let workbook = new ExcelJS.Workbook();
    let worksheet = workbook.addWorksheet('Test');

    let headerRow = worksheet.addRow([]);
    tableElem.querySelectorAll('thead th').forEach(th => {
        const cellValue = th.textContent.trim();
        console.log(cellValue)
        headerRow.getCell(headerRow.actualCellCount + 1).value = cellValue;
        headerRow.font = { bold: true };
        headerRow.eachCell((cell) => {
            cell.fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: '5ed690' },
            };
            applyBorderStyle(cell);
        });
    });

    tableElem.querySelectorAll('tbody tr').forEach(tr => {
        let dataRow = worksheet.addRow([]);
        tr.querySelectorAll('th').forEach(th => {
            const cellValue = th.textContent.trim();
            dataRow.getCell(dataRow.actualCellCount + 1).value = cellValue;
            dataRow.eachCell((cell) => {
                applyBorderStyle(cell);
                // cell.font = {
                //     bold: true
                // };
            });
        });
    });

    await exportExcelFile(workbook, tableName);
}