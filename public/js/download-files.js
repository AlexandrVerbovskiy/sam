// $(document).on('click', '#downloadZip', function() {
//     const combinedData = {
//         dataCharts: dataCharts,
//         dataTables: dataTables
//     };
//
//     console.log('CLICK', combinedData);
//
//     var nameFile = $(this).attr('data-name');
//     var designHtml = $(this).attr('data-design');
//     var style = '';
//     var dataJson={};
//
//     // Получаем CSS-стили асинхронно
//     $.get("/read-css", function(data) {
//         style = data;
//     });
//
//     var js = '';
//
//     // Получаем JS-код асинхронно
//     $.get("/read-js", function(data) {
//         js = htmlDecode(data);
//     });
//
//     // wait Promise.all
//     Promise.all([
//         $.get("/read-css"),
//         $.get("/read-js")
//     ]).then(function([cssData, jsData]) {
//         style = cssData;
//         js = htmlDecode(jsData);
//
//
//
// // Сериализуйте данные в JSON
//         const combinedDataJson = JSON.stringify(combinedData, null, 4);
//
//         // create zip file
//         var zip = new JSZip();
//         let html = getHtmlForZip(designHtml, 'styles.css', 'script.js');
//         console.log(html)
//         zip.file('index.html', html);
//         zip.file('styles.css', style);
//         zip.file('script.js', js);
//         zip.file('data.json', combinedDataJson);
//
//         // base64
//         zip.generateAsync({ type: 'base64' }).then(function(content) {
//             var link = document.createElement('a');
//             link.download = 'my_archive.zip';
//             link.href = 'data:application/zip;base64,' + content;
//             link.click();
//         });
//     });
// });
//
//
// function getHtmlForZip(fullHtmlCode, style, js) {
//     var charsetMeta = '<meta charset="utf-8">';
//     var viewportMeta = '<meta name="viewport" content="width=device-width, initial-scale=1">';
//
//     // Создаем строку для подключения стилей и скриптов
//     var links = `
//         <link rel="dns-prefetch" href="//fonts.gstatic.com">
//         <link href="https://fonts.bunny.net/css?family=Nunito" rel="stylesheet">
//         <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0-alpha3/dist/css/bootstrap.min.css"
//               rel="stylesheet" integrity="sha384-KK94CHFLLe+nY2dmCWGMq91rCGa5gtU4mk92HdvYe+M/SXH301p5ILy+dN9+nJOZ" crossorigin="anonymous">
//         <script src="https://ajax.googleapis.com/ajax/libs/jquery/1.11.3/jquery.min.js"></script>
//         <script src="https://code.jquery.com/jquery-1.11.1.min.js"></script>
//         <script src="https://code.jquery.com/ui/1.11.1/jquery-ui.min.js"></script>
//         <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
//         <link rel="stylesheet" href="https://code.jquery.com/ui/1.13.0/themes/base/jquery-ui.css">
//         <link rel="stylesheet" href="./${style}">
//         <script src="./${js}" type="module"></script>
//     `;
//
//     var htmlElement = $('<html>');
//     var headElement = $('<head>');
//     var bodyElement = $('<body>');
//
//     headElement.append(charsetMeta);
//     headElement.append(viewportMeta);
//     headElement.append(links);
//
//     bodyElement.html(fullHtmlCode);
//
//     htmlElement.append(headElement);
//     htmlElement.append(bodyElement);
//
//     var fullHtmlPage = "<!DOCTYPE html>\n" + htmlElement[0].outerHTML;
//     console.log('zip')
//     return fullHtmlPage;
// }