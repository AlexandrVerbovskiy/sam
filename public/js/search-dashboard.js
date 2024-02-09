$(document).ready(function() {
    function sendSearchRequest() {
        var searchValue = $('#searchBuilder').val();
        window.location.href = `?search=${searchValue}`;
    }

    $('#searchBuilder').on('keypress change', function(event) {
        if (event.which === 13 || event.type === 'change') {
            event.preventDefault();
            sendSearchRequest();
        }
    });
});
    // function drawTable(data) {
    //     return `<div id="delete-modal-builder-${data.id}" class="modal fade" tabindex="-1" role="dialog"
    //                  aria-labelledby="confirm-delete-modal-label" aria-hidden="true">
    //                 <div class="modal-dialog">
    //                     <div class="modal-content">
    //                         <div class="modal-header">
    //                             <h5 class="modal-title" id="confirm-delete-modal-label">Confirm disable</h5>
    //                             <button type="button" class="close fa fa-close" data-dismiss="modal"
    //                                     aria-hidden="true"></button>
    //                         </div>
    //                         <div class="modal-body">
    //                             Are you sure you want to DISABLE company ${data.name}?
    //                         </div>
    //                         <div class="modal-footer">
    //                             <button type="button" class="btn btn-cancel" aria-label="Close" data-dismiss="modal">
    //                                 Reject
    //                             </button>
    //                             <button type="submit" class="btn btn-disable" id="delete-builder" data-dismiss="modal"
    //                                     data-id="${data.id}">Delete
    //                             </button>
    //                         </div>
    //                     </div>
    //                 </div>
    //             </div>
    //             <tr>
    //                 <td data-label="Board ID" class="align-middle">
    //                     ${data.id}
    //                 </td>
    //                 <td data-label="Name" class="align-middle">
    //                     <div class="preview-img-block">
    //                         <div class="close-preview"><i class="fa fa-close"></i></div>
    //                         <div class="download-preview"><i class="fa-solid fa-download"></i></div>
    //                         <img class="preview-img" src="${data.preview}" data-name="${data.name}"/>
    //                     </div>
    //                 </td>
    //                 <td data-label="Name" class="align-middle">
    //                     {${data.name}
    //                 </td>
    //                 <td data-label="Company" class="align-middle">
    //                     ${data.company.name}
    //                 </td>
    //                 <td data-label="Create data" class="align-middle">
    //                     ${data.created_at}
    //                 </td>
    //                 <td data-label="Update data" class="align-middle">
    //                     ${data.updated_at}
    //                 </td>
    //
    //                 <td data-label="Copy Design" class="align-middle">
    //                     <button class="btn btn-copy"
    //                             data-obj="${data.json)}" data-design="${data.data}"
    //                             type="button">Copy Design</button>
    //                 </td>
    //                 <td data-label="Download" class="align-middle">
    //                     <a
    //                             href="/storage/${data.zip}"
    //                             target="_blank"
    //                             class="btn btn-edit"
    //                             id="downloadZip"
    //                             data-name="${data.name}"
    //                             data-design="${data.data}"
    //                             type="button">Download
    //                     </a>
    //                 </td>
    //                 <td data-label="Update" class="align-middle">
    //                     <a href="/update-builder/${data.id}" class="btn btn-view"
    //                        type="button">Update</a>
    //                 </td>
    //                 <td data-label="Delete" class="align-middle">
    //                     <button data-toggle="modal"
    //                             data-target="#delete-modal-builder-${data.id}"
    //                             class="btn btn-disable" type="button">Delete</button>
    //                 </td>
    //             </tr>`
    // }



