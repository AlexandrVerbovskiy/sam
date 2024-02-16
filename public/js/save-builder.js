var zip;
var builderName = "";
var companyId = "";
var link;

var saveJson = [];

$(document).on('input', '.name-builder', function () {
    builderName = $(this).val();
    if (($(this).val().length > 0) && (companyId.length > 0) && (companyId !== "choose company")) {
        $('.save-btn-builder-form').attr('disabled', false);
    } else {
        $('.save-btn-builder-form').attr('disabled', true);
    }
})
$(document).on('change', '#company-name', function () {
    companyId = $(this).find(':selected').val();
    //  console.log(companyId)
    if ((companyId !== "choose company") && (builderName.length > 0)) {
        $('.save-btn-builder-form').attr('disabled', false);
    } else {
        $('.save-btn-builder-form').attr('disabled', true);
    }
})

// Parse Style from block
var collectedStyles = '';
var zip;
$(document).off('click', '.save-btn-builder-form').on('click', '.save-btn-builder-form', async function () {
    $('.box-builder').removeClass('loader-hidden');
    localStorage.setItem('isSave', true);

    console.log('isSAVE', localStorage.getItem('isSave'));

    var buildMainField = $('.build-main-field .drop-wrapper');
    var tempContainer = $('<div>');
    buildMainField.children().each(function () {
        tempContainer.append($(this).clone());
    });

    var fullHtmlCode = tempContainer.html();

    var containerElement = $('.drop-wrapper')[0];
    $('.drop-wrapper').css('min-height', 'max-content');
    $('.drop-wrapper').children().removeClass('.active-element')

    var canvas = document.createElement('canvas');
    var context = canvas.getContext('2d');

    canvas.width = containerElement.offsetWidth;
    canvas.height = containerElement.offsetHeight;

    html2canvas(containerElement).then(function (canvas) {
        link = document.createElement('img');
        link.src = canvas.toDataURL('image/jpeg');

        return new Promise((resolve) => {
            link.onload = resolve;
        });
    }).then(async () => {
        await addData(fullHtmlCode);

        getZipFile(fullHtmlCode, async function (zipe) {

            var formData = new FormData();
            formData.append('name', builderName);
            formData.append('data', fullHtmlCode.replaceAll('active-element', ''));
            formData.append('company_id', companyId);
            formData.append('preview', link.src);

            var dataObjString = JSON.stringify(builderJson);
            formData.append('data_obj', dataObjString);

            var zipBlob = new Blob([await zipe.generateAsync({type: 'blob'})], {type: 'application/zip'});
            formData.append('zip', zipBlob, `${builderName}.zip`);

            await $.ajax({
                url: '/builder',
                method: 'POST',
                data: formData,
                processData: false,
                contentType: false,
                success: function (response) {
                    // console.log('RESPONSE', response);
                    let builder = response.data.builder.json;
                    let id = response.data.builder.id;
                    $('.box-builder').addClass('loader-hidden');
                    // renderingBuilderUpdate(builder);
                    setTimeout(() => {
                        window.location.href = `/update-builder/${id}`
                    }, 200)
                    $('#notif').text('Dashboard was saved')
                    $('#notif').addClass('visible-notif');
                    setTimeout(() => {
                        $('#notif').removeClass('visible-notif');
                        window.location.href = `/update-builder/${id}`
                    }, 3500);
                },
                error: function (xhr, status, error) {
                    $('#notif').text('Something went wrong');
                    $('#notif').addClass('visible-notif');
                    setTimeout(() => {
                        $('#notif').removeClass('visible-notif');
                    }, 3500);
                }
            });
        });
    });
});

$(document).on('click', '#delete-builder', function () {
    let id = $(this).attr('data-id');
    $.ajaxSetup({
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
        }
    });

    $.ajax({
        url: '/delete-builder',
        method: 'GET',
        data: {
            'id': id,
        },
        success: function (response) {
            // console.log(response);
            $('#notif').text('Dashboard was deleted')
            $('#notif').addClass('visible-notif');
            setTimeout(() => {
                $('#notif').removeClass('visible-notif');
                window.location.href = "/my_builder"
            }, 3500)

        },
        error: function (xhr, status, error) {
        }
    });
})


// Update
$(document).off('click', '.update-btn-block').on('click', '.update-btn-block', async function () {
    try {

        // console.log('TUT TABLE', builderJson.dataTables);
        localStorage.setItem('update', 'true');
        $('.box-builder').removeClass('loader-hidden');
        const id = $(this).attr('data-id');

        const fullHtmlCode = await generateFullHtmlCode();
        //  console.log('fullHTML', fullHtmlCode)

        const cleanedHtmlCode = fullHtmlCode.replaceAll('active-element', '');

        await updatePreviewAndSendData(id, cleanedHtmlCode);

    } catch (error) {
        handleError(error);
    }
});

async function generateFullHtmlCode() {
    const buildMainField = $('.build-main-field .drop-wrapper');
    const tempContainer = $('<div>');

    buildMainField.children().each(function () {
        tempContainer.append($(this).clone());
    });

    return tempContainer.html();
}

async function updatePreviewAndSendData(id, fullHtmlCode) {
    $('#other-container').html(fullHtmlCode);
    await addData(fullHtmlCode);

    const containerElement = $('.drop-wrapper')[0];
    $('.drop-wrapper').css('min-height', 'max-content');
    $('.drop-wrapper').children().removeClass('active-element');

    const canvas = document.createElement('canvas');
    canvas.width = containerElement.offsetWidth;
    canvas.height = containerElement.offsetHeight;

    try {
        const link = await html2canvas(containerElement);

        const zipe = await getZipFileUpdate(fullHtmlCode);
        const zipBlob = await new Blob([await zipe.generateAsync({type: 'blob'})], {type: 'application/zip'});

        console.log('RERERERERERE', builderJson)

        const formData = new FormData();
        formData.append('id', id);
        formData.append('data', fullHtmlCode);
        formData.append('preview', link.toDataURL('image/jpeg'));
        formData.append('zip', zipBlob);
        const dataObjString = JSON.stringify(builderJson);
        formData.append('data_obj', dataObjString);


        console.log('FORMDATA', dataObjString)

        await sendUpdateRequest(formData, id);

    } catch (error) {
        throw error;
    }
}

async function sendUpdateRequest(formData, id) {
    try {
        const response = await $.ajax({
            url: '/update-builder',
            method: 'POST',
            data: formData,
            processData: false,
            contentType: false
        });

         console.log('Response Update', response);
        $('.box-builder').addClass('loader-hidden');
        // setTimeout(() => {
        //     window.location.href = `/update-builder/${id}`;
        // }, 200);
        $('#notif').text('Dashboard was updated');
        $('#notif').addClass('visible-notif');
        setTimeout(() => {
            $('#notif').removeClass('visible-notif');
        }, 3500);
    } catch (error) {
        throw error;
    }
}

function handleError(error) {
    console.error('Error', error);
    $('#notif').text('Something went wrong');
    $('#notif').addClass('visible-notif');
    $('.box-builder').addClass('loader-hidden');
    setTimeout(() => {
        $('#notif').removeClass('visible-notif');
    }, 3500);
}

// End Update
// $(document).on('click', '.update-btn-block', async function () {
//     $('.box-builder').removeClass('loader-hidden');
//     var buildMainField = $('.build-main-field .drop-wrapper');
//     var tempContainer = $('<div>');
//     buildMainField.children().each(function () {
//         tempContainer.append($(this).clone());
//     });
//     let fullHtmlCode = tempContainer.html();
//     let id = $(this).attr('data-id')
//
//     var savedChartCode = fullHtmlCode;
//     $('#other-container').html(savedChartCode);
//
//     await addData(fullHtmlCode);
//
//     var containerElement = $('.drop-wrapper')[0];
//     $('.drop-wrapper').css('min-height', 'max-content');
//     $('.drop-wrapper').children().removeClass('.active-element')
//
//     var canvas = document.createElement('canvas');
//     var context = canvas.getContext('2d');
//
//     canvas.width = containerElement.offsetWidth;
//     canvas.height = containerElement.offsetHeight;
//
//     var link;
//
//     try {
//         link = await html2canvas(containerElement);
//     } catch (error) {
//         console.error('Error', error);
//             console.error(error);
//             console.error('Error', error);
//             $('#notif').text('Something went wrong');
//             $('#notif').addClass('visible-notif');
//             setTimeout(() => {
//                 $('#notif').removeClass('visible-notif');
//             }, 3500);
//
//         return;
//     }
//
//     try {
//         var zipe = await getZipFileUpdate(fullHtmlCode);
//         var zipBlob = await new Blob([await zipe.generateAsync({ type: 'blob' })], { type: 'application/zip' });
//
//         var formData = new FormData();
//         formData.append('id', id);
//         formData.append('data', fullHtmlCode.replaceAll('active-element', ''));
//         formData.append('preview', link.toDataURL('image/jpeg'));
//         formData.append('zip', zipBlob);
//         var dataObjString = JSON.stringify(builderJson);
//         formData.append('data_obj', dataObjString);
//
//         await $.ajax({
//                 url: '/update-builder',
//                 method: 'POST',
//                 method: 'POST',
//                 data: formData,
//                 processData: false,
//                 contentType: false,
//                 success: function (response) {
//                     //  extractImagesPaths(fullHtmlCode)
//                     console.log('REsponse Update', response);
//                     let builder = response.data.builder.json;
//                     $('.box-builder').addClass('loader-hidden');
//                     setTimeout(() => {
//                         window.location.href=`/update-builder/${id}`
//                     },200)
//                     $('#notif').text('Dashboard was updated');
//                     $('#notif').addClass('visible-notif');
//                     setTimeout(() => {
//                         $('#notif').removeClass('visible-notif');
//                     }, 3500);
//                 },
//                 error: function (xhr, status, error) {
//                 }
//             });
//     } catch (error) {
//         console.error('Error', error);
//         $('#notif').text('Something went wrong');
//         $('#notif').addClass('visible-notif');
//         $('.box-builder').addClass('loader-hidden');
//         setTimeout(() => {
//             $('#notif').removeClass('visible-notif');
//         }, 3500);
//     }
// });

// $(document).on('click', '#download-html', function () {
//     var buildMainField = $('.build-main-field .drop-wrapper');
//
//     var tempContainer = $('<div>');
//     buildMainField.children().each(function () {
//         tempContainer.append($(this).clone());
//     });
//     let fullHtmlCode = tempContainer.html();
//     $('.build-main-field *').each(function () {
//         var $this = $(this);
//         var elementClasses = $this.attr('class');
//         var inlineStyle = $this.attr('style');
//         var dataStyle = $this.data('style');
//         var tagName = $this.prop('tagName').toLowerCase();
//
//         if (dataStyle) {
//             collectedStyles += dataStyle + '\n';
//         }
//
//         if (inlineStyle !== undefined && inlineStyle.trim() !== '' && !/\.\s*\./.test(getSelector($this))) {
//             var selector = getSelector($this);
//
//             if (selector !== undefined) {
//                 collectedStyles += selector + ' {\n' + inlineStyle + '\n}\n';
//             }
//         }
//
//         if (elementClasses == undefined && inlineStyle) {
//             if ((tagName == 'th' || tagName == 'tr') && $this.parent().prop('tagName') !== 'TBODY') {
//                 var thIndex = $this.index() + 1;
//                 tagName = tagName + ':nth-child(' + thIndex + ')';
//             }
//             collectedStyles += 'thead' + tagName + ' {\n' + inlineStyle + '\n}\n';
//         }
//
//     });
//
//     fullHtmlCode += '<script>var builderJson = ' + JSON.stringify(builderJson) + ';</script>';
//
//     // console.log('CODE HTML', fullHtmlCode);
//     // END parse style
//     $.get("/read-css", function (data) {
//         collectedStyles += data;
//
//         $.get("/read-html-js", function (data) {
//             collectedJS = htmlDecode(data);
//             var generatedHtmlPage = getHtmlPage(fullHtmlCode, collectedJS, collectedStyles);
//             saveHtmlToFile(generatedHtmlPage, "dashboard_page.html");
//         });
//     });
// })

$(document).on('click', '.btn-copy', function () {
    let design = $(this).attr('data-design');
    let obj = $(this).attr('data-obj');
    // console.log(design)
    localStorage.setItem('data', design);
    localStorage.setItem('data-obj', JSON.stringify(obj));
    $('#notif').text('Design was copied')
    $('#notif').addClass('visible-notif');
    setTimeout(() => {
        $('#notif').removeClass('visible-notif');
        window.location.href = "/builder"
    }, 1000)
})

$(document).on('click', '.preview-img-block', function () {
    $(this).addClass('preview-img-open');
    $(this).find('.preview-img').addClass('preview-img-visible');
    $(this).find('.close-preview').show();
    $(this).find('.download-preview').show();
})

$(document).on('click', '.close-preview', function (e) {
    e.stopPropagation();
    $(this).parent().removeClass('preview-img-open');
    $(this).parent().find('.preview-img').removeClass('preview-img-visible');
    $(this).parent().find('.download-preview').hide();
    $(this).hide();
})

$(document).on('click', '.download-preview', function (e) {
    let linkDownload = document.createElement('a');
    linkDownload.href = $(this).parent().find('.preview-img').attr('src')
    let name = $(this).parent().find('.preview-img').attr('data-name');
    linkDownload.download = `${name}.jpg`;
    linkDownload.click();

})

function getSelector($element) {
    var elementClasses = $element.attr('class');
    var parentClasses = '';
    var selector = '';

    if ($element.parent().length > 0) {
        parentClasses = $element.parent().attr('class');
    }

    if (elementClasses !== undefined) {
        selector += '.' + elementClasses.replace(/\s+/g, '.');
    }

    if (parentClasses !== undefined && parentClasses !== '') {
        selector = '.' + parentClasses.replace(/\s+/g, ' .') + ' ' + selector;
    }

    if (selector === '') {
        selector = $element.prop('tagName').toLowerCase();
    }

    if (selector === 'th' || selector === 'tr') {
        return;
    }

    return selector;
}

function getHtmlPage(fullHtmlCode, collectedJS, collectedStyles) {
    var charsetMeta = '<meta charset="utf-8">';
    var viewportMeta = '<meta name="viewport" content="width=device-width, initial-scale=1">';
    let links = '<link rel="dns-prefetch" href="//fonts.gstatic.com">\n' +
        '    <link href="https://fonts.bunny.net/css?family=Nunito" rel="stylesheet">\n' +
        '    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/css/bootstrap.min.css"\n' +
        '          rel="stylesheet" integrity="sha384-KK94CHFLLe+nY2dmCWGMq91rCGa5gtU4mk92HdvYe+M/SXH301p5ILy+dN9+nJOZ" crossorigin="anonymous">' +
        '    <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js"></script>\n' +
        '    <script src="https://code.jquery.com/jquery-1.11.1.min.js"></script>\n' +
        '\n' +
        '    <script src="https://code.jquery.com/ui/1.11.1/jquery-ui.min.js"></script>' +
        '<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>' +
        '<script src="https://cdnjs.cloudflare.com/ajax/libs/exceljs/4.3.0/exceljs.min.js"></script>' +
        '<script src="https://cdnjs.cloudflare.com/ajax/libs/FileSaver.js/2.0.0/FileSaver.min.js"></script>'
    '<link rel="stylesheet" href="https://code.jquery.com/ui/1.13.0/themes/base/jquery-ui.css">'

    var htmlElement = $('<html>');
    var headElement = $('<head>');
    headElement.append(charsetMeta);

    headElement.append(viewportMeta);
    headElement.append(links);

    var styleElement = $('<style>');
    styleElement.html(collectedStyles);
    headElement.append(styleElement);

    htmlElement.append(headElement);

    var bodyElement = $('<body>');
    bodyElement.attr('data-id', builderId);

    bodyElement.html(fullHtmlCode);

    var scriptElement = $('<script>');
    scriptElement.html(collectedJS.replaceAll('&lt;', '>'));
    bodyElement.append(scriptElement);

    htmlElement.append(bodyElement);

    var fullHtmlPage = "<!DOCTYPE html>\n" + htmlElement[0].outerHTML;
    return fullHtmlPage;
}

function saveHtmlToFile(htmlContent, fileName) {
    var blob = new Blob([htmlContent], {type: "text/html"});
    var url = URL.createObjectURL(blob);

    var link = document.createElement("a");
    link.download = fileName;
    link.href = url;
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

function htmlDecode(input) {
    var doc = new DOMParser().parseFromString(input, "text/html");
    return doc.documentElement.textContent;
}


// function extractImagesPaths(htmlCode) {
//     var images = [];
//     var imgElements = $(htmlCode).find('img');
//
//     imgElements.each(function() {
//         images.push($(this).attr('src'));
//     });
//
//     console.log(images)
//     return images;
// }

var dataTables = [];
var dataCharts = [];
var textEditor = [];


function getTableData(table, count, id, perPage, colorTable) {
    let data = [];
    let keys = [];

    table.find('thead th').each(function () {
        let key = $(this).text().trim() || 0;
        keys.push(key);
    });

    let keysCopy = keys.slice(); // Создаем копию массива keys

    table.find('tbody tr').each(function () {
        var entry = {};
        $(this).find('th').each(function (i) {
            entry[keysCopy[i]] = $(this).text().trim();
        });
        data.push(entry);
    });

    let jsonData = JSON.stringify(data);

    console.log(jsonData)

    let tableName = `table${count}`;
    if (!dataTables.some(table => table.hasOwnProperty(tableName))) {
        let short = builderJson.dataTables ? builderJson.dataTables.find(item => item.id === id)?.short : false;
        let parsedData = JSON.parse(jsonData);
        dataTables.push({
            'id': id,
            'table': parsedData,
            'short': short,
            'perPage': perPage,
            'colorTable': colorTable
        });
        console.log('dataTables', dataTables);
    }
}




// function getTableData(table, count, id, perPage, colorTable) {
//     let data = [];
//     let keys = [];
//
//     console.log('########', table);
//
//     table.find('thead th').each(function () {
//         let key = $(this).text().trim();
//
//         if (key.length == 0) {
//             key = 0;
//         }
//         keys.push(key);
//     });
//
//     table.find('tbody tr').each(function () {
//         var values = [];
//         $(this).find('th').each(function () {
//
//             let val = $(this).text().trim()
//             values.push(val);
//         });
//
//         var entry = {};
//         for (var i = 0; i < keys.length; i++) {
//             entry[keys[i]] = values[i];
//         }
//         data.push(entry);
//     });
//
//
//     var jsonData = JSON.stringify(data);
//     // let t = builderJson.dataTables.find(item => item.id === id)
//     // if (builderJson.dataTables && builderJson.dataTables.length > 0
//     //     && t.table.length >= data.length) {
//     //     jsonData = JSON.stringify(t.table);
//     //     console.log('jsonDataLength', t.table.length);
//     // } else {
//     //     jsonData = JSON.stringify(data);
//     //     console.log('jsonDataLength', data.length);
//     // }
//
//     let tableName = `table${count}`;
//     if (!dataTables.some(table => table.hasOwnProperty(tableName))) {
//         // table.attr('data-table', `${tableName}: ${jsonData.replace(/['\\"]/g, '')}`);
//
//         console.log('000000', builderJson.dataTables)
//
//         var tables = {};
//         // let bool = false;
//         //
//         // if (
//         //     builderJson.length > 0 &&
//         //     typeof builderJson.dataTables !== "undefined" &&
//         //     builderJson.dataTables.length > 0
//         // ) {
//         //     const dataTable = builderJson.dataTables.find(item => item.id === id);
//         //
//         //     console.log(dataTable.table.length)
//         //
//         //     if (dataTable && dataTable.table.length > 100) {
//         //         dataTable.short = true;
//         //         bool = true;
//         //     } else {
//         //         if (dataTable) {
//         //             dataTable.short = false;
//         //         }
//         //     }
//         // }
//
//         let short = builderJson.dataTables ? builderJson.dataTables.find(item => item.id === id) : null;
//
//         console.log(short)
//
//          short = builderJson.dataTables && typeof short !== "undefined" ?  short.short : false
//         tables[tableName] = JSON.parse(jsonData);
//         dataTables.push({
//             'id': id,
//             'table': JSON.parse(jsonData),
//             'short': short,
//             'perPage': perPage,
//             'colorTable': colorTable
//         });
//          console.log('dataTables', dataTables);
//     }
//     // saveJson.push(dataTables);
//     // console.log('SAVEJSON-Table', saveJson);
// }

async function addData(designHtml) {
    // await getZipFile(designHtml);
    if ($('.build-table').length > 0) {
        $('.build-table').each(function (index) {
            let id = $(this).attr('id');
            let perPage = $(this).parent().attr('data-perpage');
            console.log('rrr', $(this).find('thead th:nth-child(even)').css('background-color'),
                $(this).find('thead th:nth-child(even)').css('color'));
            let colorEven = $(this).find('thead th:nth-child(even)').css('color');
            let backgroundColorEven = $(this).find('thead th:nth-child(even)').css('background-color');
            let colorOdd = $(this).find('thead th:nth-child(odd)').css('color');
            let backgroundColorOdd = $(this).find('thead th:nth-child(odd)').css('background-color');
            let backColorRowEven = $(this).find('tbody tr:nth-child(even)').css('background-color');
            let backColorRowOdd = $(this).find('tbody tr:nth-child(odd)').css('background-color');
            let colorTextTableRow = $(this).find('tbody th').css('color');

            console.log('table color', colorTextTableRow)
            let colorTable = {
                'colorOdd': colorOdd,
                'colorEven': colorEven,
                'backgroundColorEven': backgroundColorEven,
                'backgroundColorOdd': backgroundColorOdd,
                'backColorRowEven' : backColorRowEven,
                'backColorRowOdd': backColorRowOdd,
                'colorTextTableRow': colorTextTableRow
            }

            getTableData($(this), index + 1, id, perPage, colorTable);
        })
    }

    if ($('.chart-container').length > 0) {
        $('.chart-container').each(function () {
            let id = $(this).find('canvas').attr('id');
            //   console.log('builderJson.dataCharts', builderJson.dataCharts, id);
            let chart = []
            if (builderJson.dataCharts) {
                chart = builderJson.dataCharts.filter(item => item.id == id);
            }

            // console.log(chart, myData)
            chart = chart && chart.length > 0 ? chart[0] : myData;
            if (chart) {

                let datasets = chart.datasets;
                let datalabel = chart.labels;
                let type = chart.type;

                let extraX = chart.extraX;
                let extraY = chart.extraY;
                // let extraX = getExtraX ? JSON.parse(getExtraX) : [];
                // let extraY = getExtraY ? JSON.parse(getExtraY) : [];

                let titleChart = chart.titleChart;
                let title = titleChart ? titleChart : {
                    display: false, text: "",
                }

                let isDatasetsLabels = chart.showDatasetLabels;

                // console.log('LABELS IS', isDatasetsLabels)

                if (type && datasets && datalabel) {
                    const existingChart = dataCharts.find(chart => chart.id === id);
                    if (!existingChart) {
                        dataCharts.push({
                            'id': id,
                            'type': type,
                            'labels': datalabel,
                            'datasets': datasets,
                            'extraX': extraX,
                            'extraY': extraY,
                            'titleChart': title,
                            'datasetsLabels': isDatasetsLabels,
                            'showDatasetLabels': $(this).find('canvas').attr('data-datasets-labels') === 'true'
                        });
                    }
                }
            }

        });

        //  console.log('dataCharts', dataCharts);
    }

    if ($('.imageWrapper img').length > 0) {
        $('.imageWrapper img').each(function () {
            let id = $(this).attr('id');
            let src = $(this).attr('src');
            imgObj.push({
                'id': id,
                'src': src,
            })
        })
    }

    if ($('.containers-text').length > 0) {
        $('.containers-text').each(function () {
            let id = $(this).attr('id');
            let text = $(this).html();
            textEditor.push({
                'id': id,
                'text': text,
            })
        })
    }

    if ($('.containers-card').length > 0) {
        $('.containers-card').each(function () {
            let id = $(this).attr('id');
            let header = $(this).find('.card-title').text();
            let text = $(this).find('.card-text').text();
            let link = $(this).find('.card-btn').attr('href');
            let parent_id = $(this).parent().attr('id');
            let colorBtn = $(this).find('.card-btn').css('background-image');
            cards.push({
                "parentID": parent_id,
                'id': id,
                'header': header,
                'text': text,
                'link': link,
                'colorBtn': colorBtn,
            })
        })
    }
    saveJson = [];

    saveJson.push({"dataTables": dataTables});
    saveJson.push({"dataCharts": dataCharts});
    saveJson.push({"cards": cards});
    saveJson.push({"textEditor": textEditor});
    saveJson.push({'images': imgObj})

    builderJson = saveJson;

    console.log('SAveJSOUPDATE', builderJson);
}

async function getZipFileUpdate(designHtml) {
    try {
        const cssData = await $.get("/read-css");
        const dataStyleRegex = /data-style=['"]([^'"]+)['"]/;
        const dataStyleMatch = designHtml.match(dataStyleRegex);
        const dataStyleValue = dataStyleMatch ? dataStyleMatch[1].replace('data-style', '') : '';

        const style = dataStyleValue + cssData;

        const js = await $.get("/read-js");

        const config = await $.get("/read-config");

        const readme = await $.get("/readme-file");

        const excelStyle = await $.get("/excel-js-style");

        const excel = await $.get("/excel-js");

        const zip = new JSZip();

        const html = getHtmlForZip(designHtml, 'styles.css', 'script.js', 'config.js', 'data.js', 'excel.js', 'excelStyle.js', style, js, config, readme, excelStyle, excel);
        zip.file('index.html', html);
        const combinedData = {
            'dataCharts': dataCharts,
            'dataTables': dataTables,
            'textEditor': textEditor,
            'cards': cards,
            'images': imgObj
        };

        let combinedDataJsonString = JSON.stringify(combinedData, null, 4);
        let combinedDataJson = `const dataByJson = ${combinedDataJsonString};`;

        zip.file('env/styles.css', style);
        zip.file('env/script.js', js);
        zip.file('env/config.js', config);
        zip.file('env/data.js', combinedDataJson);
        zip.file('env/readme.md', readme);
        zip.file('env/excelStyle.js', excelStyle);
        zip.file('env/excel.js', excel);

        return zip;
    } catch (error) {
        console.error('Error ZIP-file:', error);
        throw error;
    }
}


function getZipFile(designHtml, callback) {
    var dataStyleRegex = /data-style=['"]([^'"]+)['"]/;
    var dataStyleMatch = designHtml.match(dataStyleRegex);
    var dataStyleValue = "";
    if (dataStyleMatch) {
        dataStyleValue = dataStyleMatch[1].replace('data-style', '');
    }

    var style = '';
    var dataJson = {};

    var cssPromise = $.get("/read-css", function (data) {
        style = dataStyleValue + data;
    });

    var js = '';

    var jsPromise = $.get("/read-js", function (data) {
        js = data;
    });

    var config = '';

    var configPromise = $.get("/read-config", function (data) {
        config = data;
    });
    var readme = '';

    var readmePromise = $.get("/readme-file", function (data) {
        readme = data;
    });

    var excelStyle = '';

    var excelStylePromise = $.get("/excel-js-style", function (data) {
        excelStyle = data;
    });

    var excel = '';

    var excelPromise = $.get("/excel-js", function (data) {
        excel = data;
    });

    // wait Promise.all
    Promise.all([
        cssPromise,
        jsPromise,
        configPromise,
        readmePromise,
        excelStylePromise,
        excelPromise
    ]).then(function ([cssData, jsData, configData, readmeData, excelStyleData, excelData]) {
        style = dataStyleValue + cssData;
        js = jsData;
        config = configData;
        readme = readmeData,
            excelStyle = excelStyleData
        excel = excelData
        const combinedData = {
            'dataCharts': dataCharts,
            'dataTables': dataTables,
            'textEditor': textEditor,
            'cards': cards,
            'images': imgObj
        };

        let combinedDataJsonString = JSON.stringify(combinedData, null, 4);
        let combinedDataJson = `const dataByJson = ${combinedDataJsonString};`;

        // create zip file
        zip = new JSZip();
        let html = getHtmlForZip(designHtml, 'styles.css', 'script.js', 'config.js', 'data.js', 'excel.js', 'excelStyle.js');
        zip.file('index.html', html);
        zip.file('env/styles.css', style);
        zip.file('env/script.js', js);
        zip.file('env/config.js', config);
        zip.file('env/data.js', combinedDataJson);
        zip.file('env/readme.md', readme);
        zip.file('env/excelStyle.js', excelStyle);
        zip.file('env/excel.js', excel);

        // base64
        zip.generateAsync({type: 'base64'}).then(function (content) {
            var link = document.createElement('a');
            link.download = 'dashboard.zip';
            link.href = 'data:application/zip;base64,' + content;
            callback(zip);
            // link.click();
        });
    });
}


function getHtmlForZip(fullHtmlCode, style, js, config, data, excelStyle, excel) {
    var charsetMeta = '<meta charset="utf-8">';
    var viewportMeta = '<meta name="viewport" content="width=device-width, initial-scale=1">';
    var links = `
        <link rel="dns-prefetch" href="//fonts.gstatic.com">
        <link href="https://fonts.bunny.net/css?family=Nunito" rel="stylesheet">
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/css/bootstrap.min.css"
              rel="stylesheet" integrity="sha384-KK94CHFLLe+nY2dmCWGMq91rCGa5gtU4mk92HdvYe+M/SXH301p5ILy+dN9+nJOZ" crossorigin="anonymous">
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>

        <link rel="stylesheet" href="env/${style}">

        <script src="env/${excel}"></script>
        <script src="env/${excelStyle}"></script>

        <script src="env/${config}"></script>
        <script src="env/${data}"></script>
        <script src="env/${js}" type="module"></script>`;

    var htmlElement = $('<html>');
    var headElement = $('<head>');
    var bodyElement = $('<body>');
    bodyElement.attr('data-id', builderId);

    headElement.append(charsetMeta);
    headElement.append(viewportMeta);
    headElement.append(links);

    bodyElement.html(fullHtmlCode.replace(/active-element/g, ''));

    htmlElement.append(headElement);
    htmlElement.append(bodyElement);

    var fullHtmlPage = "<!DOCTYPE html>\n" + htmlElement[0].outerHTML;
    return fullHtmlPage;
}
