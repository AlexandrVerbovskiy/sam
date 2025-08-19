var zip;
var builderName = "";
var companyId = "";
var projectId = "";
var link;

var saveJson = [];


checkNameBuilder('.name-builder', 'save-btn-builder-form');
checkNameBuilder('.name-update-builder', 'update-btn-builder');

function checkNameBuilder(classInput, classBtn) {
    let company_id = $('#company-update-name').val();
    companyId = (typeof companyId !== "undefined" && companyId.length > 0) ? companyId : company_id;

    $(document).on('input', classInput, function () {
        builderName = $(this).val().trim();
        if (builderName.length > 0 && ((companyId !== "0" && companyId.length > 0)
            || ($("#company-update-name").val() && $("#company-update-name").val().length > 1))) {
            $(`.${classBtn}`).attr('disabled', false);
        } else {
            $(`.${classBtn}`).attr('disabled', true);
        }
    })
}

$(document).on('change', '#company-update-name', function () {
    companyId = $(this).find(':selected').val();
    if ((companyId !== "0") && (builderName.length > 0)) {
        $('.save-btn-builder-form').attr('disabled', false);
    } else {
        $('.save-btn-builder-form').attr('disabled', true);
    }
})

$(document).on('change', '#project-update-name', function () {
    projectId = $(this).find(':selected').val();
})

// Parse Style from block
var collectedStyles = '';
var zip;

$(document).off('click', '.save-btn-builder-form').on('click', '.save-btn-builder-form', async function () {
    $('.box-builder').removeClass('loader-hidden');
    localStorage.setItem('isSave', true);
    let company_id = $('#company-update-name').val();
    let project_id = $('#project-update-name').val() === "choose project" ? '0' : $('#project-update-name').val();

    companyId = companyId.length > 0 ? companyId : company_id;
    projectId = projectId.length > 0 ? projectId : project_id;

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
        const formData = new FormData();
        formData.append('name', builderName);
        formData.append('data', fullHtmlCode.replaceAll('active-element', ''));
        formData.append('company_id', companyId);

        if (projectId !== '0' && projectId !== 0 && projectId !== 'choose project') {
            formData.append('project_id', projectId);
        }
        formData.append('preview', link.src);

        var dataObjString = JSON.stringify(builderJson);
        formData.append('data_obj', dataObjString);

        await $.ajax({
            url: '/builder',
            method: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function (response) {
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
            $('#notif').text('Dashboard was deleted')
            $('#notif').addClass('visible-notif');
            setTimeout(() => {
                $('#notif').removeClass('visible-notif');
               window.location.href = window.location.href;
            }, 2000)

        },
        error: function (xhr, status, error) {
        }
    });
})


// Update
$(document).off('click', '.update-btn-builder').on('click', '.update-btn-builder', async function () {
    try {
        localStorage.setItem('update', 'true');
        $('.box-builder').removeClass('loader-hidden');
        const id = $(this).attr('data-id');
        const fullHtmlCode = await generateFullHtmlCode();
        const cleanedHtmlCode = fullHtmlCode.replaceAll('active-element', '');

        await updatePreviewAndSendData(id, cleanedHtmlCode);

    } catch (error) {
        handleError(error);
    }
});

// Add Tenant
$('.add-tenant-btn').on('click', function() {
    const builderId = $(this).data('builder-id');
    $('#builderIdInput').val(builderId); // save builder id in hidden input
    $('#tenantName').val(''); // clear input
    $('#tenantFormError').hide();
    $('#addTenantModal').modal('show');
});
$('#close-tenant-btn').on('click', function() {
    $('#addTenantModal').modal('hide');
});

$('.reject-tenant').on('click', function() {
    $('#addTenantModal').modal('hide');
});

$('#tenantName').on('input', function () {
    $('#tenantFormError').addClass('d-none').hide();

    let tenantName = $('#tenantName').val();
    const maxLength = 25

    if (tenantName.length > maxLength) {
        tenantName = tenantName.slice(0, maxLength);
        $('#tenantName').val(tenantName);
        $('#tenantFormError').text(`Tenant name cannot exceed ${maxLength} characters.`).removeClass('d-none').show();
    } else {
        $('#tenantFormError').addClass('d-none').hide();
    }
});

// On form submit
$('#addTenantForm').on('submit', function(e) {
    e.preventDefault();

    const tenantName = $('#tenantName').val().trim();
    const builderId = $('#builderIdInput').val();
    $('#tenantFormError').addClass('d-none').hide();

    if (!tenantName) {
        $('#tenantFormError').text('Tenant name cannot be empty.').removeClass('d-none').show();
        return;
    }
    $('#tenantFormError').addClass('d-none').hide();

    $.ajaxSetup({
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content'),
        }
    });

    $.ajax({
        url: '/dashboard/tenant',
        method: 'POST',
        data: {
            name: tenantName,
            builder_id: builderId,
        },
        success: function(response) {
            $('#addTenantModal').modal('hide');
            $('#notif').text(response.message).addClass('visible-notif');

            setTimeout(() => {
                $('#notif').removeClass('visible-notif');
                window.location.reload();
            }, 2000);
        },
        error: function(xhr) {
            let errorMsg = 'Error creating tenant.';
            if (xhr.responseJSON && xhr.responseJSON.message) {
                errorMsg = xhr.responseJSON.message;
            }
            $('#tenantFormError').text(errorMsg).removeClass('d-none').show();
        }
    });
});
// End Add Tenant

//  Chose projects for update/save dashboard
var companiesNamesSelect = document.getElementById('company-update-name');
    if (companiesNamesSelect) {
        companiesNamesSelect.addEventListener('change', function() {
            let projectsData = JSON.parse(this.options[this.selectedIndex].getAttribute('data-project'));
            let projectSelect = document.getElementById('project-update-name');
            projectSelect.innerHTML = '<option value="choose project">Choose Project</option>';
            projectsData.forEach((project) => {
                let option = document.createElement('option');
                option.value = project.id;
                option.textContent = project.name;
                projectSelect.appendChild(option);
            });
        });
    }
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
    let name = $('.name-update-builder').val();
    let company_id = $('#company-update-name').val();
    let project_id = $('#project-update-name').val();
    const containerElement = $('.drop-wrapper')[0];
    $('.drop-wrapper').css('min-height', 'max-content');
    $('.drop-wrapper').children().removeClass('active-element');

    const canvas = document.createElement('canvas');
    canvas.width = containerElement.offsetWidth;
    canvas.height = containerElement.offsetHeight;

    try {
        const link = await html2canvas(containerElement);

        const newJson = JSON.parse(JSON.stringify(builderJson));

        const formDataUpdate = new FormData();
        formDataUpdate.append('id', id);
        formDataUpdate.append('name', name);
        formDataUpdate.append('company_id', company_id);
        if (project_id !== "0") {
            formDataUpdate.append('project_id', project_id);
        }
        formDataUpdate.append('data', fullHtmlCode);
        formDataUpdate.append('preview', link.toDataURL('image/jpeg'));
        const dataObjString = JSON.stringify(newJson);
        formDataUpdate.append('data_obj', dataObjString);

        await sendUpdateRequest(formDataUpdate, id);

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

        $('.box-builder').addClass('loader-hidden');
        setTimeout(() => {
            window.location.href = `/update-builder/${id}`;
        }, 200);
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
    $('#notif').text('Something went wrong');
    $('#notif').addClass('visible-notif');
    $('.box-builder').addClass('loader-hidden');
    setTimeout(() => {
        $('#notif').removeClass('visible-notif');
    }, 3500);
}

$(document).on('click', '.btn-copy', function () {
    let design = $(this).attr('data-design');
    let obj = $(this).attr('data-obj');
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

var dataTables = [];
var dataCharts = [];
var textEditor = [];


function getTableData(table, count, id, perPage, colorTable) {
    let data = [];
    let keys = [];
    let block = table.closest('.build-table-container');
    let varId = block.find('.select-container').attr('id');
    let varName = block.find('.select-container label').text();
    let options = [];
    block.find('select option').each(function() {
        options.push($(this).text().trim());
    });

    table.find('thead th').each(function () {
        let key = $(this).text().trim() || 0;
        keys.push(key);
    });

    let keysCopy = keys.slice();

    table.find('tbody tr').each(function () {
        var entry = {};
        $(this).find('th').each(function (i) {
            entry[keysCopy[i]] = $(this).text().trim();
        });
        data.push(entry);
    });

    let jsonData = JSON.stringify(data);


    let tableName = `table${count}`;

    if (!dataTables.some(table => table.hasOwnProperty(tableName))) {
        let short = builderJson.dataTables ? builderJson.dataTables.find(item => item.id === id)?.short : false;
        let variables = builderJson.dataTables ? builderJson.dataTables.find(item => item.id === id)?.variables : false;

        let parsedData = JSON.parse(jsonData);
        dataTables.push({
            'id': id,
            'table': parsedData,
            'short': short,
            'perPage': perPage,
            'colorTable': colorTable,
            'variables': variables ? variables : {
                id: varId,
                name: varName,
                options: []
            }
        });
    }
}

async function addData(designHtml) {
    if ($('.build-table').length > 0) {
        $('.build-table').each(function (index) {
            let id = $(this).attr('id');
            let perPage = $(this).parent().attr('data-perpage');
            let colorEven = $(this).find('thead th:nth-child(even)').css('color');
            let backgroundColorEven = $(this).find('thead th:nth-child(even)').css('background-color');
            let colorOdd = $(this).find('thead th:nth-child(odd)').css('color');
            let backgroundColorOdd = $(this).find('thead th:nth-child(odd)').css('background-color');
            let backColorRowEven = $(this).find('tbody tr:nth-child(even)').css('background-color');
            let backColorRowOdd = $(this).find('tbody tr:nth-child(odd)').css('background-color');
            let colorTextTableRow = $(this).find('tbody th').css('color');

            let colorTable = {
                'colorOdd': colorOdd,
                'colorEven': colorEven,
                'backgroundColorEven': backgroundColorEven,
                'backgroundColorOdd': backgroundColorOdd,
                'backColorRowEven': backColorRowEven,
                'backColorRowOdd': backColorRowOdd,
                'colorTextTableRow': colorTextTableRow
            }

            getTableData($(this), index + 1, id, perPage, colorTable);
        })
    }

    if ($('.chart-container').length > 0) {
        $('.chart-container').each(function () {
            let id = $(this).find('canvas').attr('id');
            let chart = []
            if (builderJson.dataCharts) {
                chart = builderJson.dataCharts.filter(item => item.id === id);
            }

            let selectContainer = $(this).closest('.isResizable').find('.select-container');
            let varId = selectContainer.attr('id');
            let varName = selectContainer.find('label').text().trim();
            let options = [];
            selectContainer.find('select option').each(function() {
                options.push($(this).text().trim());
            });

            let variables = builderJson.dataCharts ? builderJson.dataCharts.find(item => item.id === id)?.variables : false;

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
                            'showDatasetLabels': $(this).find('canvas').attr('data-datasets-labels') === 'true',
                            'variables': variables ? variables : {
                                id: varId,
                                name: varName,
                                options: []
                            }
                        });
                    }
                }
            }

        });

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
