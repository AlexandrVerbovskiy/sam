var zip;
var builderName = "";
var companyId = "";
var link;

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

//     $('.save-btn-builder-form').click(function () {
//         console.log('rerererererere')
//        // console.log('CLICK', $('.build-main-field .drop-wrapper').closest('.build-table'))
//         var buildMainField = $('.build-main-field .drop-wrapper');
//         var tempContainer = $('<div>');
//         buildMainField.children().each(function () {
//             tempContainer.append($(this).clone());
//         });
//
//
//         var fullHtmlCode = tempContainer.html();
//
//
//      //  console.log(fullHtmlCode);
// // screenshort
//         var containerElement = $('.drop-wrapper')[0];
//         $('.drop-wrapper').css('min-height', 'max-content');
//         $('.drop-wrapper').children().removeClass('.active-element')
//
//         var canvas = document.createElement('canvas');
//         var context = canvas.getContext('2d');
//
//         // color canvas
//         // context.fillStyle = 'lightblue';
//         // context.fillRect(0, 0, canvas.width, canvas.height);
//
//         canvas.width = containerElement.offsetWidth;
//         canvas.height = containerElement.offsetHeight;
//
//
// //end screenshort
//         html2canvas(containerElement).then(function (canvas) {
//             link = document.createElement('img');
//             link.src = canvas.toDataURL('image/jpeg');
//
//             return new Promise((resolve) => {
//                 link.onload = resolve;
//             });
//         }).then(async () => {
//             await addData(fullHtmlCode);
//             var zip = await getZipFile(fullHtmlCode);
//             console.log('THEN', zip);
//
//             var formData = new FormData();
//             formData.append('name', name);
//             formData.append('data', fullHtmlCode.replaceAll('active-element', ''));
//             formData.append('company_id', companyId);
//             formData.append('preview', link.src);
//             formData.append('zip', new Blob([await zip.generateAsync()], { type: 'application/zip' }), 'my_archive.zip');
//             $.ajax({
//                 url: '/builder',
//                 method: 'POST',
//                 data: formData,
//                 processData: false, // Не обрабатывать данные FormData
//                 contentType: false, // Не устанавливать Content-Type (автоматически установится multipart/form-data)
//                 // data: {
//                 //     'name': builderName,
//                 //     'data': fullHtmlCode.replaceAll('active-element', ''),
//                 //     "company_id": companyId,
//                 //     "preview": link.src,
//                 // },
//                 success: function (response) {
//                   console.log(response);
//                     $('#notif').text('Block was saved')
//                     $('#notif').addClass('visible-notif');
//                     setTimeout(() => {
//                         $('#notif').removeClass('visible-notif');
//                     }, 3500);
//                 },
//                 error: function (xhr, status, error) {
//                 }
//             });
//
//         })
//     });

// // Screenshort
//     $('.save-btn-header-screenshot').on('click', function() {
//         var containerElement = $('.drop-wrapper')[0];
//
//         // Создаем новый холст (canvas)
//         var canvas = document.createElement('canvas');
//         var context = canvas.getContext('2d');
//
//         // Устанавливаем размеры холста, соответствующие размерам элемента
//         canvas.width = containerElement.offsetWidth;
//         canvas.height = containerElement.offsetHeight;
//
//         // Отрисовываем содержимое элемента на холсте
//         html2canvas(containerElement).then(function(canvas) {
//             // Создаем ссылку для скачивания
//             var link = document.createElement('a');
//             link.href = canvas.toDataURL('image/jpeg');
//             link.download = 'builder_snapshot.jpg'; // Имя файла
//
//             // Симулируем клик по ссылке для скачивания
//             // link.click();
//
//             // // Создаем объект FormData
//             // var formData = new FormData();
//             // formData.append('image', imageData);
//             //
//             // // Отправляем POST-запрос с данными изображения
//             // $.ajax({
//             //     url: 'your_api_endpoint',
//             //     type: 'POST',
//             //     data: formData,
//             //     contentType: false,
//             //     processData: false,
//             //     success: function(response) {
//             //         // Обработка успешного ответа
//             //         console.log('Image uploaded successfully');
//             //         console.log(response);
//             //     },
//             //     error: function(xhr, status, error) {
//             //         // Обработка ошибки
//             //         console.error('Image upload failed');
//             //         console.error(xhr, status, error);
//             //     }
//             // });
//
//         });
//     });


// Parse Style from block
var collectedStyles = '';
var zip;
$(document).on('click', '.save-btn-builder-form', async function () {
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

        getZipFile(fullHtmlCode, async function(zipe) {
            console.log('THEN', zipe);

            var formData = new FormData();
            formData.append('name', builderName);
            formData.append('data', fullHtmlCode.replaceAll('active-element', ''));
            formData.append('company_id', companyId);
            formData.append('preview', link.src);

            var zipBlob = new Blob([await zipe.generateAsync({ type: 'blob' })], { type: 'application/zip' });
            formData.append('zip', zipBlob, `${builderName}.zip`);

            await $.ajax({
                url: '/builder',
                method: 'POST',
                data: formData,
                processData: false,
                contentType: false,
                success: function (response) {
                    console.log(response);
                    $('#notif').text('Block was saved')
                    $('#notif').addClass('visible-notif');
                    setTimeout(() => {
                        $('#notif').removeClass('visible-notif');
                    }, 3500);
                },
                error: function (xhr, status, error) {
                    console.error(error);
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
            $('#notif').text('Block was deleted')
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

$(document).on('click', '.update-btn-block', function () {

    var buildMainField = $('.build-main-field .drop-wrapper');
    var tempContainer = $('<div>');
    buildMainField.children().each(function () {
        tempContainer.append($(this).clone());
    });
    let fullHtmlCode = tempContainer.html();
    let id = $(this).attr('data-id')

    // console.log('datasetChart', datasetChart),
    // console.log('labelsChart', labelsChart);
    // console.log('typeChart',  typeChart);

    var savedChartCode = fullHtmlCode;
    $('#other-container').html(savedChartCode);
    addData(fullHtmlCode);
    getZipFile(fullHtmlCode);

    // screenshort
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

        getZipFile(fullHtmlCode, async function(zipe) {
            console.log('THEN', zipe);

            var zipBlob = new Blob([await zipe.generateAsync({type: 'blob'})], {type: 'application/zip'});

            // var zipBlob = new Blob([await zipe.generateAsync({ type: 'blob' })], { type: 'application/zip' });


            // FormData and add zip
            var formData = new FormData();
            formData.append('id', id);
            formData.append('data', fullHtmlCode.replaceAll('active-element', ''));
            formData.append('preview', link.src);
            // formData.append('zip', new Blob([zip.generateAsync()], {type: 'application/zip'}));
            formData.append('zip', zipBlob);
            // console.log(formData)
            // console.log('ZIP', zip)

            await $.ajax({
                url: '/update-builder',
                method: 'POST',
                // data: {
                //     'id': id,
                //     'data': fullHtmlCode.replaceAll('active-element', ''),
                //     "preview": link.src,
                // },
                method: 'POST',
                data: formData,
                processData: false, // Не обрабатывать данные FormData
                contentType: false, // Не устанавливать Content-Type (автоматически установится multipart/form-data)
                success: function (response) {
                    //  extractImagesPaths(fullHtmlCode)
                    // console.log(response);
                    $('#notif').text('Block was updated')
                    $('#notif').addClass('visible-notif');
                    setTimeout(() => {
                        $('#notif').removeClass('visible-notif');
                    }, 3500);
                },
                error: function (xhr, status, error) {
                }
            });
        });
    });
})

$(document).on('click', '#download-html', function() {
    var buildMainField = $('.build-main-field .drop-wrapper');
    var tempContainer = $('<div>');
    buildMainField.children().each(function () {
        tempContainer.append($(this).clone());
    });
    let fullHtmlCode = tempContainer.html();
    $('.build-main-field *').each(function() {
        var $this = $(this);
        var elementClasses = $this.attr('class');
        var inlineStyle = $this.attr('style');
        var dataStyle = $this.data('style');
        var tagName = $this.prop('tagName').toLowerCase();

        if (dataStyle) {
            collectedStyles += dataStyle + '\n';
        }

        // Собираем стили для элементов с инлайн стилями
        if (inlineStyle !== undefined && inlineStyle.trim() !== '' && !/\.\s*\./.test(getSelector($this))) {
            var selector = getSelector($this);

            if(selector !== undefined) {
                collectedStyles += selector + ' {\n' + inlineStyle + '\n}\n';
            }
        }

        if(elementClasses == undefined && inlineStyle) {
            if((tagName == 'th' || tagName == 'tr') && $this.parent().prop('tagName') !== 'TBODY') {
             //   console.log('TABLE', $this.parent().prop('tagName'))
                var thIndex = $this.index() + 1;
                tagName = tagName + ':nth-child(' + thIndex + ')';
            }
            collectedStyles += 'thead' + tagName + ' {\n' + inlineStyle + '\n}\n';
        }

    });

    // console.log('CODE HTML', fullHtmlCode);
    // END parse style
    $.get("/read-css", function(data) {
        collectedStyles += data;

        $.get("/read-html-js", function(data) {
            // console.log(data)
            collectedJS = htmlDecode(data);
            var generatedHtmlPage = getHtmlPage(fullHtmlCode, collectedJS, collectedStyles);
            saveHtmlToFile(generatedHtmlPage, "dashboard_page.html");
        });
    });
})


$(document).on('click', '.btn-copy', function () {
    let design = $(this).attr('data-design');
   // console.log(design)
    localStorage.setItem('data', design);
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
    console.log('CLICKK')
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

    bodyElement.html(fullHtmlCode);

    var scriptElement = $('<script>');
    scriptElement.html(collectedJS.replaceAll('&lt;', '>'));
    bodyElement.append(scriptElement);


    htmlElement.append(bodyElement);

    var fullHtmlPage = "<!DOCTYPE html>\n" + htmlElement[0].outerHTML;
   // console.log(fullHtmlPage);
    return fullHtmlPage;
}

function saveHtmlToFile(htmlContent, fileName) {
    var blob = new Blob([htmlContent], { type: "text/html" });
    var url = URL.createObjectURL(blob);

    var link = document.createElement("a");
    link.download = fileName;
    link.href = url;
    link.style.display = "none";

    console.log(link.href)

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
var dataCharts = []
// function getTableData(table, count) {
//     let data = [];
//     let keys = [];
//     table.find('thead th').each(function () {
//         let key = $(this).text().trim();
//         if(key.length == 0) {
//             key = 0;
//         }
//         keys.push(key);
//     });
//
//     table.find('tbody tr').each(function () {
//         var values = [];
//         $(this).find('th').each(function () {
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
//     var jsonData = JSON.stringify(data);
//    // console.log(jsonData);
//     table.attr('data-table', `table${count}: ${jsonData.replace(/['\\"]/g, '')}`);
//
//     var tables = {};
//     tables[`table${count}`] = JSON.parse(jsonData);
//     dataTables.push(tables);
//     //console.log('dataTables', dataTables);
// }

function getTableData(table, count) {
    let data = [];
    let keys = [];
    table.find('thead th').each(function () {
        let key = $(this).text().trim();
        if (key.length == 0) {
            key = 0;
        }
        keys.push(key);
    });

    table.find('tbody tr').each(function () {
        var values = [];
        $(this).find('th').each(function () {
            let val = $(this).text().trim()
            values.push(val);
        });

        var entry = {};
        for (var i = 0; i < keys.length; i++) {
            entry[keys[i]] = values[i];
        }
        data.push(entry);
    });

    var jsonData = JSON.stringify(data);
    // console.log(jsonData);

    // Проверяем, существует ли таблица с таким именем
    let tableName = `table${count}`;
    if (!dataTables.some(table => table.hasOwnProperty(tableName))) {
        table.attr('data-table', `${tableName}: ${jsonData.replace(/['\\"]/g, '')}`);

        var tables = {};
        tables[tableName] = JSON.parse(jsonData);
        dataTables.push(tables);
        console.log('dataTables', dataTables);
    }
}

async  function addData(designHtml) {
   // await getZipFile(designHtml);
  if($('.build-table').length > 0) {
        $('.build-table').each(function(index) {
            getTableData($(this), index+1);
        })
    }

    if ($('.chart-container').length > 0) {
        console.log('CHart')

        $('.chart-container').each(function () {
            let id = $(this).find('canvas').attr('id');
            let datasets = $(this).find('canvas').attr('data-chart-config');
            let datalabel = $(this).find('canvas').attr('data-chart-labels');
            let type = $(this).find('canvas').attr('data-chart-type');

            let getExtraX = $(this).find('canvas').attr('data-extrax');
            let getExtraY = $(this).find('canvas').attr('data-extray');
            let extraX = getExtraX ? JSON.parse(getExtraX) : [];
            let extraY = getExtraY ? JSON.parse(getExtraY) : [];

            let titleChart = $(this).find('canvas').attr('data-chart-title');
            let title = titleChart ? JSON.parse(titleChart) : {
                display: false, text: "",
            }

            let isDatasetsLabels = $(this).find('canvas').attr('data-datasets-labels');

            console.log('LABELS IS', isDatasetsLabels)

            if (type && datasets && datalabel) {
                const existingChart = dataCharts.find(chart => chart.id === id);
                if (!existingChart) {
                    dataCharts.push({
                        'id': id,
                        'type': type,
                        'labels': JSON.parse(datalabel),
                        'datasets': JSON.parse(datasets),
                        'extraX': extraX,
                        'extraY': extraY,
                        'chartTitle': title,
                        'datasetsLabels': isDatasetsLabels,
                    });
                }
            }
        });

        console.log('dataCharts', dataCharts);
    }
}


function getZipFile(designHtml, callback) {
    var dataStyleRegex = /data-style=['"]([^'"]+)['"]/;
    var dataStyleMatch = designHtml.match(dataStyleRegex);
    var dataStyleValue = "";
    if (dataStyleMatch) {
        dataStyleValue = dataStyleMatch[1].replace('data-style', '');
    }

    var textEditor = [];

    if ($('.containers-text').length > 0) {
        $('.containers-text').each(function(index, textElement) {
            let $textElement = $(textElement);
            let t = {
                id: $textElement.attr('id'),
                text: $textElement.attr('data-text')
            }

            textEditor.push(t);
        })
    }

    var style = '';
    var dataJson={};

    // Получаем CSS-стили асинхронно
    var cssPromise = $.get("/read-css", function(data) {
        style = dataStyleValue + data;
    });

    var js = '';
    // Получаем JS-код асинхронно
    var jsPromise = $.get("/read-js", function(data) {
        js = data;
    });

    var config = '';
    // Получаем JS-код асинхронно
    var configPromise = $.get("/read-config", function(data) {
        config = data;
    });
    var readme = '';
    // Получаем JS-код асинхронно
    var readmePromise = $.get("/readme-file", function(data) {
        readme = data;
    });

    var excelStyle = '';
    // Получаем JS-код асинхронно
    var excelStylePromise = $.get("/excel-js-style", function(data) {
        excelStyle = data;
    });

    var excel = '';
    // Получаем JS-код асинхронно
    var excelPromise = $.get("/excel-js", function(data) {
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
    ]).then(function([cssData, jsData, configData, readmeData, excelStyleData, excelData]) {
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
        };

        let combinedDataJsonString = JSON.stringify(combinedData, null, 4);
        let combinedDataJson = `const dataByJson = ${combinedDataJsonString};`;

        // create zip file
        zip = new JSZip();
        let html = getHtmlForZip(designHtml, 'styles.css', 'script.js', 'config.js', 'data.js', 'excel.js', 'excelStyle.js');
        console.log(config)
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

    headElement.append(charsetMeta);
    headElement.append(viewportMeta);
    headElement.append(links);

    bodyElement.html(fullHtmlCode.replace(/active-element/g, ''));

    htmlElement.append(headElement);
    htmlElement.append(bodyElement);

    var fullHtmlPage = "<!DOCTYPE html>\n" + htmlElement[0].outerHTML;
    return fullHtmlPage;
}
