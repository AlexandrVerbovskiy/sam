var myChart;
var canvas;
var datasets = [];
var myChartInstances = {};
var myData;
var datasetIndex;
var countDataSet = 1;
var widthChart;

var datasetsTable;
var labalsTable;

var chartTitle;
var isChartTitle = false;
var datasetsLabels = true;

var pieData = [];

var isPieChart = false;

function createChart(ctx, chartId) {
    myData = {
        labels: ["January", "February", "March", "April", "May", "June", "July"],
        datasets: [
            {
                label: "Data1",
                fill: false,
                backgroundColor: '#ecd1ff',
                borderColor: '#be63ff',
                data: [],
            },
            {
                label: "Data2",
                fill: true,
                backgroundColor: '#ff6384',
                borderColor: '#ffd8e0',
                data: [],
            }
        ]
    };
    var clicked = false;

    myChart = new Chart(ctx, {
        type: 'line',
        data: myData,
        plugins: [ChartDataLabels],
        options: {
            plugins: {
                // tooltip: {
                //     enabled: false,
                //     mode: 'nearest',
                //     intersect: false,
                // },
                legend: {
                    display: true,
                },
                title: {
                    display: true,
                    text: '',
                }
            }
        }
    });

    myChartInstances[chartId] = myChart;
}

$(document).on('click', function(e) {
    if (!$(e.target).closest('#popup').length) {
        $('#popup').hide();
    }
});



$(document).on('click', '.chart-container canvas', function (e) {
    e.preventDefault();

    $('#popupChart').remove();

    const $chartCanvas = $(this);
    const dataExtraxAttribute = $chartCanvas.attr('data-extrax');
    const extraDataXLabel = dataExtraxAttribute ? JSON.parse(dataExtraxAttribute) : [];

    const dataExtraYAttribute = $chartCanvas.attr('data-extray');
    const extraDataYLabel = dataExtraYAttribute ? JSON.parse(dataExtraYAttribute) : [];

    console.log('Labels X', extraDataYLabel);

    $chartCanvas.closest('.chart-container').css('width', '100%');

    const titleCh = $chartCanvas.attr('data-chart-title');
    const title = titleCh ? JSON.parse(titleCh) : { display: false, text: "" };

    if (typeof title === "undefined") {
        title = { display: false, text: "" };
    }

    const isDatasetLabels = $chartCanvas.attr('data-datasets-labels') === "true";

    console.log(isDatasetLabels);

    $('#show-datasets').prop('checked', isDatasetLabels);

    isPieChart = $chartCanvas.attr('data-pie');

    if (myChart) {
        const elements = myChart.getElementsAtEventForMode(event, 'point', { intersect: true });

        if (elements && elements.length) {
            const canvasPosition = $chartCanvas[0].getBoundingClientRect();
            let x = e.clientX - canvasPosition.left;
            let y = e.clientY - canvasPosition.top;

            console.log(myChart);
            const index = elements[0].index;
            const datasetIndex = elements[0].datasetIndex;
            const label = myChart.data.labels[index];
            const value = myChart.data.datasets[datasetIndex].data[index];
            const datasetName = myChart.data.datasets[datasetIndex].label;

            console.log('Index', index, myChart.data.datasets[datasetIndex]);

            if (myChart.scales.x) {
                const xAxisYPosition = myChart.scales.x.bottom;
                const yAxisYPosition = myChart.scales.x.left;
            }

            $('#popupChart').remove();

            let popupWidth = 150;
            let popupHeight = 50;

            // X
            if (x + popupWidth > canvasPosition.width) {
                x = canvasPosition.width - popupWidth;
            }

            // Y
            if (y + popupHeight > canvasPosition.height) {
                y = canvasPosition.height - popupHeight;
            }

            const popup = $(`
                <div id="popupChart" style="display: block !important; position: absolute; top: ${y + 10}px; left: ${x + 10}px">
                    Label: ${label}<br/>Value: ${value}
                </div>`);

            $chartCanvas.closest('.isResizable.active-element').append(popup);

            if (extraDataYLabel.length > 0) {
                for (const item of extraDataYLabel) {
                    if (datasetName === item.datasetName && +item.y === value && label === item.x) {
                        if (item.title.length > 0) {
                            $('#popupChart').append(`<div><strong>Title:</strong> ${item.title}</div>`);
                        }
                        if (item.text.length > 0) {
                            $('#popupChart').append(`<div><strong>Text:</strong> ${item.text}</div>`);
                        }
                        if (item.link.length > 0) {
                            $('#popupChart').append(`<div><strong>Link:</strong> <a href="${item.link}" target="_blank">Link</a></div>`);
                        }
                    }
                }
            }
        }
    }

    $('.chart-container canvas').removeClass('active-element');
    $chartCanvas.addClass('active-element');
    canvas = $chartCanvas;

    // Update the myChart variable
    myChart = myChartInstances[canvas.attr('id')];

    const myData = getChartData(canvas, extraDataYLabel, extraDataXLabel, title, $chartCanvas.attr('data-datasets-labels'));
    console.log('Данные графика', myData);
    const datasetsTable = myData.datasets;
    const labalsTable = myData.labels;

    console.log(myChart);

    if (myData.extraX.length > 0 || myChart.scales.x) {
        const canvasPosition = $chartCanvas[0].getBoundingClientRect();
        let x = e.clientX - canvasPosition.left;
        let y = e.clientY - canvasPosition.top;

        const xAxisYPosition = myChart.scales.x.bottom;

        console.log(xAxisYPosition);
        const pieLabels = [];
        let labelText;
        if (Math.abs(y - xAxisYPosition) <= 20) {
            const ticks = myChart.scales.x.ticks;
            console.log(ticks);
            for (let i = 0; i < ticks.length; i++) {
                const tickXPosition = myChart.scales.x.getPixelForTick(i);
                if (Math.abs(x - tickXPosition) <= 20) {
                    console.log("Click by X:", myChart.data.labels[i]);
                    labelText = myChart.data.labels[i];

                    if (typeof labelText !== "undefined") {
                        pieData = []
                        myChart.config._config.data.datasets.forEach(function (dataset) {
                            if (dataset.data.length > i) {
                                pieLabels.push(dataset.label);
                                pieData.push(dataset.data[i]);
                            }
                        });
                        let popupWidth = 150;
                        const popup = $(`
                            <div id="popupChart" style="display: block !important; position:absolute; top: 0px; left: ${x}px">
                                <strong>Label:</strong> ${labelText}
                            </div>`
                        );
                        $chartCanvas.closest('.isResizable.active-element').append(popup);

                        if (extraDataXLabel.length > 0) {
                            for (const item of extraDataXLabel) {
                                if (labelText === item.label) {
                                    if (item.title.length > 0) {
                                        $('#popupChart').append(`<div><strong>Title:</strong> ${item.title}</div>`);
                                    }
                                    if (item.text.length > 0) {
                                        $('#popupChart').append(`<div><strong>Text:</strong> ${item.text}</div>`);
                                    }
                                    if (item.link.length > 0) {
                                        $('#popupChart').append(`<div><strong>Link:</strong> <a href="${item.link}" target="_blank">Link</a></div>`);
                                    }
                                }
                            }
                        }

                        const popupHeight = $('#popupChart').height();
                        // X
                        if (x + popupWidth > $chartCanvas.width()) {
                            x = e.clientX - canvasPosition.left - popupWidth;
                        }
                        const yAxis = e.clientY - canvasPosition.top - popupHeight;

                        $('#popupChart').css({
                            top: `${yAxis - 30}px `,
                            left: `${x}px`
                        });
                    }
                }
            }

            $('.block-drag.active-element  #myPieChart').remove();
            $('.block-drag.active-element #pieChartWrapper').remove();
        }
    }
    if (myChart) {
        datasetIndex = myChart.id;
    } else {
        datasetIndex = $chartCanvas.parent().attr('index');
    }
    $('.output table').remove();
    $('#loadDataFromTable').hide();

    // editChart(datasetIndex, myChart, myData);
    editChart(datasetIndex, myChart, myData, extraDataYLabel, extraDataXLabel, title);
});



// $(document).on('click', '.chart-container canvas', function (e) {
//     e.preventDefault();
//
//         $('#popupChart').remove();
//
//     let dataExtraxAttribute = $(this).attr('data-extrax');
//     let extraDataXLabel = dataExtraxAttribute ? JSON.parse(dataExtraxAttribute) : [];
//
//     let dataExtraYAttribute = $(this).attr('data-extray');
//     let extraDataYLabel = dataExtraYAttribute ? JSON.parse(dataExtraYAttribute) : [];
//
//     console.log('LABeLS X', extraDataYLabel)
//
//     $(this).closest('.chart-container').attr('style', 'width:100%;');
//
//     let titleCh = $(this).attr('data-chart-title');
//     let title = titleCh ? JSON.parse(titleCh) : {display: false, text: ""};
//
//     if(typeof title == "undefined") {
//         title = {
//             display: false,
//             text: "",
//         }
//     }
//
//     let isDatasetLabels = $(this).attr('data-datasets-labels') === "true";
//
//     console.log(isDatasetLabels)
//
//     $('#show-datasets').prop('checked', isDatasetLabels);
//
//     isPieChart = $(this).attr('data-pie');
//
//     if(myChart) {
//         // Points chart
//       var  elements = myChart.getElementsAtEventForMode(event, 'point', { intersect: true });
//
//     if (elements && elements.length) {
//         let canvasPosition = $(this)[0].getBoundingClientRect();
//         let x = e.clientX - canvasPosition.left;
//         let y = e.clientY - canvasPosition.top;
//
//         console.log(myChart)
//         var index = elements[0].index;
//         var datasetIndex = elements[0].datasetIndex;
//         var label = myChart.data.labels[index];
//         var value = myChart.data.datasets[datasetIndex].data[index];
//         let datasetName = myChart.data.datasets[datasetIndex].label;
//
//         console.log('Index', index, myChart.data.datasets[datasetIndex])
//
//         if(myChart.scales.x) {
//             var xAxisYPosition = myChart.scales.x.bottom;
//             var yAxisYPosition = myChart.scales.x.left;
//         }
//             $('#popupChart').remove();
//
//             let popupWidth = 150;
//             let popupHeight = 50;
//
//             // X
//             if (x + popupWidth > canvasPosition.width) {
//                 x = canvasPosition.width - popupWidth;
//             }
//
//             // Y
//             if (y + popupHeight > canvasPosition.height) {
//                 y = canvasPosition.height - popupHeight;
//             }
//
//         let popup = $(
//             `<div id="popupChart" style="display: block !important; position: absolute; top: ${y + 10}px; left: ${x + 10}px">
//                   Label: ${label}<br/>Value: ${value}
//              </div>`);
//
//         $(this).closest('.isResizable.active-element').append(popup);
//
//         if (extraDataYLabel.length > 0) {
//             for (let i = 0; i < extraDataYLabel.length; i++) {
//                 console.log('datasetName', extraDataYLabel[i].datasetName, datasetName);
//                 console.log('Value Y',  +extraDataYLabel[i].y, value);
//                 console.log('Value x', label == extraDataYLabel[i].x);
//
//                 if (datasetName == extraDataYLabel[i].datasetName && +extraDataYLabel[i].y == value
//                 && label == extraDataYLabel[i].x && extraDataYLabel[i].title.length > 0) {
//                     console.log('APPPENDDDD')
//                     $('#popupChart').append(`
//                   <div> <strong>Title:</strong> ${extraDataYLabel[i].title} </div>
//                 `);
//                 }
//                 if (datasetName == extraDataYLabel[i].datasetName
//                     && +extraDataYLabel[i].y == value
//                     && label == extraDataYLabel[i].x
//                     && extraDataYLabel[i].text.length > 0) {
//                     $('#popupChart').append(`
//                   <div> <strong>Text:</strong> ${extraDataYLabel[i].text} </div>
//                 `);
//                 }
//                 if (datasetName == extraDataYLabel[i].datasetName
//                     && +extraDataYLabel[i].y == value
//                     && label == extraDataYLabel[i].x
//                     && extraDataYLabel[i].link.length > 0) {
//                     $('#popupChart').append(`
//                   <div> <strong>Link:</strong> <a href="${extraDataYLabel[i].link}" target="_blank">Link</a> </div>
//                 `);
//                 }
//             }
//         }
//
//     }
// }
//     $('.chart-container canvas').removeClass('active-element');
//     $(this).addClass('active-element');
//     canvas = $(this);
//
//     // Update the myChart variable
//     myChart = myChartInstances[canvas.attr('id')];
//
//     myData = getChartData(canvas, extraDataYLabel, extraDataXLabel, title, $(this).attr('data-datasets-labels'));
//     console.log('Данные графика', myData);
//     datasetsTable = myData.datasets;
//     labalsTable = myData.labels;
//
//     console.log(myChart);
//
//     if(myData.extraX.length > 0 || myChart.scales.x) {
//         var canvasPosition = $(this)[0].getBoundingClientRect();
//         var x = e.clientX - canvasPosition.left;
//         var y = e.clientY - canvasPosition.top;
//
//         var xAxisYPosition = myChart.scales.x.bottom;
//
//         console.log(xAxisYPosition)
//         var pieLabels = [];
//         var labelText;
//         if (Math.abs(y - xAxisYPosition) <= 20) {
//             var ticks = myChart.scales.x.ticks;
//             console.log(ticks)
//             for (var i = 0; i < ticks.length; i++) {
//                 var tickXPosition = myChart.scales.x.getPixelForTick(i);
//                 if (Math.abs(x - tickXPosition) <= 20) {
//                     console.log("Click by X:", myChart.data.labels[i]);
//                     labelText = myChart.data.labels[i];
//
//                     if (typeof labelText !== "undefined") {
//                         pieData = []
//                         myChart.config._config.data.datasets.forEach(function(dataset) {
//                             if (dataset.data.length > i) {
//                                 pieLabels.push(dataset.label);
//                                 pieData.push(dataset.data[i]);
//                             }
//                         });
//                         let popupWidth = 150;
//                         let popup = $(
//                             `<div id="popupChart" style="display: block !important; position:absolute;
//             top: 0px; left: ${x}px">
//             <strong>Label:</strong> ${labelText}
//          </div>`
//                         );
//                         $(this).closest('.isResizable.active-element').append(popup);
//
//                         if (extraDataXLabel.length > 0) {
//                             for (let i = 0; i < extraDataXLabel.length; i++) {
//                                 if (labelText == extraDataXLabel[i].label && extraDataXLabel[i].title.length > 0) {
//                                     $('#popupChart').append(`
//                   <div> <strong>Title:</strong> ${extraDataXLabel[i].title} </div>
//                 `);
//                                 }
//                                 if (labelText == extraDataXLabel[i].label && extraDataXLabel[i].text.length > 0) {
//                                     $('#popupChart').append(`
//                   <div>  <strong>Text:</strong> ${extraDataXLabel[i].text} </div>
//                 `);
//                                 }
//                                 if (labelText == extraDataXLabel[i].label && extraDataXLabel[i].text.length > 0) {
//                                     $('#popupChart').append(`
//                   <div> <strong>Link:</strong>  <a href="${extraDataXLabel[i].link}" target="_blank">Link</a> </div>
//                 `);
//                                 }
//                             }
//                         }
//
//                         let popupHeight = $('#popupChart').height();
//                         // X
//                         if (x + popupWidth > canvas.width()) {
//                             x = e.clientX - canvasPosition.left - popupWidth;
//                         }
//                         let yAxis = e.clientY - canvasPosition.top - popupHeight;
//
//                         $('#popupChart').css({
//                             top: `${yAxis - 30}px `,
//                             left: `${x}px`
//                         });
//                     }
//                 }
//             }
//
//             $('.block-drag.active-element  #myPieChart').remove();
//             $('.block-drag.active-element #pieChartWrapper').remove();
//
//   // if (isPieChart == true) {
//   //   if(pieLabels.length && pieData.length > 0 ) {
//   //
//   //       console.log('PIEEEE', pieData)
//   //       var pieCanvas = $('<canvas id="myPieChart"></canvas>');
//   //       let title = $(`<span id="titleChart"> Label: ${labelText} </span>`)
//   //       var newWrapper = $('<div id="pieChartWrapper"></div>');
//   //       newWrapper.append(title);
//   //       newWrapper.append(pieCanvas);
//   //       $(this).closest('.isResizable').append(newWrapper);
//   //
//   //       $(this).closest('.chart-container').attr('style', 'width:69%;');
//   //
//   //       // create pie chart <canvas>
//   //       var ctxPie = pieCanvas[0].getContext('2d');
//   //       var pieChart = new Chart(ctxPie, {
//   //           type: 'pie',
//   //           data: {
//   //               labels: pieLabels,
//   //               datasets: [{
//   //                   data: pieData,
//   //                   backgroundColor: [
//   //                       '#FF6384','#36A2EB','#FFCE56','#4BC0C0',
//   //                       '#9966FF','#FF9999','#66FF66','#FF66B2',
//   //                       '#FFD700','#C71585'
//   //                   ]
//   //               }]
//   //           },
//   //           options: {
//   //               plugins: {
//   //                   legend: {
//   //                       display: false
//   //                   },
//   //               }
//   //           }
//   //       });
//   //       pieChart.update();
//   //   }
//   //   }
//
//         }
//     }
//     if (myChart) {
//         datasetIndex = myChart.id
//     } else {
//         datasetIndex = $(this).parent().attr('index')
//     }
//     $('.output table').remove();
//     $('#loadDataFromTable').hide();
//
//     // editChart(datasetIndex, myChart, myData);
//     editChart(datasetIndex, myChart, myData, extraDataYLabel, extraDataXLabel, title)
// });
function getChartData(canvas, extraDataYLabel, extraDataXLabel, title, isDatasetsLabels) {
    datasetIndex = canvas.parent().attr('index');
    var chartId = canvas.parent().find('canvas').attr('id');

    console.log('extraY', extraDataYLabel);
    console.log('extraX', extraDataXLabel);

    var chart = myChartInstances[chartId];


    if (chart) {
        let datasets = chart.config.data.datasets;
      // console.log('GET CHARTDATA', chart)

        myData = {
            labels: chart.config.data.labels,
            datasets: [],
            titleChart: title,
            datasetsLabels: isDatasetsLabels,
            extraX: extraDataXLabel,
            extraY: extraDataYLabel,
        };

        for (var i = 0; i < datasets.length; i++) {
            var dataset = datasets[i];
                myData.datasets.push({
                    // titleChart: title,
                    // extraX: extraDataXLabel,
                    // extraY: extraDataYLabel,
                    label: dataset.label,
                    fill: dataset.fill,
                    backgroundColor: dataset.backgroundColor,
                    borderColor: dataset.borderColor,
                    data: dataset.data,
                })
        }
    } else {
        let config = JSON.parse(canvas.attr('data-chart-config'));
        let lab = canvas.attr('data-chart-labels');
        let t = canvas.attr('data-chart-type');

        let extraY = JSON.parse(canvas.attr('data-extray'));
        let extraX = JSON.parse(canvas.attr('data-extrax'));
        let title = JSON.parse(canvas.attr('data-chart-title'));
        datasetsLabels = canvas.attr('data-datasets-labels');

        myData = {
            chartTitle: title,
            datasetsLabels: datasetsLabels,
            labels: lab.replaceAll('"', '').split(','),
            datasets: config,
            type: t,
            extraY: extraY,
            extraX: extraX,
            datasetsLabels: isDatasetsLabels,
        };
    }

    return myData;
}

$(document).on('click', '.add-info-xlabel', function() {
    let extraBlock = ``;
    labelsX = $('.x-axis').val().split(',');
    extraBlock += `<div class="extra-data-block">
                <div class="select-block">
                    <div class="select-title">Label:</div>
                    <div class="select-labels">
                        <select class="field__select" name="x-label-name" id="x-label-name">
                          <option value="" >Choose label x axis</option>`
    for(let i = 0; i < labelsX.length; i++) {
        extraBlock += `<option value="${labelsX[i]}">${labelsX[i]}</option>`
    }
    extraBlock += `</select>
                    </div>
                </div>
                <div class="select-block">
                    <div class="select-title">Title:</div>
                    <input type="text" class="field__select label-x-title" value="">
                </div>
                <div class="select-block">
                    <div class="select-title">Text:</div>
                    <input type="text" class="field__select label-x-text" value="">
                </div>
                <div class="select-block">
                    <div class="select-title">Link:</div>
                    <input type="text" class="field__select label-x-link" value="">
                </div>
                <button class="save-extra-x-label" id="save-extra-x-label">Save</button>
            </div>`
    $('.extra-data-block-wrapper').prepend(extraBlock);
})

$(document).on('change', '#x-label-name', function() {
    $(this).closest('.extra-data-block').find('#save-extra-x-label').text('Save');
})

$(document).on('change', '.label-x-title', function() {
    $(this).closest('.extra-data-block').find('#save-extra-x-label').text('Save');
})

$(document).on('change', '.label-x-text', function() {
    $(this).closest('.extra-data-block').find('#save-extra-x-label').text('Save');
})

$(document).on('change', '.label-x-link', function() {
    $(this).closest('.extra-data-block').find('#save-extra-x-label').text('Save');
})

$(document).on('change', '.label-y-title', function() {
    $(this).closest('.extra-data-block').find('#save-extra-y-label').text('Save');
})
$(document).on('change', '.label-y-text', function() {
    $(this).closest('.extra-data-block').find('#save-extra-y-label').text('Save');
})
$(document).on('change', '.label-y-link', function() {
    $(this).closest('.extra-data-block').find('#save-extra-y-label').text('Save');
})

$(document).on('click', '#save-extra-x-label', function() {
    let dataExtraxAttribute = $('.chart-container canvas.active-element').attr('data-extrax');
    let extraDataXLabel = dataExtraxAttribute ? JSON.parse(dataExtraxAttribute) : [];

    let label = $(this).parent().find('#x-label-name').val();
    let extraTitle = $(this).parent().find('.label-x-title').val().trim() || "";
    let extraText = $(this).parent().find('.label-x-text').val().trim() || "";
    let extraLink = $(this).parent().find('.label-x-link').val().trim() || "";

    if(label.length > 0) {
        const index = extraDataXLabel.findIndex(obj => obj.label == label);

        if (index === -1) {
            let obj = {
                label: label,
                title: extraTitle,
                text: extraText,
                link: extraLink
            }
            extraDataXLabel.push(obj);
            $('.chart-container canvas.active-element').attr('data-extrax', JSON.stringify(extraDataXLabel));
        }
    }
    $(this).text('Saved');
})

$(document).on('change', '#chart-title', function() {
    if($(this).prop('checked') == true) {
        $('.chart-title-field').show();
        $('.chart-title-field input').val('');
    } else {
        $('.chart-title-field').hide();
        $('.chart-title-field input').val('');
    }
});

$(document).on('change', '#show-datasets', function() {
    if($(this).prop('checked') == true) {
        $('.label-show-datasets').text('Hide datasets title:');
        datasetsLabels = true;
    } else {
        $('.label-show-datasets').text('Show datasets title:');
        datasetsLabels = false;
    }

});


$(document).on('change', '.chart-title-field input', function() {
    chartTitle = {
        'display': $('#chart-title').prop('checked'),
        'text': $(this).val(),
    }
    // console.log(chartTitle)
})

$(document).on('change', '#pie-chart', function() {
    isPieChart = $(this).prop('checked');
})


$(document).on('click', '#save-extra-y-label', function() {
    let dataExtrayAttribute = $('.chart-container canvas.active-element').attr('data-extray');
    let extraDataYLabel = dataExtrayAttribute ? JSON.parse(dataExtrayAttribute) : [];
    let extraTitle = $(this).parent().find('.label-y-title').val().trim() || "";
    let extraText = $(this).parent().find('.label-y-text').val().trim() || "";
    let extraLink = $(this).parent().find('.label-y-link').val().trim() || "";
    let datasetName = $(this).closest('.dataset-block').find('.dataset-name').val().trim();
    // console.log('PPPP', $(this).closest('.dataset-coordinate-item').find('.y-axis').val())
    let yAxis = $(this).closest('.dataset-coordinate-item').find('.y-axis').val();

    let indexXAxis = $(this).closest('.dataset-coordinate-item').index();

    console.log(extraDataYLabel, yAxis, indexXAxis);
    let xAxis = $('.x-axis').val().split(',')[indexXAxis];

    console.log('labels y', extraText, extraTitle, xAxis)

    if(yAxis.length > 0) {
        const index = extraDataYLabel.findIndex(obj => obj.datasetName == datasetName
            && obj.y == yAxis
            && obj.x == xAxis);
        console.log(index)
        if (index === -1) {
            let obj = {
                datasetName: datasetName,
                y: yAxis,
                x: xAxis,
                title: extraTitle,
                text: extraText,
                link: extraLink
            }
            extraDataYLabel.push(obj);
            $('.chart-container canvas.active-element').attr('data-extray', JSON.stringify(extraDataYLabel));
        }
        else {
            extraDataYLabel[index].title = extraTitle;
            extraDataYLabel[index].text = extraText;
            extraDataYLabel[index].link = extraLink;
            console.log('tut', extraDataYLabel[index].title)
            $('.chart-container canvas.active-element').attr('data-extray', JSON.stringify(extraDataYLabel));
        }
    }

    $(this).text('Saved');
})

$(document).on('click', '.add-dataset', function () {
    countDataSet++;
    let datasetBlock = `<div class="dataset-block">
                     <div class="delete-dataset" style="position: relative;margin-right: 5px;
                        margin-left: auto;">
                        Delete Dataset
                    </div>
                       <div class="chart-color">
                            <div class="select-title">Background Color</div>
                            <div class="global-color-wrapper chart-color-block" id="global-color">
                                <div class="select-title">Color</div>
                                <div class="hole-color-chart-back">
                                    <input id="shape-color-chart-back" type="color" value="#4461F2" placeholder="Global color">
                                </div>
                            </div>
                        </div>
                        <div class="chart-color">
                            <div class="select-title">Border color</div>
                            <div class="global-color-wrapper chart-color-block" id="global-color">
                                <div class="select-title">Color</div>
                                <div class="hole-color-chart-border">
                                    <input id="shape-color-chart-border" type="color" value="#4461F2" placeholder="Global color">
                                </div>
                            </div>
                        </div>
                    <div class="dataset-wrapper">
                        <div class="select-title">Title Dataset ${countDataSet}:</div>
                        <input type="text" placeholder="Enter dataset" class="field__select dataset-name">
                    </div>
                    <div class="dataset-btn-block">
                        <div class="add-dataset-coordinate" style="position: relative">+ Add Coordinate</div>
                        <div class="delete-dataset-coordinate" style="position: relative">Delete Coordinate</div>
                    </div>

                    <div class="dataset-coordinate">
                      <div class="dataset-coordinate-item">
                            <div class="y-axis-block">
                                <div class="select-title">Y axis:</div>
                                <input type="text" class="field__select y-axis">
                            </div>
                             <div class="extra-info-y-axis">+Add extra info</div>
                        </div>
                       <div class="dataset-coordinate-item">
                            <div class="y-axis-block">
                                <div class="select-title">Y axis:</div>
                                <input type="text" class="field__select y-axis">
                            </div>
                             <div class="extra-info-y-axis">+Add extra info</div>
                        </div>
                    </div>
                </div>`;

    $('.select-block-chart').append(datasetBlock);
});

$(document).on('click', '.extra-info-y-axis', function() {
    $(this).addClass('active');
    let extraBlock = ``;
    extraBlock = `<div class="extra-data-block">
      <div class="select-block">
          <div class="select-title">Title:</div>
             <input type="text" class="field__select label-y-title" value="">
          </div>
      <div class="select-block">
          <div class="select-title">Text:</div>
             <input type="text" class="field__select label-y-text" value="">
          </div>
      <div class="select-block">
          <div class="select-title">Link:</div>
             <input type="text" class="field__select label-y-link" value="">
          </div>
      <button class="save-extra-y-label" id="save-extra-y-label">Save</button>
    </div>`

    if($(this).parent().find('.extra-data-block').length == 0) {
        $(this).parent().append(extraBlock);
        $(this).text('-Delete exta info');
    } else {
        $(this).closest('.dataset-coordinate-item').find('.extra-data-block').remove();
        $(this).text('+Add exta info');
        $(this).removeClass('active');
        if((this).parent().find('.extra-data-block').length == 0) {
            let datasetName = $(this).closest('.dataset-block').find('.dataset-name').val().trim();
            let yAxis = $(this).closest('.dataset-coordinate-item').find('.y-axis').val().trim();
            // extraDataYLabel = extraDataYLabel.filter((item) => !(item.datasetName === datasetName && item.y === yAxis));
        }
    }
})

$(document).on('click', '.add-dataset-coordinate', function () {
    let axis = `<div class="dataset-coordinate-item">
                <div class="y-axis-block">
                  <div class="select-title">Y axis:</div>
                  <input type="text" class="field__select y-axis">
                </div>
                 <div class="extra-info-y-axis">+Add extra info</div>
              </div>`;
    $(this).parent().parent().find('.dataset-coordinate').append(axis);
});

$(document).on('click', '.delete-dataset', function () {
    $(this).parent().remove();
});


$(document).on('click', '.delete-dataset-coordinate', function () {
    $(this).parent().parent().find('.dataset-coordinate-item').last().remove();
});


$(document).ready(function () {
    $('.add-dataset').on('click', function () {
        const newDataset = {
            label: '',
            data: []
        };
        datasets.push(newDataset);
        updateDatasetForm();
    });

    $(document).on('click', '.delete-dataset', function () {
        datasetIndex = $(this).closest('.dataset-block').index();
        datasets.splice(datasetIndex, 1);
        updateDatasetForm();
    });

    //BUILD DATA
    $('#build-chart').on('click', function () {
        const xInputValue = $('.x-axis').val();
        const labels = xInputValue.split(',');
        const titleChart = $('.chart-title').val();
        console.log('BUILD myData', myData)
        console.log('BUILD myChart', myChart);
        myChart.config._config.options.plugins.title.display = $('#chart-title').prop('checked');
        myChart.config._config.options.plugins.title.text = $('.chart-title').val();
        myChart.config._config.options.plugins.legend.display = $('#show-datasets').prop('checked');

        chartTitle = {
            display: $('#chart-title').prop('checked'),
            text: $('.chart-title').val(),
        }

        datasets = [];
        // y-axis
        $('.dataset-block').each(function (index) {
            const datasetName = $(this).find('.dataset-name').val();
            const yInputValues = $(this).find('.y-axis');
            const typeChart = $('#type-chart').find(':selected').val();
            const datasetData = [];
            const borderColor = $(this).find('#shape-color-chart-border').val();
            const backColor = $(this).find('#shape-color-chart-back').val();

            yInputValues.each(function () {
                datasetData.push(parseFloat($(this).val()));
            });


            let dataExtraxAttribute = $('.chart-container canvas.active-element').attr('data-extrax');
            let extraDataXLabel = dataExtraxAttribute ? JSON.parse(dataExtraxAttribute) : [];

            let dataExtraYAttribute = $('.chart-container canvas.active-element').attr('data-extray');
            let extraDataYLabel = dataExtraYAttribute ? JSON.parse(dataExtraYAttribute) : [];
            let title;

            isPieChart = $('#pie-chart').prop('checked');
            $('.chart-container canvas.active-element').attr('data-pie', isPieChart);

            if(typeof chartTitle == 'undefined') {
                let titleChart = $('.chart-container canvas.active-element').attr('data-chart-title');
                title = titleChart ? JSON.parse(titleChart)
                    : {
                        display: false,
                        text: ""
                    };
            } else {
                title = chartTitle;
            }

            $('.chart-container canvas.active-element').attr('data-datasets-labels', $('#show-datasets').prop('checked'));

            const newDataset = {
                // chartTitle: title,
                label: datasetName,
                data: datasetData,
                type: typeChart,
                backgroundColor: backColor,
                borderColor: borderColor,
                // extraX: extraDataXLabel,
                // extraY: extraDataYLabel,
                // isPieChart: isPieChart,
            };
            datasets.push(newDataset);

           // console.log('DATASETS', datasets)

            $('.chart-container canvas.active-element').attr('data-chart-config', JSON.stringify(datasets));
            $('.chart-container canvas.active-element').attr('data-chart-labels', JSON.stringify(xInputValue));
            $('.chart-container canvas.active-element').attr('data-chart-type', typeChart);
            $('.chart-container canvas.active-element').attr('data-chart-title', titleChart);
            $('.chart-container canvas.active-element').attr('data-datasets-labels', $('#show-datasets').prop('checked'));
            $('.chart-container canvas.active-element').attr('data-extraY', JSON.stringify(extraDataYLabel));
            $('.chart-container canvas.active-element').attr('data-extraX', JSON.stringify(extraDataXLabel));
            $('.chart-container canvas.active-element').attr('data-chart-title', JSON.stringify(title));
            $('.chart-container canvas.active-element').attr('data-pie', isPieChart);
           //  console.log('BUILD CHART myChart', myChart)

            if ( typeof myChart !== "undefined") {
                myChart.data.datasets = datasets;
                myChart.data.labels = labels;
                myChart.update();

                datasetsTable = myChart.data.datasets;
                labalsTable = myChart.data.labels;
            }
        });
        myChart.update()
    });

    function updateDatasetForm() {
        const datasetBlockTemplate = $('#dataset-block-template').html();
        const datasetBlockContainer = $('.dataset-block-container');
        datasetBlockContainer.empty();

        datasets.forEach(function (dataset, index) {
            const datasetBlock = $(datasetBlockTemplate);
            datasetBlock.find('.dataset-name').attr('placeholder', 'Dataset ' + (index + 1));
            datasetBlockContainer.append(datasetBlock);
        });
    }
});

function editChart(datasetIndex, myChart, myData, extraDataYLabel, extraDataXLabel, title) {
    // const datasetBlockContainer = $('.select-block-chart');
    const chartId = $('.chart-container canvas.active-element').attr('id');
    // console.log('EDIT CHART extraDataXLabel', extraDataXLabel);

    if (chartId) {
        myChart = myChartInstances[chartId];
        if (myChart) {
            if (typeof myChart.data.datasets[0].type !== 'undefined') {
                $('#type-chart').val(myChart.data.datasets[0].type);
            } else {
                $('#type-chart').val('line');
            }
        } else {
            $('#type-chart').val(myData.type);
            myChart = new Chart(document.getElementById(chartId).getContext('2d'), {
                type: 'line',
                data: myData
            });

            // Save the chart instance in myChartInstances
            myChartInstances[chartId] = myChart;
        }

        const datasetBlock = $(`#${chartId}`).closest('.dataset-block');
        $('.x-axis').val(myData.labels.join(','));
        let labels = myData.labels;

        // console.log('myData.datasets', myData.datasets);

        if(title) {
            $('#chart-title').prop('checked', title.display);
            $('.chart-title').val(`${title.text}`);
            if(title.display) {
                $('.chart-title-field').show();
            } else {
                $('.chart-title-field').hide();
            }
        }

        if (myData.datasets) {
            $('.select-block-chart').empty();
            $('.extra-data-block-wrapper').empty();
            let c = ``;
            let blockX = ``;
            for (let i = 0; i < myData.datasets.length; i++) {

                if (myData.extraX.length > 0) {

                    pieData = myData.extraX
                    // console.log('pieDATA', pieData);
                    let blockX = '';

                    for (let y = 0; y < myData.extraX.length; y++) {
                        blockX += `<div class="extra-data-block">
        <div class="select-block">
            <div class="select-title">Label:</div>
            <div class="select-labels">
                <select class="field__select" name="x-label-name" id="x-label-name">`;

                        for (let k = 0; k < labels.length; k++) {
                            blockX += `<option value="${labels[k]}" ${labels[k] === myData.extraX[y].label ? 'selected' : ''}>
            ${labels[k]}
        </option>`;
                        }

                        blockX += `</select></div></div>
        <div class="select-block">
            <div class="select-title">Title:</div>
            <input type="text" class="field__select label-x-title" value="${myData.extraX[y].title}">
        </div>
        <div class="select-block">
            <div class="select-title">Text:</div>
            <input type="text" class="field__select label-x-text" value="${myData.extraX[y].text}">
        </div>
        <div class="select-block">
            <div class="select-title">Link:</div>
            <input type="text" class="field__select label-x-link" value="${myData.extraX[y].link}">
        </div>
        <button class="save-extra-x-label" id="save-extra-x-label">Save</button>
    </div>`;
                    }

                    $('.extra-data-block-wrapper').html(blockX);
                }
                let item = `<div class="dataset-block">
                    <div class="delete-dataset" style="position: relative;margin-right: 5px;margin-left: auto;">
                        Delete Dataset
                    </div>
                     <div class="chart-color">
                            <div class="select-title">Background Color</div>
                            <div class="global-color-wrapper chart-color-block" id="global-color">
                                <div class="select-title">Color</div>
                                <div class="hole-color-chart-back">
                                    <input id="shape-color-chart-back" type="color" value="${myData.datasets[i].backgroundColor}" placeholder="Global color">
                                </div>
                            </div>
                        </div>
                        <div class="chart-color">
                            <div class="select-title">Border color</div>
                            <div class="global-color-wrapper chart-color-block" id="global-color">
                                <div class="select-title">Color</div>
                                <div class="hole-color-chart-border">
                                    <input id="shape-color-chart-border" type="color" value="${myData.datasets[i].borderColor}" placeholder="Global color">
                                </div>
                            </div>
                        </div>
                    <div class="dataset-wrapper">
                        <div class="select-title">Title Dataset ${i + 1}:</div>
                        <input type="text" placeholder="Enter dataset" class="field__select dataset-name" value="${myData.datasets[i].label}">
                    </div>
                    <div class="dataset-btn-block">
                        <div class="add-dataset-coordinate" style="position: relative">+ Add Coordinate</div>
                        <div class="delete-dataset-coordinate" style="position: relative">Delete Coordinate</div>
                    </div>`;

                if (myData.datasets[i].data.length > 0) {
                    item += `<div class="dataset-coordinate">`;
                    for (let k = 0; k < myData.datasets[i].data.length; k++) {
                        item += `<div class="dataset-coordinate-item">
            <div class="y-axis-block">
                <div class="select-title">Y axis:</div>
                <input type="text" class="field__select y-axis" value="${myData.datasets[i].data[k]}">
            </div> `;

                        let hasExtraData = false;

                        if (myData.extraY.length > 0) {
                            for (let j = 0; j < myData.extraY.length; j++) {
                                for (let l = 0; l < myData.labels.length; l++) {
                                    if (myData.datasets[i].data[k] == +myData.extraY[j].y
                                        && myData.datasets[i].label == myData.extraY[j].datasetName
                                        && myData.labels[l] == myData.extraY[j].x) {
                                        item += `
                            <div class="extra-info-y-axis active">-Delete extra info</div>
                            <div class="extra-data-block">
                                <div class="select-block">
                                    <div class="select-title">Title:</div>
                                    <input type="text" class="field__select label-y-title" value="${myData.extraY[j].title}">
                                </div>
                                <div class="select-block">
                                    <div class="select-title">Text:</div>
                                    <input type="text" class="field__select label-y-text" value="${myData.extraY[j].text}">
                                </div>
                                <div class="select-block">
                                    <div class="select-title">Link:</div>
                                    <input type="text" class="field__select label-y-link" value="${myData.extraY[j].link}">
                                </div>
                                <button class="save-extra-y-label" id="save-extra-y-label">Save</button>
                            </div>`;
                                        hasExtraData = true;
                                    }
                                }
                            }
                        }
                        if (!hasExtraData) {
                            item += `<div class="extra-info-y-axis">+Add extra info</div>`;
                        }
                        item += `</div>`;
                    }
                    item += `</div>`;
                } else {
                    item += `<div class="dataset-coordinate"></div>`;
                }
                item += `</div>`;
                $('.select-block-chart').append(item);
            }
        }
    }
}

$(document).on('click', '.delete-chart', function () {
    $('canvas.active-element').parent().parent().remove();
    $('#settings-chart').hide();
})


$('#tab2-chart-style #content-width').on('change', function () {
    widthChart = $(this).find(':selected').val();
    $('.isResizable.active-element').css('width', `${widthChart}`);
    $('.isResizable.active-element').parent().css('height', `auto`);
    $('.isResizable.active-element').find('canvas').css('width', '100% !important');
    $('.isResizable.active-element').find('canvas').css('height', '100% !important');
});

$('#tab3-chart-table .add-table').on('click', function () {
    const xAxis = labalsTable;
    const yAxis = datasetsTable;


    const tableHeader = `<tr>${
        xAxis.reduce((memo, entry) => {
            memo += `<th>${entry}</th>`;
            return memo;
        }, '<th></th>')
    }</tr>`;

    const tableBody = yAxis.reduce((memo, entry) => {
        const rows = entry.data.reduce((memo, entry) => {
            memo += `<td>${entry}</td>`
            return memo;
        }, '');

        memo += `<tr><td>${entry.label}</td>${rows}</tr>`;

        return memo;
    }, '');

    const table = `<table class="chart-table">${tableHeader}${tableBody}</table>`;

    if ($('.chart-table').length > 0) {
        $('.isResizable.active-element .chart-table').remove();
    }

    $('.isResizable.active-element').append(table)

})


// Upload CSV file for chart
const reader = new FileReader()

function read(input) {
    const csv = input.files[0]
    reader.readAsText(csv)
}

function determineSeparator(inputString) {
    if (inputString.includes(';')) {
        return ';';
    }
    if (inputString.includes(';') && inputString.includes(',')) {
        return ';';
    }
    if (inputString.includes(',')) {
        return ',';
    }
}

$("#fileUpload").on("change", function () {
    var file = $(this)[0].files[0];
    var fileExtension = file.name.split('.').pop().toLowerCase();

    // Проверяем расширение файла: CSV или XLSX
    if (fileExtension == 'csv' || fileExtension === 'txt' || fileExtension === 'xlsx') {
        if (typeof FileReader !== "undefined") {
            var reader = new FileReader();
            reader.onload = function (e) {
                var data = e.target.result;
                var table = $("<table />");
                var tbody = $("<tbody />");
                var thead = $("<thead />");
                var headerRow = null;

                // CSV or TXT
                if (fileExtension === 'csv' || fileExtension === 'txt') {
                    var rows = data.split("\n");

                    for (var i = 0; i < rows.length; i++) {
                        var row = $("<tr />");
                        const separator = determineSeparator(rows[i]);

                        var cells = rows[i].split(separator);
                        // var cells = rows[i].split(/[,\;]/);
                        for (var j = 0; j < cells.length; j++) {
                            var cell = $("<td />");
                            cell.html(cells[j].replace(',', '.'));
                            row.append(cell);
                        }
                        if (i === 0) {
                            headerRow = row;
                            thead.append(headerRow);
                        } else {
                            tbody.append(row);
                        }
                    }
                }
                //  XLSX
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
                                var cellElement = $("<td />").html(cellValue);
                                row.append(cellElement);
                            }

                            if (R === range.s.r) {
                                headerRow = row;
                                thead.append(headerRow);
                            } else {
                                tbody.append(row);
                            }
                        }
                    };
                    fileReader.readAsArrayBuffer(file);
                }

                table.append(thead);
                table.append(tbody);

                $(".output").html('');
                $(".output").append(table);
                $('#loadDataFromTable').show();
            };


            if (fileExtension === 'csv' || fileExtension === 'txt') {
                reader.readAsText(file);
            }

            else if (fileExtension === 'xlsx') {
                reader.readAsBinaryString(file);
            }
        } else {
            $('.error-csv').text("This browser does not support HTML5.");
            $(".output").html('');
            $('#loadDataFromTable').hide();
        }
    } else {
        $('.error-csv').text("Please upload a valid CSV or Excel file.");
        $(".output").html('');
        $('#loadDataFromTable').hide();
    }
});


function loadTableDataToEditChart() {
    const activeElement = $('.chart-container canvas.active-element');

    const datasetNames = [];
    $('.output table tbody tr').each(function () {
        datasetNames.push($(this).find('td:first-child').text());
    });

    const labels = [];
    $('.output table thead tr td').each(function (index) {
        if (index > 0) {
            labels.push($(this).text());
        }
    });

    const datasets = [];
    $('.output table tbody tr').each(function () {
        const data = [];
        $(this).find('td:not(:first-child)').each(function () {
            data.push(parseFloat($(this).text()));
        });

        const borderColor = getRandomColor();
        const backgroundColor = getRandomColorWithAlpha();

        datasets.push({
            label: datasetNames.shift(),
            data: data,
            borderColor: borderColor,
            backgroundColor: backgroundColor,
        });
    });

    $('.select-block-chart').empty();

    for (let i = 0; i < datasets.length; i++) {
        const dataset = datasets[i];
        const datasetBlock = $(`
            <div class="dataset-block">
                <div class="delete-dataset" style="position: relative;margin-right: 5px;margin-left: auto;">
                    Delete Dataset
                </div>
                <div class="chart-color">
                    <div class="select-title">Background Color</div>
                    <div class="global-color-wrapper chart-color-block" id="global-color">
                        <div class="select-title">Color</div>
                        <div class="hole-color-chart-back">
                            <input id="shape-color-chart-back" type="color" value="${dataset.backgroundColor}" placeholder="Global color">
                        </div>
                    </div>
                </div>
                <div class="chart-color">
                    <div class="select-title">Border color</div>
                    <div class="global-color-wrapper chart-color-block" id="global-color">
                        <div class="select-title">Color</div>
                        <div class="hole-color-chart-border">
                            <input id="shape-color-chart-border" type="color" value="${dataset.borderColor}" placeholder="Global color">
                        </div>
                    </div>
                </div>
                <div class="dataset-wrapper">
                    <div class="select-title">Title Dataset ${i + 1}:</div>
                    <input type="text" placeholder="Enter dataset" class="field__select dataset-name" value="${dataset.label}">
                </div>
                <div class="dataset-btn-block">
                    <div class="add-dataset-coordinate" style="position: relative">+ Add Coordinate</div>
                    <div class="delete-dataset-coordinate" style="position: relative">Delete Coordinate</div>
                </div>
                <div class="dataset-coordinate">
                </div>
            </div>
        `);

        //  dataset-block in .select-block-chart
        $('.select-block-chart').append(datasetBlock);

        // Заполняем значениями из datasets
        const datasetCoordinates = datasetBlock.find('.dataset-coordinate');
        for (let j = 0; j < dataset.data.length; j++) {
            const coordinateItem = $(`
                <div class="dataset-coordinate-item">
                    <div class="y-axis-block">
                        <div class="select-title">Y axis:</div>
                        <input type="text" class="field__select y-axis" value="${dataset.data[j]}">
                    </div>
                     <div class="extra-info-y-axis">+Add extra info</div>
                </div>
            `);

            datasetCoordinates.append(coordinateItem);
        }
    }

    activeElement.attr('data-chart-labels', JSON.stringify(labels));
    activeElement.attr('data-chart-config', JSON.stringify(datasets));
    activeElement.attr('data-chart-type', datasets[0].type);
    $('.x-axis').val(labels.join(','));
}

// Function to generate a random color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function getRandomColorWithAlpha() {
    const color = getRandomColor();
    return color
}


// Назначаем обработчик события для кнопки загрузки данных из таблицы
$("#loadDataFromTable").on("click", function () {
    loadTableDataToEditChart();
});

