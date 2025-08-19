var myChartsItems = {};
var data;
var body = document.querySelector("body");

var iconExcel =
    '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"><defs><linearGradient id="a" x1="4.494" y1="-2092.086" x2="13.832" y2="-2075.914" gradientTransform="translate(0 2100)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#18884f"></stop><stop offset="0.5" stop-color="#117e43"></stop><stop offset="1" stop-color="#0b6631"></stop></linearGradient></defs><title>file_type_excel</title><path d="M19.581,15.35,8.512,13.4V27.809A1.192,1.192,0,0,0,9.705,29h19.1A1.192,1.192,0,0,0,30,27.809h0V22.5Z" style="fill:#185c37"></path><path d="M19.581,3H9.705A1.192,1.192,0,0,0,8.512,4.191h0V9.5L19.581,16l5.861,1.95L30,16V9.5Z" style="fill:#21a366"></path><path d="M8.512,9.5H19.581V16H8.512Z" style="fill:#107c41"></path><path d="M16.434,8.2H8.512V24.45h7.922a1.2,1.2,0,0,0,1.194-1.191V9.391A1.2,1.2,0,0,0,16.434,8.2Z" style="opacity:0.10000000149011612;isolation:isolate"></path><path d="M15.783,8.85H8.512V25.1h7.271a1.2,1.2,0,0,0,1.194-1.191V10.041A1.2,1.2,0,0,0,15.783,8.85Z" style="opacity:0.20000000298023224;isolation:isolate"></path><path d="M15.783,8.85H8.512V23.8h7.271a1.2,1.2,0,0,0,1.194-1.191V10.041A1.2,1.2,0,0,0,15.783,8.85Z" style="opacity:0.20000000298023224;isolation:isolate"></path><path d="M15.132,8.85H8.512V23.8h6.62a1.2,1.2,0,0,0,1.194-1.191V10.041A1.2,1.2,0,0,0,15.132,8.85Z" style="opacity:0.20000000298023224;isolation:isolate"></path><path d="M3.194,8.85H15.132a1.193,1.193,0,0,1,1.194,1.191V21.959a1.193,1.193,0,0,1-1.194,1.191H3.194A1.192,1.192,0,0,1,2,21.959V10.041A1.192,1.192,0,0,1,3.194,8.85Z" style="fill:url(#a)"></path><path d="M5.7,19.873l2.511-3.884-2.3-3.862H7.758L9.013,14.6c.116.234.2.408.238.524h.017c.082-.188.169-.369.26-.546l1.342-2.447h1.7l-2.359,3.84,2.419,3.905H10.821l-1.45-2.711A2.355,2.355,0,0,1,9.2,16.8H9.176a1.688,1.688,0,0,1-.168.351L7.515,19.873Z" style="fill:#fff"></path><path d="M28.806,3H19.581V9.5H30V4.191A1.192,1.192,0,0,0,28.806,3Z" style="fill:#33c481"></path><path d="M19.581,16H30v6.5H19.581Z" style="fill:#107c41"></path></g></svg>';

var query = "";
var searchType = 'contains';
var filteredRows = [];
var filteredData = [];
var showFilter = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
        <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
        <g id="SVGRepo_iconCarrier"> <path d="M3 4.6C3 4.03995 3 3.75992 3.10899 3.54601C3.20487 3.35785 3.35785 3.20487
        3.54601 3.10899C3.75992 3 4.03995 3 4.6 3H19.4C19.9601 3 20.2401 3 20.454 3.10899C20.6422 3.20487 20.7951 3.35785
        20.891 3.54601C21 3.75992 21 4.03995 21 4.6V6.33726C21 6.58185 21 6.70414 20.9724 6.81923C20.9479 6.92127 20.9075
        7.01881 20.8526 7.10828C20.7908 7.2092 20.7043 7.29568 20.5314 7.46863L14.4686 13.5314C14.2957 13.7043 14.2092
        13.7908 14.1474 13.8917C14.0925 13.9812 14.0521 14.0787 14.0276 14.1808C14 14.2959 14 14.4182 14 14.6627V17L10
        21V14.6627C10 14.4182 10 14.2959 9.97237 14.1808C9.94787 14.0787 9.90747 13.9812 9.85264 13.8917C9.7908 13.7908
        9.70432 13.7043 9.53137 13.5314L3.46863 7.46863C3.29568 7.29568 3.2092 7.2092 3.14736 7.10828C3.09253 7.01881
        3.05213 6.92127 3.02763 6.81923C3 6.70414 3 6.58185 3 6.33726V4.6Z"
        stroke="#797979" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></g></svg>`;
var hideFilter = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M21 21L3 3V6.33726C3 6.58185 3 6.70414 3.02763 6.81923C3.05213 6.92127 3.09253 7.01881 3.14736 7.10828C3.2092 7.2092 3.29568 7.29568 3.46863 7.46863L9.53137 13.5314C9.70432 13.7043 9.7908 13.7908 9.85264 13.8917C9.90747 13.9812 9.94787 14.0787 9.97237 14.1808C10 14.2959 10 14.4182 10 14.6627V21L14 17V14M8.60139 3H19.4C19.9601 3 20.2401 3 20.454 3.10899C20.6422 3.20487 20.7951 3.35785 20.891 3.54601C21 3.75992 21 4.03995 21 4.6V6.33726C21 6.58185 21 6.70414 20.9724 6.81923C20.9479 6.92127 20.9075 7.01881 20.8526 7.10828C20.7908 7.2092 20.7043 7.29568 20.5314 7.46863L16.8008 11.1992" stroke="#797979" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g></svg>`;
var rule = `<svg viewBox="0 0 24 24" version="1.1" xmlns="http://www.w3.org/2000/svg"
xmlns:xlink="http://www.w3.org/1999/xlink" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g>
<g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier">
<title>formula_line</title> <g id="页面-1" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
<g id="Editor" transform="translate(-480.000000, -96.000000)"> <g id="formula_line" transform="translate(480.000000, 96.000000)">
<path d="M24,0 L24,24 L0,24 L0,0 L24,0 Z M12.5934901,23.257841 L12.5819402,23.2595131 L12.5108777,23.2950439
L12.4918791,23.2987469 L12.4918791,23.2987469 L12.4767152,23.2950439 L12.4056548,23.2595131 C12.3958229,23.2563662
12.3870493,23.2590235 12.3821421,23.2649074 L12.3780323,23.275831 L12.360941,23.7031097 L12.3658947,23.7234994
L12.3769048,23.7357139 L12.4804777,23.8096931 L12.4953491,23.8136134 L12.4953491,23.8136134 L12.5071152,23.8096931
L12.6106902,23.7357139 L12.6232938,23.7196733 L12.6232938,23.7196733 L12.6266527,23.7031097 L12.609561,23.275831
C12.6075724,23.2657013 12.6010112,23.2592993 12.5934901,23.257841 L12.5934901,23.257841 Z M12.8583906,23.1452862
L12.8445485,23.1473072 L12.6598443,23.2396597 L12.6498822,23.2499052 L12.6498822,23.2499052 L12.6471943,23.2611114
L12.6650943,23.6906389 L12.6699349,23.7034178 L12.6699349,23.7034178 L12.678386,23.7104931 L12.8793402,23.8032389
C12.8914285,23.8068999 12.9022333,23.8029875 12.9078286,23.7952264 L12.9118235,23.7811639 L12.8776777,23.1665331
C12.8752882,23.1545897 12.8674102,23.1470016 12.8583906,23.1452862 L12.8583906,23.1452862 Z M12.1430473,23.1473072
C12.1332178,23.1423925 12.1221763,23.1452606 12.1156365,23.1525954 L12.1099173,23.1665331 L12.0757714,23.7811639
 C12.0751323,23.7926639 12.0828099,23.8018602 12.0926481,23.8045676 L12.108256,23.8032389 L12.3092106,23.7104931
L12.3186497,23.7024347 L12.3186497,23.7024347 L12.3225043,23.6906389 L12.340401,23.2611114 L12.337245,23.2485176
L12.337245,23.2485176 L12.3277531,23.2396597 L12.1430473,23.1473072 Z" id="MingCute" fill-rule="nonzero"> </path>
 <path d="M5,4.5 C5,3.67157 5.67157,3 6.5,3 L17.5,3 C18.3284,3 19,3.67157 19,4.5 L19,5
 C19,5.55228 18.5523,6 18,6 C17.4477,6 17,5.55228 17,5 L7,5 L7,5.54007 L13.5622,11.1648 C14.0744,11.6038 14.0744,12.3962
13.5622,12.8352 L7,18.4599 L7,19 L17,19 C17,18.4477 17.4477,18 18,18 C18.5523,18 19,18.4477 19,19 L19,19.5 C19,20.3284
18.3284,21 17.5,21 L6.5,21 C5.67157,21 5,20.3284 5,19.5 L5,18.23 C5,17.7921 5.19134,17.3761 5.52381,17.0911 L11.4634,12
L5.52381,6.90892 C5.19134,6.62394 5,6.20792 5,5.77003 L5,4.5 Z" id="路径" fill="#09244B"> </path> </g> </g> </g> </g></svg>`;

let variable = `<svg fill="#09244b" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" enable-background="new 0 0 100 100"
xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round"
stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <path d="M70.9,39.7c3.1,0,9.1-2.5,9.1-10.6c0-8.1-5.8-8.5-7.6-8.5c-3.6,0-7.1,2.6-10.2,7.9C59.1,34,55.6,40,55.6,40
l-0.1,0c-0.8-3.8-1.4-7-1.7-8.4C53.2,28.3,49.3,21,41.3,21c-8,0-15.3,4.6-15.3,4.6l0,0c-1.4,0.9-2.3,2.4-2.3,4.1 c0,2.7,2.2,4.9,4.9,4.9c0.8,0,1.5-0.2,2.1-0.5l0,0c0,0,6.1-3.4,7.4,0c0.4,1,0.7,2.2,1.1,3.4c1.6,5.2,3,11.4,4.2,17l-5.2,7.6
c0,0-5.9-2.1-9-2.1S20,62.5,20,70.6s5.8,8.5,7.6,8.5c3.6,0,7.1-2.6,10.2-7.9c3.1-5.5,6.6-11.5,6.6-11.5c1,5,1.9,9,2.4,10.6 c2,5.7,6.6,9.1,12.7,9.1c0,0,6.3,0,13.7-4.2c1.8-0.7,3.1-2.5,3.1-4.5c0-2.7-2.2-4.9-4.9-4.9c-0.8,0-1.5,0.2-2.1,0.5l0,0
c0,0-5.3,3-7.1,0.6c-1.3-2.5-2.4-5.7-3.2-9.7c-0.8-3.6-1.7-7.8-2.5-11.9l5.3-7.7C61.9,37.6,67.8,39.7,70.9,39.7z">

</path> </g></svg>`

let searchState = {};
let stateChart = {};
var fullTableJson = [];

let initialChartData = {};
let initialTableData = {};

let initOptionsId = [];

function t(key) {
    try {
        const data = JSON.parse(translates);
        const value = data[key];
        return typeof value === 'string' ? value : key;
    } catch (e) {
        return key;
    }
}

function initializeSearchState(tableId, columnCount) {
    if (!searchState[tableId]) {
        searchState[tableId] = {
            filteredRows: [],
            queries: new Array(columnCount).fill(''),
            types: new Array(columnCount).fill('contains'),
            between: new Array(columnCount).fill({'from': "", "to": ""}),
            type_column: new Array(columnCount).fill(''),
            columnsNames: [],
            visibleRows: [],
            sort: {
                "column": "",
                "direction": ""
            },
            groupBy: {
                group_columns: [],
                settings_columns: []
            },
            options: []
        };
    }
}

function initializeChartState(id, dataChart) {
    let datasets = [];
    dataChart.datasets.forEach(data => datasets.push(data.label));
    if (!stateChart[id]) {
        stateChart[id] = {
            group_by: {
                "operator": ""
            },
            filters: {
                "datasets": datasets,
                "axis-x": dataChart.labels.map(item => t(item.trim()))
            }
        }
    }
}

async function index() {
    try {
        let data = dataByJson;
        if (!data) {
            console.error("Error");
            return;
        }

        console.log('translates', JSON.parse(translates));

        if (data && data.dataCharts && data.dataCharts.length) {
            updateDataChart(data)
        } else {
            let blocksCharts = document.querySelectorAll('.isResizable');
            if (blocksCharts) {
                blocksCharts.forEach(item => item.innerHTML = "");
            }
        }

        if (data && data.textEditor && data.textEditor.length) {
            let blocksText = document.querySelectorAll('.containers-text');
            if (blocksText) {
                blocksText.forEach(item => {
                    let id = item.getAttribute("id");
                    data.textEditor.forEach(item2 => {
                        if (id == item2.id) {
                            item.style.color = "grey";
                            item.innerHTML = item2.text;
                        } else {
                            item.innerHTML = "";
                        }
                    })
                });
            }
        } else {
            let blocksText = document.querySelectorAll('.containers-text');
            if (blocksText) {
                blocksText.forEach(item => item.innerHTML = "");
            }
        }

        if (data && data.images && data.images.length) {
            let blocksImg = document.querySelectorAll('.containers-img .image');
            if (blocksImg) {
                blocksImg.forEach(item => {
                    let id = item.getAttribute("id");
                    data.images.forEach((imageBlock) => {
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

        if (data && data.cards && data.cards.length) {
            data.cards.forEach((cardData) => {
                const cardId = cardData.id;
                const cardElement = document.getElementById(cardId);

                if (!cardElement) {
                    console.error(`Card element with id ${cardId} not found.`);
                    return;
                }

                const cardHeader = cardElement.querySelector(".card-title");
                const cardText = cardElement.querySelector(".card-text");
                const cardLink = cardElement.querySelector(".card-btn");
                cardElement.style.backgroundImage = cardData.colorBtn;

                if (cardHeader) {
                    cardHeader.textContent = cardData.header;
                }

                if (cardText) {
                    cardText.textContent = cardData.text;
                }
            });
        } else {
            let blocksCards = document.querySelectorAll('.containers-card-wrapper ');
            if (blocksCards) {
                blocksCards.forEach(item => item.innerHTML = "");
            }
        }

        if (data && data.dataTables && data.dataTables.length) {
            updateDataTable(data)
        }

        let parentContainers = document.querySelectorAll(".containers-card-wrapper");
        if (parentContainers) {
            parentContainers.forEach((parentContainer) => {
                parentContainer.innerHTML = "";
            });
        }

        data.cards.forEach((cardData) => {
            let parentID = cardData.parentID;
            let parentContainer = document.querySelector(`.containers-card-wrapper[id="${parentID}"]`);

            if (parentContainer) {
                let cardHTML = createCardHTML(cardData);
                parentContainer.insertAdjacentHTML("beforeend", cardHTML);
            }
        });

        fetchDataForOptions(initOptionsId);

    } catch (error) {
        console.error("An error occurred:", error);
    }
};

function fetchDataForOptions(optionsArray) {
    optionsArray.forEach(item => {
        const {id, option_id} = item;

        const requestData = {dataset_id: option_id};
        const queryParams = new URLSearchParams(requestData).toString();
        const url = `${domain}/api/element?${queryParams}`;

        createLoadingOverlay();

        let xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('loadstart', function () {
            console.log('Upload started');
        });

        xhr.upload.addEventListener('progress', function (event) {
            if (event.lengthComputable) {
                let percentComplete = (event.loaded / event.total) * 100;
                console.log(`Load: ${percentComplete.toFixed(2)}%`);
            }
        });

        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                removeLoadingOverlay();

                if (xhr.status === 200) {
                    let responseData = JSON.parse(xhr.responseText);

                    if (id.includes('myChart')) {
                        let chartToUpdate = myChartsItems[id];
                        if (chartToUpdate) {
                            chartToUpdate.data.labels = responseData.data.labels.map(label => t(label));;
                            chartToUpdate.data.datasets = responseData.data.datasets;
                            chartToUpdate.update();

                            let labels = responseData.data.datasets.map(data => data.label);
                            stateChart[id] = {
                                group_by: {"operator": ""},
                                filters: {
                                    "datasets": labels,
                                    "axis-x": responseData.data.labels.map(item => item.trim())
                                }
                            };

                            updatePopupGroupSelectors(id, responseData);
                            generateChartFilterInputs(id, responseData.dataset, requestData);
                        } else {
                            console.log(`Chart with id ${id} not found in myChartsItems.`);
                        }
                    }

                    if (id.includes('table')) {
                        getUpdateTableAfterResponse(id, responseData.data);
                        generateTableFilterInputs(id, responseData.dataset, requestData);
                    }

                } else {
                    console.error('Error fetching data:', xhr.statusText);
                }
            }
        };

        xhr.open('GET', url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.send();
    });
}

let selectContainers = document.querySelectorAll('.select-container');

selectContainers.forEach(container => {
    container.addEventListener('change', function () {
        let select = container.querySelector('select');

        let elementId = container.id.replace('select-', '');
        let selectedOption = select.value;

        let requestData = {};
        if (selectedOption !== 'none') {
            requestData = {
                dataset_id: selectedOption,
            };
        }

        if (selectedOption == 'none' && elementId.includes('myChart')) {
            resetChartToInitialState(elementId.trim());
            return;
        }

        if (selectedOption == 'none' && elementId.includes('table')) {
            resetTableToInitialState(elementId);
            getUpdateTableAfterResponse(elementId, initialTableData[elementId].table);
            return;
        }

        let queryParams = new URLSearchParams(requestData).toString();
        let url = `${domain}/api/element?${queryParams}`;

        createLoadingOverlay();

        let xhr = new XMLHttpRequest();
        xhr.upload.addEventListener('loadstart', function () {
            console.log('Upload started');
        });
        xhr.upload.addEventListener('progress', function (event) {
            if (event.lengthComputable) {
                let percentComplete = (event.loaded / event.total) * 100;
                console.log(`Load: ${percentComplete.toFixed(2)}%`);
            }
        });

        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                removeLoadingOverlay();

                if (xhr.status === 200) {
                    let responseData = JSON.parse(xhr.responseText);

                    if (elementId.includes('myChart')) {
                        let chartToUpdate = myChartsItems[elementId];

                        if (chartToUpdate) {
                            chartToUpdate.data.labels = responseData.data.labels;
                            chartToUpdate.data.datasets = responseData.data.datasets;
                            chartToUpdate.update();
                            let labels = [];

                            console.log('responseData', responseData.data)
                            responseData.data.datasets.forEach(data => labels.push(data.label));
                            stateChart[elementId] = {
                                group_by: {
                                    "operator": "",
                                },
                                filters: {
                                    "datasets": labels,
                                    "axis-x": responseData.data.labels.map(item => item.trim()),
                                }
                            }
                            updatePopupGroupSelectors(elementId, responseData);
                            generateChartFilterInputs(elementId, responseData.datasets, requestData)
                        } else {
                            console.log(`Chart with id ${elementId} not found in myChartsItems.`);
                        }
                    }

                    if (elementId.includes('table')) {
                        let tableId = elementId;
                        getUpdateTableAfterResponse(tableId, responseData.data);
                        generateTableFilterInputs(tableId, responseData.dataset, requestData);
                    }
                } else {
                    console.error('Error fetching data:', xhr.statusText);
                }
            }
        };

        xhr.open('GET', url, true);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.send();
    });
});

// Hide popups
function hidePopupsGroup() {
    setTimeout(() => {
        let popupBlock = document.querySelectorAll('.custom-variables-popup-group');
        if (popupBlock.length > 0) {
            popupBlock.forEach((popup) => {
                popup.classList.remove('movePopup')
            });
        }
    }, 100)
}

// For Table
function generateTableFilterInputs(tableId, dataset, requestData) {
    hidePopupsGroup();
    const filterContainer = document.createElement('div');
    filterContainer.classList.add('filter-container');

    dataset.filters.forEach(filter => {
        const filterGroup = document.createElement('div');
        filterGroup.classList.add('filter-group');

        const label = document.createElement('label');
        label.textContent = t(filter.column);

        const operatorInfo = document.createElement('p');
        operatorInfo.textContent = `${t('Operator')}: ${t(filter.operator)}`;
        // if (filter.input) {
            if (filter.operator === 'between') {
                const fromLabel1 = document.createElement('label');
                fromLabel1.textContent = t(filter.column);
                const fromLabel = document.createElement('label');
                fromLabel.textContent = `${t('From')}:`;
                const fromInput = document.createElement('input');
                fromInput.type = filter.operator;
                fromInput.dataset.column = filter.column;
                fromInput.dataset.operator = 'from';

                const toLabel = document.createElement('label');
                toLabel.textContent = `${t('To')}:`;
                const toInput = document.createElement('input');
                toInput.type = filter.operator;
                toInput.dataset.column = filter.column;
                toInput.dataset.operator = 'to';

                filterGroup.appendChild(fromLabel1);
                filterGroup.appendChild(operatorInfo);
                filterGroup.appendChild(fromLabel);
                filterGroup.appendChild(fromInput);
                filterGroup.appendChild(toLabel);
                filterGroup.appendChild(toInput);
            } else {
                const input = document.createElement('input');
                input.type = filter.input;
                input.dataset.column = filter.column;
                if (filter.input) {
                    input.placeholder = `Enter ${filter.input}`;
                } else {
                    input.placeholder = `Enter text`;
                }

                input.value = filter?.query?.join(',')
                filterGroup.appendChild(label);
                filterGroup.appendChild(operatorInfo);
                filterGroup.appendChild(input);
            }
            filterContainer.appendChild(filterGroup);
        // }
    });

    let elem = document.querySelector(`#${tableId}`).parentElement;
    createCustomVariablesPopup(tableId, elem, filterContainer, dataset, requestData);
}

// For Chart
function generateChartFilterInputs(chartId, dataset, requestData) {
    hidePopupsGroup();
    const filterContainer = document.createElement('div');
    filterContainer.classList.add('filter-container');

    if (typeof dataset !== "undefined") {
        const filterGroup = document.createElement('div');
        filterGroup.classList.add('filter-group');

        const label = document.createElement('label');
        label.textContent = t('Dataset Query');

        const input = document.createElement('input');
        input.type = dataset.dataset_query.input || 'text';
        input.name = 'dataset_query';
        if (input.type) {
            input.placeholder = `Enter ${input.type}`;
        } else {
            input.placeholder = `Enter text`;
        }

        filterGroup.appendChild(label);
        filterGroup.appendChild(input);
        filterContainer.appendChild(filterGroup);
    }


    if (typeof dataset !== "undefined" && dataset["x-axis_query"]?.input) {
        const filterGroup = document.createElement('div');
        filterGroup.classList.add('filter-group');

        const label = document.createElement('label');
        label.textContent = t('X-axis Query');

        const input = document.createElement('input');
        input.type = dataset["x-axis_query"].input;
        input.name = 'x-axis_query';
        input.placeholder = `Enter ${input.type}`;

        filterGroup.appendChild(label);
        filterGroup.appendChild(input);
        filterContainer.appendChild(filterGroup);
    }

    console.log('filterContainer', filterContainer);
    let elem = document.querySelector(`#${chartId}`).closest('.isResizable');
    if (elem) {
        createCustomVariablesPopup(chartId, elem, filterContainer, dataset, requestData);
    }
}

function createCustomVariablesPopup(elemId, elem, filterContainer, dataset, requestData) {
    let btn = document.createElement('div');
    btn.classList.add('custom-variables-btn');
    btn.innerHTML = variable;

    let popup = document.createElement('div');
    popup.classList.add('custom-variables-popup-group');

    let sendBtn = document.createElement('button');
    sendBtn.textContent = t('Filter');
    sendBtn.classList.add('send-btn', 'btn', 'btn-outline-success', 'py-2', 'lh-1', 'mt-2', 'me-3');

    const resetButton = document.createElement('button');
    resetButton.textContent = t('Reset Filter');
    resetButton.classList.add('reset-elem-btn', 'btn', 'btn-outline-warning', 'py-2', 'lh-1', 'mt-2');
    resetButton.addEventListener('click', () => {
        resetElemFilters(elemId);
        let popupBlock = elem.querySelector('.custom-variables-popup-group');
        if (popupBlock) {
            popupBlock.classList.remove('movePopup');
        }
    });

    let block = document.createElement('div');
    block.classList.add('custom-variables-popup-group-btns', 'mb-2', 'd-flex', 'justify-content-center');
    block.appendChild(sendBtn);
    block.appendChild(resetButton);
    popup.appendChild(filterContainer);
    popup.appendChild(block);
    elem.prepend(btn);
    elem.prepend(popup);

    btn.addEventListener('click', function (e) {
        let popupBlock = elem.querySelector('.custom-variables-popup-group');
        if (popupBlock) {
            popupBlock.classList.toggle('movePopup');
        }
    });

    sendBtn.addEventListener('click', function () {
        if (elemId.includes('table')) {
            sendTableFilterData(elemId, filterContainer, dataset, requestData);
        } else {
            sendChartFilterData(elemId, filterContainer, dataset, requestData);
        }
        let popupBlock = elem.querySelector('.custom-variables-popup-group');
        if (popupBlock) {
            popupBlock.classList.remove('movePopup');
        }
    });
}

function resetElemFilters(elemId) {
    let select = document.querySelector(`#select-${elemId} select`);
    if (select) {
        // console.log('Selected value:', select.value);
        let arr = [{
            id: elemId,
            option_id: select.value,
        }];

        fetchDataForOptions(arr);
    }
}


function sendTableFilterData(tableId, filterContainer, dataset, requestData) {

    dataset.filters.forEach(filter => {
        let inputFrom = filterContainer.querySelector(`input[data-column="${filter.column}"][data-operator="from"]`);
        let inputTo = filterContainer.querySelector(`input[data-column="${filter.column}"][data-operator="to"]`);

        if (inputFrom && inputTo) {
            if (filter.operator === 'between') {
                filter.from = inputFrom.value.trim() === '' ? null : inputFrom.value.trim();
                filter.to = inputTo.value.trim() === '' ? null : inputTo.value.trim();
            }
        } else {
            let input = filterContainer.querySelector(`input[data-column="${filter.column}"]`);
            if (input) {
                filter.query = input.value.trim() === '' ? [] : input.value.split(',').map(item => item.trim());
            }
        }
    });

    let datasetData = {
        sort: dataset.sort,
        filters: dataset.filters,
        group_by: dataset.group_by,
        new_columns: dataset.new_columns
    };

    requestData.dataset = JSON.stringify(datasetData);

    let queryParams = new URLSearchParams(requestData).toString();
    let url = `${domain}/api/element?${queryParams}`;

    createLoadingOverlay();

    let xhr = new XMLHttpRequest();
    xhr.upload.addEventListener('loadstart', function () {
        console.log('Upload started');
    });
    xhr.upload.addEventListener('progress', function (event) {
        if (event.lengthComputable) {
            let percentComplete = (event.loaded / event.total) * 100;
            console.log(`Load: ${percentComplete.toFixed(2)}%`);
        }
    });

    xhr.onreadystatechange = function () {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            removeLoadingOverlay();

            if (xhr.status === 200) {
                let responseData = JSON.parse(xhr.responseText);
                getUpdateTableAfterResponse(tableId, responseData.data);
                generateTableFilterInputs(tableId, responseData.dataset, requestData);
            } else {
                console.error('Error fetching data:', xhr.statusText);
            }
        }
    };

    xhr.open('GET', url, true);
    xhr.send();
}

function sendChartFilterData(chartId, filterContainer, dataset, requestData) {
    let datasetQueryInput = filterContainer.querySelector('input[name="dataset_query"]');
    let xAxisQueryInput = filterContainer.querySelector('input[name="x-axis_query"]');

    if (datasetQueryInput) {
        dataset.dataset_query.values = datasetQueryInput.value.trim() === '' ? [] : datasetQueryInput.value.split(',').map(item => item.trim());
    }

    if (xAxisQueryInput) {
        dataset["x-axis_query"].values = xAxisQueryInput.value.trim() === '' ? [] : xAxisQueryInput.value.split(',').map(item => item.trim());
    }

    let datasetData = {
        'datasets': dataset.datasets,
        'dataset_query': dataset.dataset_query,
        'labels': dataset.labels,
        'label_operator': dataset.label_operator,
        'x-axis': dataset["x-axis"],
        'x-axis_query': dataset["x-axis_query"]
    };

    requestData.dataset = JSON.stringify(datasetData);

    let queryParams = new URLSearchParams(requestData).toString();
    let url = `${domain}/api/element?${queryParams}`;

    createLoadingOverlay();

    let xhr = new XMLHttpRequest();
    xhr.upload.addEventListener('loadstart', function () {
        console.log('Upload started');
    });
    xhr.upload.addEventListener('progress', function (event) {
        if (event.lengthComputable) {
            let percentComplete = (event.loaded / event.total) * 100;
        }
    });

    xhr.onreadystatechange = function () {
        if (xhr.readyState === XMLHttpRequest.DONE) {
            removeLoadingOverlay();

            if (xhr.status === 200) {
                let responseData = JSON.parse(xhr.responseText);

                console.log('responseData-sendChartFilterData', responseData)

                let chartToUpdate = myChartsItems[chartId];

                if (chartToUpdate) {
                    chartToUpdate.data.labels = responseData.data.labels;
                    chartToUpdate.data.datasets = responseData.data.datasets;
                    chartToUpdate.update();

                    let labels = responseData.data.datasets.map(data => data.label);
                    stateChart[chartId] = {
                        group_by: {
                            "operator": "",
                        },
                        filters: {
                            "datasets": labels,
                            "axis-x": responseData.data.labels.map(item => item.trim()),
                        }
                    };
                    updatePopupGroupSelectors(chartId, responseData);
                    generateChartFilterInputs(chartId, responseData.data.datasets, requestData);
                } else {
                    console.log(`Chart with id ${chartId} not found in myChartsItems.`);
                }
            } else {
                console.error('Error fetching data:', xhr.statusText);
            }
        }
    };

    xhr.open('GET', url, true);
    xhr.send();
}

function getUpdateTableAfterResponse(tableId, responseData) {
    let tableInit = dataByJson.dataTables.find(table => table.id === tableId);
    tableInit.table = responseData;
    let tableElem = document.getElementById(tableId);

    tableElem.innerHTML = "";

    let newData = Object.keys(responseData).map(key => responseData[key]);
    fullTableJson = fullTableJson.map(table => {
        if (table.id === tableId) {
            return {
                id: tableId,
                perPage: tableInit.perPage,
                fullTable: newData,
            };
        } else {
            return table;
        }
    });
    let ft = fullTableJson.find(table => table.id === tableId).fullTable;
    let tbody = document.createElement("tbody");

    newData.forEach(rowData => {
        let dataRow = document.createElement("tr");

        Object.values(rowData).forEach(cellValue => {
            let td = document.createElement("td");
            td.textContent = cellValue;
            dataRow.appendChild(td);
        });

        tbody.appendChild(dataRow);
    });


    if (ft.length > 0) {
        let columnsNames = Object.keys(ft[0]);

        let colorOdd = typeof tableInit.colorTable !== "undefined" ? tableInit.colorTable.colorOdd : null;
        let colorEven = typeof tableInit.colorTable !== "undefined" ? tableInit.colorTable.colorEven : null;
        let backgroundTableEven = typeof tableInit.colorTable !== "undefined" ? tableInit.colorTable.backgroundColorEven : null;
        let backgroundTableOdd = typeof tableInit.colorTable !== "undefined" ? tableInit.colorTable.backgroundColorOdd : null;
        let perPage = typeof tableInit.perPage !== "undefined" ? tableInit.perPage : parseInt(tableElem.closest(".build-table-wrapper").getAttribute("data-perpage"));
        let pagTableId = `p-${tableId}`;

        let tablePaginationBlock = document.getElementById(`${pagTableId}`);
        let paginationList = tablePaginationBlock.querySelector(".ydc-pagination");


        renderTableHead(tableElem, columnsNames, backgroundTableEven, colorEven, backgroundTableOdd, colorOdd, tableId, pagTableId, paginationList, perPage)

        tableElem.appendChild(tbody);

        if (searchState[tableId]) {
            searchState[tableId].filteredRows = newData;
            searchState[tableId].columnsNames = columnsNames;

            searchState[tableId].queries = new Array(columnsNames.length).fill('');
            searchState[tableId].types = new Array(columnsNames.length).fill(t('contains'));
            searchState[tableId].between = new Array(columnsNames.length).fill(t('from'));
            searchState[tableId].type_column = new Array(columnsNames.length).fill('');
        }

        let tableWrapper = tableElem.parentElement;

        let popupRules = tableWrapper.querySelector('.popup-group');
        popupRules.innerHTML = "";

        popupRules.appendChild(createMultiSelect(columnsNames, tableId, 'Columns Names'));

        let btnFilter = document.createElement('div');
        btnFilter.classList.add('table-filter-btn');
        btnFilter.innerHTML = `<button class="reset-filter-btn btn btn-outline-warning">${t('Reset Filter')}</button>` +
            `<button class="get-filter-btn btn btn-outline-success">${t('Filter')}</button>`;
        popupRules.appendChild(btnFilter);

        btnFilter.querySelector('.get-filter-btn').addEventListener('click', async function (e) {
            createLoadingOverlay();

            await new Promise(resolve => setTimeout(resolve, 1000));

            getGroupTable(tableId, colorTable, pagTableId, perPage, e);
            let popupGr = document.querySelectorAll('.popup-group');
            popupGr.forEach(p => {
                p.classList.remove('movePopup');
            });

            removeLoadingOverlay();
        });

        btnFilter.querySelector('.reset-filter-btn').addEventListener('click', async function () {
            let ft = fullTableJson.find(table => table.id === tableId).fullTable;
            searchState[tableId].filteredRows = Array.from(ft);
            let arr = Array.from(ft);
            let columnsNames = Object.keys(ft[0]);
            searchState[tableId].newColumns = columnsNames;

            let select = popupRules.querySelector('[data-label="columns names"]');
            select.setAttribute('data-value', columnsNames);
            let selectBlock = select.closest('.msd');
            selectBlock.querySelectorAll('.msd_options_option').forEach(function (checkbox) {
                if (!checkbox.classList.contains('msd_options_option-check')) {
                    checkbox.querySelector('.js-msdCheck').click();
                }
            });

            let allSingSelect = popupRules.querySelectorAll('.block-group-rule .msd');
            allSingSelect.forEach(item => {
                for (let label of item.querySelectorAll('.msd_label')) {
                    label.setAttribute('data-value', 'Select rule');
                    label.innerText = "Select rule";
                }
                item.querySelectorAll('.msd_options_option').forEach(checkbox => {
                    if (checkbox.classList.contains('msd_options_option-check')) {
                        checkbox.querySelector('.js-msdCheck').click();
                    }
                });
            });

            searchState[tableId].queries = searchState[tableId].queries.map(q => Array.isArray(q) ? q = [] : q = "");
            searchState[tableId].visibleRows = arr;
            searchState[tableId].sort.column = "";
            searchState[tableId].sort.direction = "";

            await updateTableDisplay(searchState[tableId].filteredRows, 1, perPage, pagTableId, 0);
            await setupPagination(tableId, searchState[tableId].filteredRows.length, pagTableId, perPage, 0, searchState[tableId].filteredRows);
            await showRowCount(perPage, 1, searchState[tableId].filteredRows.length, pagTableId);
            await renderTableHead(tableElem, columnsNames, backgroundTableEven, colorEven, backgroundTableOdd, colorOdd, tableId, pagTableId, paginationList, perPage);
        });

        let fT = fullTableJson.find(table => table.id === tableId).fullTable;
        let blockT = [];
        let colorTable = {
            'backgroundTableEven': backgroundTableEven,
            'backgroundTableOdd': backgroundTableOdd,
            'colorOdd': colorOdd,
            'colorEven': colorEven
        };

        getShowHideColumns(columnsNames, popupRules, tableId, fT, tableElem, pagTableId, perPage, blockT, colorTable);
        parseGroupSelects(tableId, popupRules);

        setupPagination(tableId, newData.length, pagTableId, perPage, 0, newData);
        showRowCount(perPage, 1, newData.length, pagTableId);
    }

}

function saveInitialChartData(chartData) {
    initialChartData[chartData.id] = {
        labels: chartData.labels.slice(),
        datasets: chartData.datasets.map(dataset => ({...dataset})),
    };
};

function saveInitialTableData(tableData) {
    tableData.forEach(data => {
        initialTableData[data.id] = {
            table: data.fullTable,
        };
    });

}

function resetTableToInitialState(tableId) {
    if (initialTableData[tableId]) {
        let initialData = initialTableData[tableId];
        let tableToUpdate = dataByJson.dataTables.filter(table => table.id === tableId);

        if (tableToUpdate) {
            tableToUpdate.table = initialData.table;
        }

        let elem = document.querySelector(`#${tableId}`).parentElement;
        if (elem) {
            let popup = elem.querySelector('.custom-variables-popup-group');
            let btn = elem.querySelector('.custom-variables-btn');
            if (popup) popup.remove();
            if (btn) btn.remove();
        }
    }
};

function resetChartToInitialState(chartId) {
    if (initialChartData[chartId]) {
        let initialData = initialChartData[chartId];
        let chartToUpdate = myChartsItems[chartId];

        if (chartToUpdate) {
            chartToUpdate.data.labels = initialData.labels.slice();
            chartToUpdate.data.datasets = initialData.datasets.map(dataset => ({...dataset}));
            chartToUpdate.update();
            stateChart[chartId] = {
                group_by: {
                    "operator": ""
                },
                filters: {
                    "datasets": chartToUpdate.data.datasets,
                    "axis-x": chartToUpdate.data.labels
                }
            }
        }
        updatePopupGroupSelectors(chartId, chartToUpdate);

        let elem = document.querySelector(`#${chartId}`).closest('.isResizable');
        if (elem) {
            let popup = elem.querySelector('.custom-variables-popup-group');
            let btn = elem.querySelector('.custom-variables-btn');
            if (popup) popup.remove();
            if (btn) btn.remove();
        }
    }
};


// For chart
function updatePopupGroupSelectors(elementId, responseData) {
    let blockCanvas = document.getElementById(`select-${elementId}`).closest(".isResizable");
    let popupRules = blockCanvas.querySelector('.popup-group');

    if (popupRules) {
        while (popupRules.firstChild) {
            popupRules.removeChild(popupRules.firstChild);
        }

        let datasetsLabel = responseData.data.datasets.map(item => item.label);
        popupRules.appendChild(createMultiSelect(datasetsLabel, elementId, 'Datasets'));

        popupRules.appendChild(createMultiSelect(responseData.data.labels, elementId, 'Labels'));

        let rules = [t('none'), t('Group'), t('Min'), t('Max'), t('Sum'), t('Average'), t('Count')];
        popupRules.appendChild(createSingleSelect(rules, elementId, t('Group By')));

        let btnFilter = document.createElement('div');
        btnFilter.innerHTML = `<button class="get-filter-btn btn btn-outline-success">${t("Filter")}</button>`;
        popupRules.appendChild(btnFilter);

        btnFilter.addEventListener('click', async function (e) {
            createLoadingOverlay();

            await new Promise(resolve => setTimeout(resolve, 1000));

            let datasetsSelect = e.target.closest('.popup-group').querySelector('.msd_label[data-label="datasets"]');
            let newDatasets = datasetsSelect.getAttribute('data-value') ? datasetsSelect.getAttribute('data-value').split(',') : datasetsLabel;

            let labelsSelect = e.target.closest('.popup-group').querySelector('.msd_label[data-label="labels"]');
            let newLabels = labelsSelect.getAttribute('data-value') ? labelsSelect.getAttribute('data-value').split(',') : responseData.data.labels;

            let newRuleSelect = e.target.closest('.popup-group').querySelector('.msd_label[data-label="group by"]');
            let newRule = newRuleSelect.getAttribute('data-value') ? newRuleSelect.getAttribute('data-value').trim() : "none";
            let filteredChart = filterChart({...responseData.data}, newDatasets, newLabels, newRule);

            let currentChart = myChartsItems[elementId];
            currentChart.data.labels = filteredChart.labels;
            currentChart.data.datasets = filteredChart.datasets;

            stateChart[elementId].group_by.operator = newRule;
            stateChart[elementId].filters.datasets = newDatasets;
            stateChart[elementId].filters['axis-x'] = filteredChart.labels.map(item => item.trim());

            currentChart.update();
            let popupGr = document.querySelectorAll('.popup-group');
            popupGr.forEach(p => {
                p.classList.remove('movePopup');
            });
            removeLoadingOverlay();
        });
    }
}

function updateDataChart(data) {
    if (data && data.dataCharts && data.dataCharts.length) {
        data.dataCharts.forEach((chartData) => {
            const canvasId = chartData.id;
            const canvas = document.getElementById(canvasId);
            saveInitialChartData(chartData);
            if (canvas) {
                const ctx = canvas.getContext("2d");
                if (chartData.labels) {
                    const config = {
                        type: chartData.type,
                        data: {
                            labels: chartData.labels.map(label => t(label)),
                            datasets: chartData.datasets,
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
                        },
                    };

                    let myChart = new Chart(ctx, config);
                    myChartsItems[canvasId] = myChart;
                } else {
                    console.error(`chartData.labels is undefined for canvas with id ${canvasId}.`);
                }

                if (typeof chartData.variables !== "undefined" && chartData.variables && typeof chartData.variables.id !== "undefined" && chartData.variables.id) {
                    const selectId = chartData.variables.id;
                    const selectElement = document.getElementById(selectId);
                    let select = selectElement.querySelector('select');
                    if (select) {
                        select.innerHTML = '';

                        const defaultOption = document.createElement('option');
                        // defaultOption.textContent = 'none';
                        // defaultOption.value = 'none';
                        // select.appendChild(defaultOption);

                        let variablesOptions = chartData.variables.options.filter(item => item !== "");

                        if (variablesOptions.length === 0) {
                            selectElement.style.display = 'none';
                        } else {
                            selectElement.style.display = '';
                        }
                        const firstOption = variablesOptions[0];
                        if (firstOption) {
                            initOptionsId.push({
                                id: chartData.variables.id.replace('select-', ''),
                                option_id: firstOption.dataset_id
                            });
                        }

                        variablesOptions.forEach(option => {
                            const optionElement = document.createElement('option');
                            if (typeof option === 'object' && option !== null) {
                                optionElement.textContent = t(option.name);
                                optionElement.value = option.dataset_id;
                            } else {
                                optionElement.textContent = t(option);
                                optionElement.value = option;
                            }
                            select.appendChild(optionElement);
                        });

                        const labelElement = select.previousElementSibling;
                        if (labelElement) {
                            labelElement.textContent = t(chartData.variables.name);
                        }
                        if (variablesOptions.length === 1) {
                            selectElement.style.display = 'none';
                        }
                    }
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
                            labelCell.textContent = t(dataset.label);

                            cells.forEach((cell, cellIndex) => {
                                if (cellIndex < dataset.data.length) {
                                    if (cellIndex > 0) {
                                        cell.textContent = t(dataset.data[cellIndex - 1]);
                                    }
                                }
                            });
                        }
                    });
                }
            }
        });
    } else {
        let blocksCharts = document.querySelectorAll('.isResizable');
        if (blocksCharts) {
            blocksCharts.forEach(item => item.innerHTML = "");
        }
    }
    let chartContainer = document.querySelectorAll(".chart-container canvas");
    if (chartContainer.length > 0) {
        chartContainer.forEach(function (canvas, event) {
            for (let i = 0; i < data.dataCharts.length; i++) {
                if (data.dataCharts[i].id == canvas.getAttribute("id")) {

                    initializeChartState(data.dataCharts[i].id, data.dataCharts[i]);

                    let btnChart = document.createElement("button");
                    btnChart.classList.add("btn-export");
                    btnChart.innerHTML = iconExcel;

                    let nameChart = canvas.getAttribute("id");
                    let chart = data.dataCharts.find((item) => item.id == nameChart);

                    btnChart.addEventListener("click", () => {
                        getTableExcelFromChart(nameChart, chart);
                    });

                    createRulesBtn(canvas.closest(".isResizable"))

                    canvas.closest(".isResizable").prepend(btnChart);

                    let blockCanvas = canvas.closest(".isResizable");
                    let popupRules = blockCanvas.querySelector('.popup-group');

                    let datasetsLabel = []
                    data.dataCharts[i].datasets.map(item => {
                        datasetsLabel.push(item.label)
                    })

                    let rules = [t('none'), t('Group'), t('Min'), t('Max'), t('Sum'), t('Average'), t('Count')];

                    popupRules.appendChild(createMultiSelect(datasetsLabel, nameChart, 'Datasets'));
                    popupRules.appendChild(createMultiSelect(data.dataCharts[i].labels.map(label => t(label)), nameChart,'Labels'));
                    popupRules.appendChild(createSingleSelect(rules, nameChart,'Group By'));

                    let btnFilter = document.createElement('div');
                    btnFilter.innerHTML = '<button class="get-filter-btn btn btn-outline-success">Filter</button>';
                    popupRules.appendChild(btnFilter);

                    let canvasId = canvas.getAttribute("id");

                    if (myChartsItems[canvasId]) {
                        myChartsItems[canvasId].destroy();
                    }

                    let configChart = data.dataCharts[i].datasets;
                    let labelsChart = data.dataCharts[i].labels.map(label => t(label));
                    let typeChart = data.dataCharts[i].type;
                    let extraX = data.dataCharts[i].extraX;
                    let extraY = data.dataCharts[i].extraY;
                    let titleChart = data.dataCharts[i].titleChart;
                    let isDatasetsLabels = data.dataCharts[i].showDatasetLabels;
                    data.dataCharts[i].datasets.forEach((item) => {
                        item.type = typeChart;
                    });

                    let displayTitle = titleChart.display;
                    let textTitle = titleChart.text;

                    let myChart = new Chart(canvas, {
                        type: typeChart,
                        data: {
                            labels: labelsChart,
                            datasets: configChart,
                        },
                        options: {
                            plugins: {
                                legend: {
                                    display: isDatasetsLabels,
                                },
                                title: {
                                    display: displayTitle,
                                    text: textTitle,
                                },
                            },
                            responsive: true,
                            maintainAspectRatio: true,
                            aspectRatio: 2,
                        },
                    });

                    myChartsItems[canvasId] = myChart;
                    let currentChart = myChartsItems[canvasId];

                    canvas.addEventListener("click", function (event) {
                        getExtraData(event, extraX, extraY, currentChart, this);
                    });

                    btnFilter.addEventListener('click', async function (e) {
                        createLoadingOverlay();

                        await new Promise(resolve => setTimeout(resolve, 1000));

                        let datasetsSelect = e.target.closest('.popup-group').querySelector('.msd_label[data-label="datasets"]');
                        let newDatasets = datasetsSelect.getAttribute('data-value') ? datasetsSelect.getAttribute('data-value').split(',') : datasetsLabel;

                        let labelsSelect = e.target.closest('.popup-group').querySelector('.msd_label[data-label="labels"]');
                        let newLabels = labelsSelect.getAttribute('data-value') ? labelsSelect.getAttribute('data-value').split(',') : data.dataCharts[i].labels.map(label => t(label));
                        let newRuleSelect = e.target.closest('.popup-group').querySelector('.msd_label[data-label="group by"]');
                        let newRule = newRuleSelect.getAttribute('data-value') ? newRuleSelect.getAttribute('data-value').trim() : "none";

                        let filteredChart = filterChart(data.dataCharts[i], newDatasets, newLabels, newRule);

                        currentChart.data.labels = filteredChart.labels;
                        currentChart.data.datasets = filteredChart.datasets;

                        stateChart[canvasId].group_by.operator = newRule;
                        stateChart[canvasId].filters.datasets = newDatasets;
                        stateChart[canvasId].filters['axis-x'] = filteredChart.labels.map(item => item.trim());

                        currentChart.update();
                        let popupGr = document.querySelectorAll('.popup-group');
                        popupGr.forEach(p => {
                            p.classList.remove('movePopup');
                        })
                        removeLoadingOverlay();
                    });
                }
            }
        });
    }
}

function updateDataTable(data) {
    if (data && data.dataTables && data.dataTables.length) {
        let tables = document.querySelectorAll(".build-table");
        if (tables) {
            tables.forEach(item => {
                let id = item.getAttribute("id");
                let tmp = false;
                data.dataTables.forEach(item2 => {
                    if (id == item2.id) {
                        tmp = true;
                    }
                });
                if (!tmp) {
                    item.innerHTML = "";
                    let otherElements = item.parentElement;
                    otherElements.nextElementSibling.innerHTML = "";
                }
            });
        }

        document.querySelectorAll(".build-table").forEach((tableElem, index) => {
                if (typeof data.dataTables[index] !== "undefined") {
                    fullTableJson.push({
                        'id': data.dataTables[index].id,
                        'perPage': data.dataTables[index].perPage,
                        'fullTable': data.dataTables[index].table.slice(),
                    });

                    // Select
                    if (typeof data.dataTables[index].variables !== "undefined" && data.dataTables[index].variables && typeof data.dataTables[index].variables.id !== "undefined" && data.dataTables[index].variables.id) {

                        const tableVarName = data.dataTables[index].variables.name;
                        const tableOptions = data.dataTables[index].variables.options.filter(item => item !== "");
                        const selectId = data.dataTables[index].variables.id;


                        let select = document.getElementById(selectId);

                        if (select) {
                            let label = select.querySelector('label');
                            if (label) {
                                label.textContent = t(tableVarName);
                            }

                            let selectOptions = select.querySelector('select');
                            selectOptions.innerHTML = '';

                            const defaultOption = document.createElement('option');

                            if (tableOptions.length === 0) {
                                select.style.display = 'none';
                            } else {
                                select.style.display = '';
                            }

                            if (Array.isArray(tableOptions) && tableOptions.length > 0) {
                                let firstOptions = tableOptions[0];
                                if (firstOptions) {
                                    initOptionsId.push({
                                        id: selectId.replace('select-', ''),
                                        option_id: firstOptions.dataset_id
                                    });
                                }

                                tableOptions.forEach(option => {
                                    let optionElement = document.createElement('option');
                                    if (typeof option === 'object' && option !== null) {
                                        optionElement.textContent = t(option.name);
                                        optionElement.value = option.dataset_id;
                                    } else {
                                        optionElement.textContent = t(option);
                                        optionElement.value = option;
                                    }
                                    selectOptions.appendChild(optionElement);
                                });

                                if (tableOptions.length === 1) {
                                    select.style.display = 'none';
                                }
                            }
                        }
                    }

                    let columnsNames = Object.keys(data.dataTables[index].table[0]);
                    let tableRows = data.dataTables[index].table.length > data.dataTables[index].perPage ? data.dataTables[index].table.slice(0, data.dataTables[index].perPage) : data.dataTables[index].table.slice();
                    let tableId = data.dataTables[index].id;
                    let perPage = data.dataTables[index].perPage;
                    let colorOdd = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.colorOdd : null;
                    let colorEven = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.colorEven : null;
                    let backgroundTableEven = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.backgroundColorEven : null;
                    let backgroundTableOdd = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.backgroundColorOdd : null;
                    let tableElement = document.getElementById(tableId);
                    let pagBlock = tableElement.closest(".build-table-wrapper").nextElementSibling;
                    let pagTableId = pagBlock.getAttribute("id");

                    tableElement.closest(".build-table-wrapper").setAttribute("data-perpage", perPage);

                    let tablePaginationBlock = document.getElementById(`${pagTableId}`);
                    let paginationList = tablePaginationBlock.querySelector(".ydc-pagination");

                    while (tableElem.firstChild) {
                        tableElem.removeChild(tableElem.firstChild);
                    }

                    let btnTable = document.createElement("button");
                    btnTable.classList.add("btn-export");
                    btnTable.innerHTML = iconExcel;
                    btnTable.classList.add("btn-export-table");

                    tableElem.parentElement.prepend(btnTable);

                    createRulesBtn(tableElem.parentElement);

                    btnTable.addEventListener("click", () => {
                        getTableExcelFromTable(tableElem, searchState[tableId].filteredRows);
                    });

                    let tbody = document.createElement("tbody");
                    let columnKeys = Object.keys(tableRows[0]);

                    let blockT = [];

                    renderTableHead(tableElem, columnKeys, backgroundTableEven, colorEven, backgroundTableOdd, colorOdd, tableId, pagTableId, paginationList, perPage);

                    tableRows.forEach((rowData) => {
                        let dataRow = document.createElement("tr");
                        columnKeys.forEach((columnName) => {
                            let th = document.createElement("th");
                            th.textContent = rowData[columnName];
                            dataRow.appendChild(th);
                        });
                        tbody.appendChild(dataRow);
                        blockT.push(dataRow);
                    });

                    tableElem.appendChild(tbody);

                    if (!searchState[data.dataTables[index].id]) {
                        let columnsNames = Object.keys(data.dataTables[index].table[0]);
                        initializeSearchState(data.dataTables[index].id, columnsNames.length);
                        searchState[data.dataTables[index].id].columnsNames = columnsNames;
                        searchState[data.dataTables[index].id].filteredRows = fullTableJson[index].fullTable;
                    }

                    let tableWrapper = tableElement.closest(".block-drag");
                    let popupRules = tableWrapper.querySelector('.popup-group');

                    let colorTable = {
                        'backgroundTableEven': backgroundTableEven,
                        'backgroundTableOdd': backgroundTableOdd,
                        'colorOdd': colorOdd,
                        'colorEven': colorEven
                    };

                    popupRules.appendChild(createMultiSelect(columnsNames, tableId,'Columns Names'));

                    let btnFilter = document.createElement('div');
                    btnFilter.classList.add('table-filter-btn');
                    btnFilter.innerHTML = `<button class="reset-filter-btn btn btn-outline-warning">${t('Reset Filter')}</button>` +
                        `<button class="get-filter-btn btn btn-outline-success">${t('Filter')}</button>`;
                    popupRules.appendChild(btnFilter);

                    btnFilter.querySelector('.get-filter-btn').addEventListener('click', async function (e) {
                        createLoadingOverlay()

                        await new Promise(resolve => setTimeout(resolve, 1000));

                        getGroupTable(data.dataTables[index].id, colorTable, pagTableId, perPage, e);
                        let popupGr = document.querySelectorAll('.popup-group');
                        popupGr.forEach(p => {
                            p.classList.remove('movePopup');
                        });

                        removeLoadingOverlay();
                    });

                    btnFilter.querySelector('.reset-filter-btn').addEventListener('click', async function () {
                        searchState[tableId].filteredRows = Array.from(fullTableJson[index].fullTable);
                        let arr = Array.from(fullTableJson[index].fullTable);
                        searchState[tableId].newColumns = columnsNames;
                        let select = popupRules.querySelector('[data-label="columns names"]');
                        select.setAttribute('data-value', columnsNames);
                        let selectBlock = select.closest('.msd');
                        selectBlock.querySelectorAll('.msd_options_option').forEach(function (checkbox) {
                            if (!checkbox.classList.contains('msd_options_option-check')) {
                                checkbox.querySelector('.js-msdCheck').click();
                            }
                        });

                        let allSingSelect = popupRules.querySelectorAll('.block-group-rule .msd');
                        allSingSelect.forEach(item => {
                            for (let label of item.querySelectorAll('.msd_label')) {
                                label.setAttribute('data-value', 'Select rule');
                                label.innerText = "Select rule";
                            }
                            item.querySelectorAll('.msd_options_option').forEach(checkbox => {
                                if (checkbox.classList.contains('msd_options_option-check')) {
                                    checkbox.querySelector('.js-msdCheck').click();
                                }
                            });
                        });

                        searchState[tableId].queries = searchState[tableId].queries.map(q => Array.isArray(q) ? q = [] : q = "");
                        searchState[tableId].visibleRows = arr;
                        searchState[tableId].sort.column = "";
                        searchState[tableId].sort.direction = "";

                        await updateTableDisplay(searchState[tableId].filteredRows, 1, perPage, pagTableId, 0);
                        await setupPagination(tableId, searchState[tableId].filteredRows.length, pagTableId, perPage, 0, searchState[tableId].filteredRows);
                        await showRowCount(perPage, 1, searchState[tableId].filteredRows.length, pagTableId);
                        await renderTableHead(tableElem, columnKeys, backgroundTableEven, colorEven, backgroundTableOdd, colorOdd, tableId, pagTableId, paginationList, perPage);
                    });

                    getShowHideColumns(columnsNames, popupRules, tableId, fullTableJson[index].fullTable, tableElem, pagTableId, perPage, blockT, colorTable);
                    parseGroupSelects(tableId, popupRules);
                    setupPagination(tableId, fullTableJson[index].fullTable.length, pagTableId, perPage, 0, blockT);
                    showRowCount(perPage, 1, fullTableJson[index].fullTable.length, pagTableId);
                }
            }
        )
        ;
        saveInitialTableData(fullTableJson);
    } else {
        let tablesBlock = document.querySelectorAll('.build-table-wrapper');
        if (tablesBlock) {
            tablesBlock.forEach(table => {
                table.nextElementSibling.remove();
                table.innerHTML = "";
            });
        }
    }

    document.addEventListener("click", async function (e) {
        if (e.target.closest(".build-table thead th") && !e.target.closest("input") && !e.target.closest('.filter-table-wrapper')) {
            let th = e.target.closest(".build-table thead th");
            let table = th.closest(".build-table");
            let tableId = table.getAttribute('id');
            let maxRows = table.closest(".build-table-wrapper").getAttribute("data-perpage");
            let columnIndex = th.getAttribute('data-column-index');

            let childNodes = th.childNodes;
            let textNode = Array.from(childNodes).find(node => node.nodeType === Node.TEXT_NODE);
            let columnName = textNode ? t(textNode.textContent.trim()) : '';

            let tbody = table.querySelector("tbody");
            let pagBlock = table.closest(".build-table-wrapper").nextElementSibling;
            let pagTableId = pagBlock.getAttribute("id");

            let currentDirection = th.getAttribute("data-sort-direction") || "asc";

            let newDirection = currentDirection === "asc" ? "desc" : "asc";
            let filterBlock = th.querySelector('.container-filter-block');
            let extra = th.querySelector('.extra-block-between');
            extra.classList.remove('extra-visible-block');
            table.closest(".build-table-wrapper").classList.remove('show-popup');
            filterBlock.classList.remove('visible-block');
            let showBlock = th.querySelector('.show-btn-filter');
            showBlock.innerHTML = hideFilter;
            let direction = currentDirection === "asc" ? "ascending" : "descending"

            let filteredRows = [];
            searchState[tableId].sort = {
                "column": columnName,
                "direction": direction
            }

            searchState[tableId].visibleRows = searchState[tableId].filteredRows;

            filteredRows = searchState[tableId].filteredRows;

            createLoadingOverlay();

            setTimeout(async function () {
                await filteredRows.sort(function (a, b) {
                    let aTds = Object.values(a);
                    let bTds = Object.values(b);

                    let aValue = aTds[columnIndex] !== undefined && aTds[columnIndex] !== null
                        ? typeof aTds[columnIndex] !== 'number'
                            ? aTds[columnIndex].trim()
                            : aTds[columnIndex]
                        : "";

                    let bValue = bTds[columnIndex] !== undefined && bTds[columnIndex] !== null
                        ? typeof bTds[columnIndex] !== 'number'
                            ? bTds[columnIndex].trim()
                            : bTds[columnIndex]
                        : "";

                    let aIsNumber = !isNaN(aValue);
                    let bIsNumber = !isNaN(bValue);

                    let compareResult;

                    if (aIsNumber && bIsNumber) {
                        compareResult = Math.sign(parseFloat(aValue) - parseFloat(bValue));
                    } else if (aIsNumber && !bIsNumber) {
                        compareResult = -1;
                    } else if (!aIsNumber && bIsNumber) {
                        compareResult = 1;
                    } else {
                        compareResult = aValue.localeCompare(bValue);
                    }


                    return currentDirection === "asc" ? compareResult : -compareResult;
                });

                removeLoadingOverlay();

                tbody.innerHTML = "";

                filteredRows.forEach((rowData) => {
                    let dataRow = document.createElement("tr");
                    Object.values(rowData).forEach((cellValue) => {
                        let td = document.createElement("th");
                        td.textContent = cellValue;
                        dataRow.appendChild(td);
                    });
                    tbody.appendChild(dataRow);
                });

                searchState[tableId].filteredRows = filteredRows;

                let pathDataDesc =
                    "M182.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-128 128c-9.2 9.2-11.9 22.9-6.9 34.9s16.6 19.8 29.6 19.8H288c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-128-128z";
                let pathDataAsc =
                    "M182.6 470.6c-12.5 12.5-32.8 12.5-45.3 0l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128z";
                let pathDataNeutral =
                    "M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z";

                document.querySelectorAll("table .fa-sort path").forEach((path) => {
                    path.setAttribute("d", pathDataNeutral);
                });

                th.querySelector(".fa-sort path").setAttribute(
                    "d",
                    newDirection === "asc" ? pathDataAsc : pathDataDesc,
                );
                th.setAttribute("data-sort-direction", newDirection);

                setupPagination(tableId, filteredRows.length, pagTableId, maxRows, 0, filteredRows);
                showRowCount(maxRows, 1, filteredRows.length, pagTableId);
            }, 1000);
        }
    });
}

function handleSearchTypeChange(tableElem, tableId, pagTableId, columnIndex, perPage, e) {
    let searchType = e.target.value;

    tableElem = e.target.closest('table');
    let tbody = tableElem.querySelector('tbody');
    tableId = tableElem.getAttribute('id');
    let currentTableElem = tableElem;
    let currentTableId = tableId;
    const tableElement = document.getElementById(tableId);
    let pagBlock = tableElement.closest(".build-table-wrapper").nextElementSibling;
    pagTableId = pagBlock.getAttribute("id");
    tableElement.closest(".build-table-wrapper").setAttribute("data-perpage", perPage);
    perPage = tableElement.closest('.build-table-wrapper').getAttribute('data-perpage');
    const tablePaginationBlock = document.getElementById(`${pagTableId}`);
    let paginationList = tablePaginationBlock.querySelector(".ydc-pagination");

    let block = e.target.closest('.filter-table-wrapper');
    let extraBetween = block.querySelector('.extra-block-between');
    let th = block.closest('th');
    columnIndex = th.getAttribute('data-column-index');

    searchState[tableId].types[columnIndex] = searchType;

    if (searchState[tableId] && searchState[tableId].hasOwnProperty('filteredRows')
        && searchState[tableId].filteredRows.length > 0) {
        filteredData = searchState[tableId].filteredRows;
    } else {
        filteredData = Array.from(tbody.querySelectorAll("tr"));
    }

    if (searchType === 'between') {
        extraBetween.classList.add('extra-visible-block');
        block.classList.add('show-popup');
        const searchApplyFunction = applySearch(filteredData, currentTableElem, columnIndex, "", paginationList, perPage, currentTableId, pagTableId, searchType);
        const fromInput = document.querySelector(`#searchFrom-${currentTableId}-${columnIndex}`);
        const toInput = document.querySelector(`#searchTo-${currentTableId}-${columnIndex}`);
        fromInput.addEventListener('input', searchApplyFunction);
        toInput.addEventListener('input', searchApplyFunction);

        let textTh = tableElement.querySelector(`tbody tr:first-child th:nth-child(${+columnIndex + 1})`).textContent;
        let dataType = isDateTimeOrDate(textTh);

        if (dataType) {
            fromInput.setAttribute('type', 'date');
            toInput.setAttribute('type', 'date');
        } else {
            fromInput.setAttribute('type', 'text');
            toInput.setAttribute('type', 'text');
        }

    } else {
        extraBetween.classList.remove('extra-visible-block');
        block.classList.remove('show-popup');
    }

    if (searchType !== 'between') {
        let inputs = extraBetween.querySelectorAll('input');
        inputs.forEach(input => {
            input.value = "";
            var event = new Event('input', {
                bubbles: true,
                cancelable: true,
            });
            input.dispatchEvent(event);
        });
        searchState[tableId].between[columnIndex] = {'from': "", 'to': ""};
    }
    setTimeout(() => {
        filterTableByColumn(tableId, columnIndex, query, paginationList, perPage, pagTableId,
            searchState[tableId].types[columnIndex]);
    }, 500)
}

function getExtraData(event, extraDataXLabel, extraDataYLabel, currentChart, canvas) {
    if (currentChart) {
        var elements = currentChart.getElementsAtEventForMode(event, "point", {intersect: true});

        if (elements.length) {
            var canvasPosition = canvas.getBoundingClientRect();
            var x = event.clientX - canvasPosition.left;
            var y = event.clientY - canvasPosition.top;

            var index = elements[0].index;
            var datasetIndex = elements[0].datasetIndex;
            var label = currentChart.data.labels[index];
            var value = currentChart.data.datasets[datasetIndex].data[index];
            var datasetName = currentChart.data.datasets[datasetIndex].label;

            var popupChart = document.getElementById("popupChart");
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

            var popup = document.createElement("div");
            popup.id = "popupChart";
            popup.style.position = "absolute";
            popup.style.top = y + 10 + "px";
            popup.style.left = x + 10 + "px";
            let divLabel = document.createElement("div");
            let strongLabel = document.createElement("strong");
            strongLabel.innerHTML = "Label: ";
            divLabel.append(strongLabel);
            divLabel.append(label);
            popup.appendChild(divLabel);

            let divValue = document.createElement("div");
            let strongValue = document.createElement("strong");
            strongValue.innerHTML = "Value: ";
            divValue.append(strongValue);
            divValue.append(value);
            popup.appendChild(divValue);
            canvas.closest(".chart-container").appendChild(popup);

            if (extraDataYLabel.length > 0) {
                for (var i = 0; i < extraDataYLabel.length; i++) {
                    if (
                        datasetName == extraDataYLabel[i].datasetName &&
                        +extraDataYLabel[i].y == value &&
                        label == extraDataYLabel[i].x &&
                        extraDataYLabel[i].title.length > 0
                    ) {
                        let divTitle = document.createElement("div");
                        let strong = document.createElement("strong");
                        strong.innerHTML = "Title: ";
                        divTitle.append(strong);
                        divTitle.append(extraDataYLabel[i].title);
                        popup.appendChild(divTitle);
                    }
                    if (
                        datasetName == extraDataYLabel[i].datasetName &&
                        +extraDataYLabel[i].y == value &&
                        label == extraDataYLabel[i].x &&
                        extraDataYLabel[i].text.length > 0
                    ) {
                        let divText = document.createElement("div");
                        let strongText = document.createElement("strong");
                        strongText.innerHTML = "Text: ";
                        divText.append(strongText);
                        divText.append(extraDataYLabel[i].text);
                        popup.appendChild(divText);
                    }
                    if (
                        datasetName == extraDataYLabel[i].datasetName &&
                        +extraDataYLabel[i].y == value &&
                        label == extraDataYLabel[i].x &&
                        extraDataYLabel[i].link.length > 0
                    ) {
                        let divLink = document.createElement("div");
                        let strong = document.createElement("strong");
                        strong.innerHTML = "Link: ";
                        let link = document.createElement("a");
                        link.setAttribute("href", extraDataYLabel[i].link);
                        link.innerHTML = "link";
                        divLink.appendChild(strong);
                        divLink.appendChild(link);
                        popup.appendChild(divLink);
                    }
                }
            }
        } else {
            var myData = currentChart.data.datasets;
            if (myData.length > 0) {
                let p = document.querySelectorAll("#popupChart");
                p.forEach((item) => {
                    item.remove();
                });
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

                                var popupChart = document.getElementById("popupChart");

                                if (popupChart) {
                                    popupChart.parentNode.removeChild(popupChart);
                                }

                                var popupChartElement = document.createElement("div");
                                popupChartElement.id = "popupChart";
                                popupChartElement.style.display = "block";
                                popupChartElement.style.position = "absolute";
                                popupChartElement.style.top = "0px";
                                popupChartElement.style.left = x + "px";

                                var labelElement = document.createElement("strong");
                                labelElement.textContent = t("Label") + ": ";
                                popupChartElement.appendChild(labelElement);

                                var labelTextElement = document.createTextNode(labelText);
                                popupChartElement.appendChild(labelTextElement);
                                canvas.closest(".chart-container").appendChild(popupChartElement);

                                if (extraDataXLabel.length > 0) {
                                    for (var j = 0; j < extraDataXLabel.length; j++) {
                                        if (labelText == extraDataXLabel[j].label) {
                                            if (extraDataXLabel[j].title.length > 0) {
                                                let divTitle = document.createElement("div");
                                                let strong = document.createElement("strong");
                                                strong.innerHTML = t("Title") + ": ";
                                                divTitle.append(strong);
                                                divTitle.append(extraDataXLabel[j].title);
                                                popupChartElement.appendChild(divTitle);
                                            }
                                            if (extraDataXLabel[j].text.length > 0) {
                                                let divText = document.createElement("div");
                                                let strongText = document.createElement("strong");
                                                strongText.innerHTML = t("Text") + ": ";
                                                divText.append(strongText);
                                                divText.append(extraDataXLabel[j].text);
                                                popupChartElement.appendChild(divText);
                                            }
                                            if (extraDataXLabel[j].link.length > 0) {
                                                let divLink = document.createElement("div");
                                                let strong = document.createElement("strong");
                                                strong.innerHTML = "Link: ";
                                                let link = document.createElement("a");
                                                link.setAttribute("href", extraDataXLabel[j].link);
                                                link.innerHTML = "link";
                                                divLink.appendChild(strong);
                                                divLink.appendChild(link);
                                                popupChartElement.appendChild(divLink);
                                            }
                                        }
                                    }
                                }

                                var popupHeight = popupChartElement.offsetHeight;
                                var w = popupChartElement.offsetWidth;

                                if (x + popupWidth > canvasPosition.left + canvas.width) {
                                    x = canvasPosition.left + canvas.width - popupWidth;
                                }

                                var yAxis = event.clientY - canvasPosition.top - popupHeight;
                                if (event.clientX < tickXPosition) {
                                    x = event.clientX - w - 15;
                                }
                                popupChartElement.style.top = yAxis - 30 + "px";
                                popupChartElement.style.left = x + "px";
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
                <div class="card-title">${cardData.header ? cardData.header.trim() : ""}</div>
                <div class="card-text">${cardData.text ? cardData.text.trim() : ""}</div>
            </div>
            <a class="card-btn" href="${cardData.link ? cardData.link.trim() : ""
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


let flag = false;

function filterTableByColumn(tableId, columnIndex, query, paginationList, maxRows, pagTableId, searchType) {
    let tableData = fullTableJson.filter(item => item.id === tableId);

    let columnCount = searchState[tableId].columnsNames.length;

    let queries = Array.isArray(query) ? (query.length > 0 ? query : [""]) : query.split(',').map(q => q.toString().toLowerCase().trim());

    searchState[tableId].queries[columnIndex] = queries.join().length > 0 ? queries : searchState[tableId].queries[columnIndex];

    searchType = searchState[tableId].types[columnIndex];

    let filteredData = [];

    if (searchState[tableId] && searchState[tableId].hasOwnProperty('filteredRows')) {
        filteredData = Array.from(searchState[tableId].filteredRows);
    } else {
        filteredData = Array.from(tableData[0].fullTable);
    }

    if (searchType === 'between') {
        searchState[tableId].between[columnIndex] = {'from': '', 'to': ''};
        const fromInput = document.querySelector(`#searchFrom-${tableId}-${columnIndex}`);
        const toInput = document.querySelector(`#searchTo-${tableId}-${columnIndex}`);
        searchState[tableId].between[columnIndex]['from'] = fromInput.value || '';
        searchState[tableId].between[columnIndex]['to'] = toInput.value || '';
    }

    const filterMethods = {
        'exact': (text, queries) => {
            const normalizedText = String(text).toLowerCase();
            const normalizedQueries = String(queries).toLowerCase();

            return normalizedText === normalizedQueries;
        },

        'contains': (text, queries) => {
            return queries.some(query => text.toLowerCase().includes(query));
        },
        'start_with': (text, queries) => {
            return queries.some(query => {
                const word = text.split(' ')[0].toLowerCase();
                return word.startsWith(query);
            });
        },
        'between': (text, from, to) => {
            return queries.some(query => {
                if (from.length > 0 && to.length > 0) {
                    const dataType = isDateTimeOrDate(text) ? isDateTimeOrDate(text) : (isNumeric(text) ? 'number' : 'string');
                    searchState[tableId].type_column[columnIndex] = dataType;
                    switch (dataType) {
                        case 'datetime':
                        case 'date':
                            text = new Date(text.trim()).getTime();
                            from = new Date(from.trim()).getTime();
                            to = new Date(to.trim()).getTime();
                            return text >= from && text <= to;
                        case 'number':
                            const numericText = parseFloat(text);
                            const numericFrom = parseFloat(from.trim());
                            const numericTo = parseFloat(to.trim());
                            return !isNaN(numericText) && numericText >= numericFrom && numericText <= numericTo;
                        case 'string':
                            return text.toLowerCase() >= from.toLowerCase() && text.toLowerCase() <= to.toLowerCase();
                        default:
                            return false;
                    }
                }
                return false;
            });
        }
    };

    let newTable = [];
    if (searchState[tableId].newColumns) {
        newTable = tableData[0].fullTable.map(row => {
            let newRow = {};
            searchState[tableId].newColumns.forEach(column => {
                if (column in row) {
                    newRow[column] = row[column];
                }
            });
            return newRow;
        });
    } else {
        newTable = tableData[0].fullTable;
    }

    let sortedRows = newTable.filter((r) => {
        let match = true;
        for (let i = 0; i < columnCount; i++) {
            const cellValue = Object.values(r)[i];
            if (cellValue !== undefined && cellValue !== null) {
                const cell = cellValue.toString().trim();
                const searchType = searchState[tableId].types[i];
                const queries = Array.isArray(searchState[tableId].queries[i])
                    ? (searchState[tableId].queries[i].length > 0 ? searchState[tableId].queries[i] : ['']) : searchState[tableId].queries[i].split(',');
                switch (searchType) {
                    case 'exact':
                        const exactQueries = Array.isArray(searchState[tableId].queries[i]) ? searchState[tableId].queries[i] : [searchState[tableId].queries[i]];
                        match = match && exactQueries.every(query => filterMethods['exact'](cell.toLowerCase(), query.trim()));
                        break;
                    case 'contains':
                    case 'start_with':
                        match = match && filterMethods[searchType](cell.toLowerCase(), queries);
                        break;
                    case 'between':
                        let from = searchState[tableId].between[i]['from'];
                        let to = searchState[tableId].between[i]['to'];
                        if (from.length > 0 && to.length > 0) {
                            match = match && filterMethods['between'](cell, from, to);
                        }
                        break;
                    default:
                        break;
                }

                if (!match) {
                    break;
                }
            }
        }
        return match;
    });
    searchState[tableId].filteredRows = sortedRows;
    updateTableDisplay(sortedRows, 1, maxRows, pagTableId, columnIndex);
    setupPagination(tableId, sortedRows.length, pagTableId, maxRows, 0, sortedRows);
    showRowCount(maxRows, 1, sortedRows.length, pagTableId);
}

function isDateTimeOrDate(text) {
    const dateFormats = [
        /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/,
        /^\d{1,2}\/\d{1,2}\/\d{4} \d{2}:\d{2}:\d{2}$/,
        /^\d{4}-\d{2}-\d{2}$/,
        /^\d{1,2}\/\d{1,2}\/\d{4}$/
    ];
    for (const format of dateFormats) {
        if (format.test(text)) {
            if (text.includes(':')) {
                return 'datetime';
            } else {
                return 'date';
            }
        }
    }
    return null;
}

function isNumeric(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
}

function parseCustomDate(text) {
    const formats = [
        {
            regex: /^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (d, m, y, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        {regex: /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, mapper: (d, m, y) => new Date(y, m - 1, d)},
        {
            regex: /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (y, m, d, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        {regex: /^(\d{4})-(\d{2})-(\d{2})$/, mapper: (y, m, d) => new Date(y, m - 1, d)},
        {
            regex: /^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (m, d, y, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        {regex: /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, mapper: (m, d, y) => new Date(y, m - 1, d)},
        {
            regex: /^(\d{4})\/(\d{2})\/(\d{2}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (y, m, d, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        {regex: /^(\d{4})\/(\d{2})\/(\d{2})$/, mapper: (y, m, d) => new Date(y, m - 1, d)},
        {
            regex: /^(\d{1,2})-(\d{1,2})-(\d{4}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (d, m, y, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        {regex: /^(\d{1,2})-(\d{1,2})-(\d{4})$/, mapper: (d, m, y) => new Date(y, m - 1, d)}
    ];

    for (const {regex, mapper} of formats) {
        const match = text.match(regex);
        if (match) {
            return mapper(...match.slice(1).map(Number));
        }
    }

    return null;
}

function updateTableDisplay(rows, currentPage, maxRows, pagTableId, columnIndex) {
    let pagination = document.getElementById(`${pagTableId}`);
    let flag = false;
    let visibleRows = [];
    // var activeTableId = pagination.previousElementSibling;
    let id = pagTableId.replace('p-', '');
    // let id = activeTableId.querySelector("table").getAttribute("id");
    let tableData = Array.from(fullTableJson).filter(item => item.id === id);

    let from = (currentPage - 1) * maxRows;
    let to = (currentPage * maxRows);

    let table = document.getElementById(tableData[0].id);

    let tbody = table.querySelector("tbody");
    tbody.innerHTML = '';
    tbody.classList.remove('max-height');
    let data = [];

    let indexCol = [];
    searchState[id].types.forEach((type, index) => {
        if (type === 'between') {
            indexCol.push(index);
        }
    });

    if (indexCol.length > 0) {
        indexCol.forEach(index => {
            let column = table.querySelector(`thead th[data-column-index="${index}"]`);
            let filterBlock = column.querySelector('.extra-block-between');
            if (filterBlock) {
                filterBlock.classList.add('extra-visible-block');
            }
        });
    }

    if (searchState[id] && searchState[id].filteredRows.length === 0) {
        // data = tableData[0].fullTable.slice(from, to);
        data = searchState[id].filteredRows
    } else {
        data = Array.from(searchState[id].filteredRows).slice(from, to);
    }

    let columnKeys = data.length > 0 ? Object.keys(data[0]) : '';

    data.forEach((rowData) => {
        let dataRow = document.createElement("tr");
        columnKeys.forEach((columnName) => {
            let th = document.createElement("th");
            th.textContent = rowData[columnName];
            dataRow.appendChild(th);
            visibleRows.push(dataRow);
        });
        tbody.appendChild(dataRow);
    });
}

function updatePagination(visibleRows, paginationList, totalRows, maxRows, currentPage, pagTableId, columnIndex) {
    paginationList.innerHTML = "";
    const maxVisiblePages = 3;
    const totalPages = Math.ceil(totalRows / maxRows);
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
        paginationList.insertAdjacentHTML(
            "beforeend",
            '<li data-page="1" class="activeg">1</li>' + '<li data-text="...">...</li>',
        );
    }

    for (let i = startPage; i <= endPage; i++) {
        paginationList.insertAdjacentHTML("beforeend", `<li data-page="${i}">${i}</li>`);
    }

    if (endPage < totalPages) {
        paginationList.insertAdjacentHTML(
            "beforeend",
            '<li data-text="...">...</li>' + `<li data-page="${totalPages}">${totalPages}</li>`,
        );
    }

    paginationList.querySelectorAll("li").forEach((pageItem) => {
        const pageNum = parseInt(pageItem.getAttribute("data-page"));
        pageItem.addEventListener("click", () => {
            if (!isNaN(pageNum)) {
                currentPage = pageNum;
                updateTableDisplay(visibleRows, currentPage, maxRows, pagTableId, columnIndex);
                updatePagination(visibleRows, paginationList, totalRows, maxRows, currentPage, pagTableId, columnIndex);
                showRowCount(maxRows, currentPage, totalRows, pagTableId);
                getActivePage(currentPage, pagTableId);
            }
        });
        getActivePage(currentPage, pagTableId);
    });
}

function showRowCount(maxRows, currentPage, totalRows, pagTableId) {
    const start_index = Math.min((currentPage - 1) * maxRows + 1, totalRows);
    const end_index = Math.min(currentPage * maxRows, totalRows);

    const tablePaginationBlock = document.getElementById(`${pagTableId}`);
    const rowsCountElement = tablePaginationBlock.querySelector(".ydc-rows-count");

    const string = `${t('Showing')} ${start_index} ${t('to')} ${end_index} ${t('of')} ${totalRows} ${t('entries')}`;

    if (rowsCountElement) {
        rowsCountElement.textContent = string;
    }
}

function setupPagination(tableId, totalRows, pagTableId, perPage, columnIndex, tableRows) {
    let maxRows;
    if (!perPage) {
        let maxRowsSelect = document.getElementById("per-page-table");
        maxRows = parseInt(maxRowsSelect.value);
    } else {
        maxRows = perPage;
    }

    const tablePaginationBlock = document.getElementById(`${pagTableId}`);
    const paginationList = tablePaginationBlock.querySelector(".ydc-pagination");

    let currentPage = 1;


    getActivePage(currentPage, pagTableId);
    updateTableDisplay(tableRows, currentPage, maxRows, pagTableId, columnIndex);
    updatePagination(tableRows, paginationList, totalRows, maxRows, currentPage, pagTableId, columnIndex);
}

function getActivePage(currentPage, pagTableId) {
    const tablePaginationBlock = document.getElementById(`${pagTableId}`);

    let li = tablePaginationBlock.querySelector(`li[data-page="${currentPage}"]`);
    if (li) {
        li.classList.add("active");
    }
}

function replaceOperator(operator) {
    switch (operator) {
        case 'Sum':
            operator = 'sum';
            break;
        case 'Min':
            operator = 'min';
            break;
        case 'Max':
            operator = 'max';
            break;
        case 'Average':
            operator = 'avg';
            break;
        case 'Count':
            operator = 'count';
            break;
        default:
            break;
    }
    return operator;
}

async function getTableExcelFromChart(nameChart, chart) {
    let newDomain = domain ? domain : 'https://builder.demec.io';
    let selectConId = `select-${nameChart}`;
    let selectElement = document.getElementById(selectConId);
    let selectedValue = "";

    if (selectElement) {
        let select = selectElement.querySelector('select')
        selectedValue = select.value;
    } else {
        console.error(`Element with ID '${selectConId}' not found.`);
    }
    createLoadingOverlay()


    let operator = replaceOperator(stateChart[nameChart].group_by.operator);
    let dataObj = {
        "dashboard_id": document.querySelector('body').getAttribute('data-id'),
        "options_id": selectedValue,
        "tenant": document.querySelector('body').getAttribute('data-tenant') !== ""
            ? document.querySelector('body').getAttribute('data-tenant') : null,
        "element_id": nameChart,
        "sort": {},
        "filters": stateChart[nameChart].filters,
        "group_by": {
            "operator": operator
        },
    };


    if (selectedValue === 'none') {
        delete dataObj.options_id;
    }

    let raw = JSON.stringify(dataObj);
    let url = domain + "/api/export-excel?data=" + encodeURIComponent(raw);
    fetch(url, {
        method: 'GET',
        mode: 'no-cors',
        headers: {"Content-Type": "application/json"}
    }).then(() => {
        removeLoadingOverlay();
    })
    window.location.href = url;
}

function createFilters(sourceObject) {
    let filters = [];

    sourceObject.queries.forEach((query, index) => {
        if (Array.isArray(query)) {
            query.forEach(q => {
                if (q.trim() !== "") {
                    let filter = {
                        "operator": sourceObject.types[index],
                        "column": sourceObject.columnsNames[index],
                        "query": query
                    };
                    filters.push(filter);
                }
            })
        } else {
            if (query.trim() !== "") {
                let filter = {
                    "operator": sourceObject.types[index],
                    "column": sourceObject.columnsNames[index],
                    "query": [query]
                };
                filters.push(filter);
            }
        }
    });

    sourceObject.between.forEach((betweenObj, index) => {
        if (betweenObj.from && betweenObj.to && betweenObj.from.trim() !== "" && betweenObj.to.trim() !== "") {
            let filter = {
                "operator": "between",
                "column": sourceObject.columnsNames[index],
                "type_column": sourceObject.type_column[index],
                "from": betweenObj.from,
                "to": betweenObj.to
            };
            filters.push(filter);
        }
    });

    return filters;
}

async function getTableExcelFromTable(tableElem, tableData) {
    const tableName = tableElem.getAttribute('id');
    let selectConId = `select-${tableName}`;
    let selectElement = document.getElementById(selectConId);
    let selectedValue = "";

    if (selectElement) {
        let select = selectElement.querySelector('select')
        selectedValue = select.value;
    } else {
        console.error(`Element with ID '${selectConId}' not found.`);
    }

    createLoadingOverlay();

    let filters = createFilters(searchState[tableName]);
    const operators = searchState[tableName].groupBy.settings_columns.map(setting => setting.operator);
    const allNone = operators.every(operator => operator === "none");
    if (allNone) {
        searchState[tableName].groupBy.settings_columns = []
    }

    searchState[tableName].groupBy.settings_columns.forEach(item => {
        item.operator = replaceOperator(item.operator);
    })

    let filteredObj = {
        "dashboard_id": document.querySelector('body').getAttribute('data-id'),
        "tenant": document.querySelector('body').getAttribute('data-tenant') !== ""
            ? document.querySelector('body').getAttribute('data-tenant') : null,
        "element_id": tableName,
        "options_id": selectedValue,
        "sort": {
            "column": searchState[tableName].sort.column || "",
            "direction": searchState[tableName].sort.direction || "",
        },
        "filters": filters,
        "group_by": searchState[tableName].groupBy,
        "new_columns": searchState[tableName].newColumns
    };

    if (selectedValue === 'none') {
        delete filteredObj.options_id;
    }

    if (!filteredObj.sort.column && !filteredObj.sort.direction) {
        filteredObj.sort = {};
    }

    let raw = JSON.stringify(filteredObj);
    let url = domain + "/api/export-excel?data=" + encodeURIComponent(raw);
    fetch(url, {
        method: 'GET',
        mode: 'no-cors',
        headers: {"Content-Type": "application/json"}
    }).then(() => {
        removeLoadingOverlay();
    })
    window.location.href = url;
}


function applySearch(filteredData, tableElem, columnIndex, query, paginationList, perPage, tableId, pagTableId, searchType) {
    return function (e) {
        tableElem = e.target.closest('table');
        let col = e.target.closest('th');
        columnIndex = col.getAttribute('data-column-index');
        tableId = tableElem.getAttribute('id');
        const tableElement = document.getElementById(tableId);
        let pagBlock = tableElement.closest(".build-table-wrapper").nextElementSibling;
        let pagTableId = pagBlock.getAttribute("id");
        tableElement.closest(".build-table-wrapper").setAttribute("data-perpage", perPage);
        perPage = tableElement.closest('.build-table-wrapper').getAttribute('data-perpage');
        const tablePaginationBlock = document.getElementById(`${pagTableId}`);
        const paginationList = tablePaginationBlock.querySelector(".ydc-pagination");

        const allRows = fullTableJson[0].fullTable;
        if (searchState[tableId] && searchState[tableId].hasOwnProperty(filteredRows)) {
            if (searchState[tableId].filteredRows.length > 0) {
                filteredData = searchState[tableId].filteredRows;
            } else {
                filteredData = allRows;
                searchState[tableId].fullTable = filteredData;
            }
        }

        searchState[tableId].filteredRows = filteredData;
        filterTableByColumn(tableId, columnIndex, query, paginationList, perPage, pagTableId, searchType);
    };
}

function createRulesBtn(elem) {
    let btn = document.createElement('div');
    btn.classList.add('rule-btn');
    btn.innerHTML = rule;
    let popup = document.createElement('div');
    popup.classList.add('popup-group');
    elem.prepend(btn);
    elem.prepend(popup);
    btn.addEventListener('click', function (e) {
        let popupBlock = elem.querySelector('.popup-group');
        popupBlock.classList.toggle('movePopup');
    })
}

function createSingleSelect(options, id, name) {
    const msdElement = document.createElement('div');
    msdElement.classList.add('msd');

    let nameField = document.createElement('span');
    nameField.classList.add('msd_name');
    nameField.textContent = t(name);
    msdElement.appendChild(nameField);

    let labelElement = document.createElement('label');
    labelElement.classList.add('msd_label', 'js-msd');
    labelElement.textContent = t('Select rule');
    labelElement.setAttribute('data-label', name.toLowerCase())

    const optionsContainer = document.createElement('div');
    optionsContainer.classList.add('msd_options_container', 'js-msds');

    const optionsList = document.createElement('div');
    optionsList.classList.add('msd_options');

    let selectedOption = null;

    options.forEach(option => {
        const optionLabel = document.createElement('label');
        optionLabel.setAttribute('for', id + '-' + name + '-' + option.toLowerCase());
        optionLabel.classList.add('msd_options_option');
        optionLabel.textContent = t(option);

        const optionCheckbox = document.createElement('input');
        optionCheckbox.setAttribute('id', id + '-' + name + '-' + option.toLowerCase());
        optionCheckbox.setAttribute('type', 'checkbox');
        optionCheckbox.setAttribute('value', option);
        optionCheckbox.classList.add('msd_options_checkbox', 'js-msdCheck');
        optionCheckbox.addEventListener('change', function () {
            const column = name;

            if (this.checked) {
                if (selectedOption && selectedOption !== optionCheckbox) {
                    selectedOption.checked = false;
                    selectedOption.parentElement.classList.remove('msd_options_option-check');
                }

                selectedOption = optionCheckbox;
                labelElement.textContent = t(selectedOption.value);
                labelElement.setAttribute('data-value', selectedOption.value);
                optionLabel.classList.add('msd_options_option-check');
                const optionName = selectedOption.value;

                if (searchState[id]?.groupBy) {
                    if (!searchState[id].groupBy.group_columns.includes(optionName) && optionName === 'Group') {
                        searchState[id].groupBy.group_columns.push(column);
                        searchState[id].groupBy.settings_columns = searchState[id].groupBy.settings_columns.filter(item => {
                            if (item.column === column && item.operator !== optionName) {
                                item.operator === optionName;
                            }
                            return item.column !== column;
                        })
                    } else if (optionName === 'none') {
                        searchState[id].groupBy.group_columns = searchState[id].groupBy.group_columns.filter(item => {
                            return item !== name;
                        });
                        const existingSetting =
                            searchState[id].groupBy.settings_columns.find(setting => setting.column === column);
                        if (existingSetting) {
                            existingSetting.operator = optionName;
                        }
                    } else {
                        const existingSetting =
                            searchState[id].groupBy.settings_columns.find(setting => setting.column === column);
                        if (existingSetting) {
                            existingSetting.operator = optionName;
                        } else {
                            searchState[id].groupBy.settings_columns.push({column, operator: optionName});
                            searchState[id].groupBy.group_columns = searchState[id].groupBy.group_columns.filter(item => {
                                return item !== column;
                            })
                        }
                    }
                }
            } else {
                selectedOption = null;
                optionLabel.classList.remove('msd_options_option-check');

                if (searchState[id]?.groupBy) {
                    searchState[id].groupBy.group_columns =
                        searchState[id].groupBy.group_columns.filter(column => {
                            column !== name
                        });
                }

                searchState[id].groupBy.settings_columns =
                    searchState[id].groupBy.settings_columns.filter(setting => setting.column !== column);
            }
        });

        optionLabel.appendChild(optionCheckbox);
        optionsList.appendChild(optionLabel);
    });

    optionsContainer.appendChild(optionsList);
    msdElement.appendChild(labelElement);
    msdElement.appendChild(optionsContainer);

    msdElement.querySelector('.js-msd').addEventListener('click', function (event) {
        event.stopPropagation();
        const optionsContainer = msdElement.querySelector('.js-msds');
        optionsContainer.classList.toggle('msd_options_container-open');
    });

    document.addEventListener('click', function (event) {
        const optionsContainers = document.querySelectorAll('.js-msds');
        optionsContainers.forEach(function (container) {
            if (!container.contains(event.target)) {
                container.classList.remove('msd_options_container-open');
            }
        });
    });

    return msdElement;
}

function createMultiSelect(options, id, name) {
    const msdElement = document.createElement('div');
    msdElement.classList.add('msd');

    let nameField = document.createElement('span');
    nameField.classList.add('msd_name');
    nameField.textContent = t(name);
    msdElement.appendChild(nameField);

    const labelElement = document.createElement('label');
    labelElement.classList.add('msd_label', 'js-msd');
    labelElement.textContent = t('Select option');
    labelElement.setAttribute('data-label', name.toLowerCase());
    labelElement.setAttribute('data-value', options);

    const optionsContainer = document.createElement('div');
    optionsContainer.classList.add('msd_options_container', 'js-msds');
    optionsContainer.style.maxHeight = '200px';
    optionsContainer.style.overflowY = 'auto';

    const filterInput = document.createElement('input');
    filterInput.setAttribute('type', 'text');
    filterInput.classList.add('filter-input');
    filterInput.setAttribute('placeholder', t('Filter options'));

    const optionsList = document.createElement('div');
    optionsList.classList.add('msd_options');

    options.forEach(option => {
        const optionLabel = document.createElement('label');
        optionLabel.setAttribute('for', id + '-' + option.toLowerCase());
        optionLabel.classList.add('msd_options_option', 'msd_options_option-check');
        optionLabel.textContent = t(option);

        const optionCheckbox = document.createElement('input');
        optionCheckbox.setAttribute('id', id + '-' + option.toLowerCase());
        optionCheckbox.setAttribute('type', 'checkbox');
        optionCheckbox.checked = true;
        optionCheckbox.classList.add('msd_options_checkbox', 'js-msdCheck');

        optionLabel.appendChild(optionCheckbox);
        optionsList.appendChild(optionLabel);
    });

    optionsContainer.appendChild(filterInput);
    optionsContainer.appendChild(optionsList);
    msdElement.appendChild(labelElement);
    msdElement.appendChild(optionsContainer);

    msdElement.querySelector('.js-msd').addEventListener('click', function (event) {
        event.stopPropagation();
        const optionsContainer = msdElement.querySelector('.js-msds');
        optionsContainer.classList.toggle('msd_options_container-open');
    });

    document.addEventListener('click', function (event) {
        const optionsContainers = document.querySelectorAll('.js-msds');
        optionsContainers.forEach(function (container) {
            if (!container.contains(event.target)) {
                container.classList.remove('msd_options_container-open');
            }
        });
    });
    let selectedOptions = options
    msdElement.querySelector('.msd_options').addEventListener('change', function (event) {
        if (event.target.classList.contains('js-msdCheck')) {
            const checkbox = event.target;
            const label = checkbox.parentElement;
            label.classList.toggle('msd_options_option-check');
            if (checkbox.checked) {
                selectedOptions.push(label.textContent.trim());
            } else {
                selectedOptions = selectedOptions.filter(item => item !== label.textContent.trim());
            }

            let string = [...new Set(selectedOptions)].join(', ');
            labelElement.setAttribute('data-value', string);
            msdElement.querySelector('.msd_label').textContent = t(string);
        }

    });

    msdElement.querySelector('.filter-input').addEventListener('keyup', function () {
        const filterValue = this.value.toLowerCase();
        msdElement.querySelectorAll('.msd_options_option').forEach(function (option) {
            const optionText = t(option.textContent.toLowerCase());
            option.style.display = optionText.includes(filterValue) ? 'block' : 'none';
        });
    });
    return msdElement;
}


function filterChart(originalChart, newDatasets, newLabels, rule) {
    newDatasets = newDatasets.map(item => item.trim());
    newLabels = newLabels.map(item => item.trim());
    let oldLabels = originalChart.labels.map(item => item.trim());
    let filteredChart = JSON.parse(JSON.stringify(originalChart));
    let filteredDatasets = [];
    filteredChart.datasets.forEach((dataset) => {
        if (newDatasets.includes(dataset.label)) {
            filteredDatasets.push(dataset);
        }
    });

    filteredChart.datasets = filteredDatasets;
    let filteredLabels = [];
    let newDataSetsData = {};
    let arrDataIndex = [];
    oldLabels.forEach((item, index) => {
        if (newLabels.includes(item)) {
            arrDataIndex.push(index);
        }
    });

    filteredChart.labels.forEach((label) => {
        if (newLabels.includes(label.trim())) {
            filteredLabels.push(label);
            filteredChart.datasets.forEach(dataset => {
                let newData = [];
                dataset.data.forEach((data, dataIndex) => {
                    if (arrDataIndex.includes(dataIndex)) {
                        newData.push(data);
                    }
                });
                newDataSetsData[dataset.label] = newData;
            });
        }
    });

    filteredChart.labels = filteredLabels;
    filteredChart.datasets.forEach(dataset => {
        dataset.data = newDataSetsData[dataset.label];
    });

    if (filteredChart.datasets.every(dataset => typeof dataset.data === 'undefined')) {
        filteredChart.datasets.forEach((dataset, index) => {
            dataset.data = originalChart.datasets[index].data;
        });
    }

    if (rule && rule !== 'none') {
        filteredChart.datasets = calculateChart(rule, filteredChart);
    }

    return filteredChart;
}

function calculateChart(rule, data) {
    let newData = [];
    let dataArr = [];
    data.datasets.map(arr => dataArr.push(arr.data));

    switch (rule) {
        case 'Sum':
            newData = dataArr.reduce((acc, arr) => {
                arr.forEach((num, index) => {
                    if (!acc[index]) {
                        acc[index] = 0;
                    }
                    acc[index] += num;
                });
                return acc;
            }, []);
            newData = newData.map(num => parseFloat(num).toFixed(2));
            break;
        case 'Min':
            newData = dataArr.reduce((acc, arr) => {
                arr.forEach((num, index) => {
                    if (!acc[index] || num < acc[index]) {
                        acc[index] = num;
                    }
                });
                return acc;
            }, []);
            break;
        case 'Max':
            newData = dataArr.reduce((acc, arr) => {
                arr.forEach((num, index) => {
                    if (!acc[index] || num > acc[index]) {
                        acc[index] = num;
                    }
                });
                return acc;
            }, []);
            break;
        case 'Count':
            newData = data.labels.map(d => data.datasets.length);
            break;
        case 'Average':
            newData = dataArr.reduce((acc, arr) => {
                arr.forEach((num, index) => {
                    if (!acc[index]) {
                        acc[index] = 0;
                    }
                    acc[index] += num;
                });
                return acc;
            }, []);
            newData = newData.map((total, index) => (total / dataArr.length).toFixed(2));
            break;
        default:
            break;
    }

    return [{
        label: rule,
        data: newData,
        type: data.type,
        backgroundColor: data.datasets.backgroundColor,
        borderColor: data.datasets.borderColor,
        borderWidth: data.datasets.borderWidth
    }];
}

function getShowHideColumns(columnsNames, popupRules, tableId, fullTable, tableElem, pagTableId, perPage, blockT, colorTable) {
    let columnsSelect = popupRules.querySelector('.msd_label[data-label="columns names"]');
    let select = columnsSelect.closest('.msd');
    select.querySelector('.msd_options').addEventListener('change', function () {
        let newColumns = columnsSelect.getAttribute('data-value');
        let originalColumns = Object.keys(fullTable[0]);
        newColumns = sortColumnsByOriginalOrder(newColumns, originalColumns);
        searchState[tableId].newColumns = newColumns;
        let newTable = [];
        if (searchState[tableId].newColumns) {
            newTable = fullTable.map(row => {
                let newRow = {};
                searchState[tableId].newColumns.forEach(column => {
                    if (column in row) {
                        newRow[column] = row[column];
                    }
                });
                return newRow;
            });
        } else {
            newTable = searchState[tableId].filteredRows ? searchState[tableId].filteredRows : fullTable;
        }
        parseGroupSelects(tableId, popupRules);
        updateTable(newColumns, tableId, newTable, tableElem, pagTableId, perPage, blockT, colorTable);
    });
}

function sortColumnsByOriginalOrder(newColumns, originalColumns) {
    let sortedColumns = [];
    originalColumns.forEach(column => {
        if (newColumns.includes(column)) {
            sortedColumns.push(column);
        }
    });
    return sortedColumns;
}

function updateTable(newColumns, tableId, fullTable, tableElem, pagTableId, perPage, blockT, colorTable) {
    searchState[tableId].filteredRows = updateFilteredRows(newColumns, fullTable);

    let tablePaginationBlock = document.getElementById(`${pagTableId}`);
    let paginationList = tablePaginationBlock.querySelector(".ydc-pagination");

    let inputs = tableElem.closest('.build-table-wrapper').querySelectorAll('.search-input, .searchFrom, .searchTo');
    inputs.forEach(input => {
        input.value = "";
    })

    let originalColumns = Object.keys(fullTable[0]);

    clearObj(newColumns, tableId);

    let tbody = tableElem.querySelector("tbody");
    tbody.innerHTML = '';

    searchState[tableId].filteredRows.forEach(row => {
        let dataRow = document.createElement("tr");
        originalColumns.forEach(column => {
            if (newColumns.includes(column)) {
                let td = document.createElement("th");
                td.textContent = row[column];
                dataRow.appendChild(td);
            }
        });
        tbody.appendChild(dataRow);
    });


    let tableHeader = tableElem.querySelector("thead");

    let allColumns = tableHeader.querySelectorAll("th");

    let columnIndexMap = {};
    allColumns.forEach((column, index) => {
        columnIndexMap[column.getAttribute('data-name')] = index;
    });

    let i = 0;

    allColumns.forEach((column, index) => {
        if (!newColumns.includes(column.getAttribute('data-name'))) {
            column.style.display = "none";
            column.removeAttribute('data-column-index');
        } else {
            column.setAttribute('data-column-index', i);
            column.style.display = "";
            i++;
        }

    });

    updateTableDisplay(searchState[tableId].filteredRows, 1, perPage, pagTableId, 0)
    showRowCount(perPage, 1, searchState[tableId].filteredRows.length, pagTableId);

    updatePagination(searchState[tableId].filteredRows, paginationList, searchState[tableId].filteredRows.length,
        perPage, 1, pagTableId, 0);
}

function updateFilteredRows(newColumns, fullTable) {
    return fullTable.map(row => {
        let newRow = {};
        newColumns.forEach(column => {
            newRow[column] = row[column];
        });
        return newRow;
    });
}

function clearObj(newColumns, tableId) {
    searchState[tableId].queries = [];
    searchState[tableId].types = [];
    searchState[tableId].between = [];
    searchState[tableId].type_column = [];

    for (let i = 1; i <= newColumns.length; i++) {
        searchState[tableId].queries.push('');
        searchState[tableId].types.push('contains');
        searchState[tableId].between.push({'from': '', 'to': ''});
        searchState[tableId].type_column.push('');
    }
}

function parseGroupSelects(id, popupRules) {
    let wrapper = popupRules.querySelector('.block-group-rule');
    if (!wrapper) {
        wrapper = document.createElement('div');
        wrapper.classList.add('block-group-rule');
        popupRules.appendChild(wrapper);
    }

    let rules = [t('none'), t('Group'), t('Min'), t('Max'), t('Sum'), t('Average'), t('Count')];
    let existingSelects = wrapper.querySelectorAll('.msd_name');
    let existingNames = Array.from(existingSelects).map(select => select.textContent);

    let columns = searchState[id].newColumns ? searchState[id].newColumns : searchState[id].columnsNames;

    searchState[id].groupBy.settings_columns = searchState[id].groupBy.settings_columns.filter(setting =>
        columns.includes(setting.column)
    );

    searchState[id].groupBy.group_columns = searchState[id].groupBy.group_columns.filter(item => columns.includes(item));

    columns.forEach(column => {
        const existsInSettings = searchState[id].groupBy.settings_columns.some(setting => setting.column === column);
        const existsInGroup = searchState[id].groupBy.group_columns.includes(column);
        if (!existsInSettings && !existsInGroup) {
            searchState[id].groupBy.settings_columns.push({column, operator: 'none'});
            let select = createSingleSelect(rules, id, column);
            wrapper.appendChild(select);
        } else if (existsInGroup) {
            const settingIndex = searchState[id].groupBy.settings_columns.findIndex(setting => setting.column === column);
            if (settingIndex !== -1) {
                searchState[id].groupBy.settings_columns.splice(settingIndex, 1);
            }
        }
    });

    existingSelects.forEach(select => {
        let groupName = select.textContent;
        let groupColumns = [];
        let optionsContainer = select.nextElementSibling.querySelector('.msd_options');

        if (optionsContainer) {
            let selectedOptions = optionsContainer.querySelectorAll('input[type="checkbox"]:checked');

            selectedOptions.forEach(option => {
                groupColumns.push(option.value);
            });

            if (groupColumns.length > 0) {
                searchState[id].groupBy.group_columns.push(...groupColumns);
            }
        }

        if (!searchState[id].columnsNames.includes(groupName)) {
            searchState[id].groupBy.group_columns = searchState[id].groupBy.group_columns.filter(column => column !== groupName);
        }
    });

    existingSelects.forEach(select => {
        let columnName = select.textContent;
        let selectExistsInNewColumns = searchState[id].newColumns && searchState[id].newColumns.includes(columnName);
        let selectExistsInSettingsColumns = searchState[id].groupBy.settings_columns.some(setting => setting.column === columnName);
        let selectExistsInGroupColumns = searchState[id].groupBy.group_columns.includes(columnName);

        if (!selectExistsInNewColumns) {
            wrapper.removeChild(select.parentElement);
        } else {
            if (selectExistsInSettingsColumns) {
                let setting = searchState[id].groupBy.settings_columns.find(setting => setting.column === columnName);
                select.value = setting.operator;
            } else if (selectExistsInGroupColumns) {
                select.value = 'Group';
            } else {
                select.value = 'none';
            }
        }
    });
}

function getGroupData(filteredRows, groupColumns, settingColumns) {
    let result = [];
    filteredRows.forEach(item => {
        let key = "";
        groupColumns.forEach((col, index) => {
            key += item[col] + "*-*";
        })
        if (typeof result[key] === "undefined") {
            result[key] = [];
        }
        let tmp = {};
        groupColumns.forEach(elem => {
            tmp[elem] = item[elem];
        })

        settingColumns.forEach(settingCol => {
            tmp[settingCol.column] = item[settingCol.column];
        })
        result[key].push(tmp);
    })

    let data = [];
    result = Object.values(result);
    result.forEach(res => {
        let tmp = {};
        res.forEach(record => {
            groupColumns.forEach(col => {
                tmp[col] = record[col];
            })

            settingColumns.forEach(setCol => {
                const columnValues = res.map(item => item[setCol.column]);
                switch (setCol.operator) {
                    case 'Sum':
                        tmp[setCol.column + "(Sum)"] = res.length > 0 ? res.map(item => item[setCol.column])
                            .reduce((acc, value) => {
                                const parsedValue = parseFloat(value);
                                if (!isNaN(parsedValue)) {
                                    return acc + parsedValue;
                                } else {
                                    return acc;
                                }
                            }, 0).toFixed(2) : 0;
                        break;
                    case 'Min':
                        tmp[setCol.column + "(Min)"] = columnValues.reduce((min, val) => {
                            return min < val ? min : val;
                        });
                        break;
                    case 'Max':
                        tmp[setCol.column + "(Max)"] = columnValues.reduce((max, val) => {
                            return max > val ? max : val;
                        });
                        break;
                    case 'Average':
                        const sum = res.length > 0 ? res.map(item => item[setCol.column])
                            .reduce((acc, value) => {
                                const parsedValue = parseFloat(value);
                                if (!isNaN(parsedValue)) {
                                    return acc + parsedValue;
                                } else {
                                    return acc;
                                }
                            }, 0).toFixed(2) : 0;

                        const average = columnValues.length ? (sum / columnValues.length) : 0;
                        tmp[`${setCol.column} (Average)`] = Math.round(average * 100 / 100, 2).toFixed(2);
                        break;
                    case 'Count':
                        tmp[setCol.column + "(Count)"] = columnValues.length;
                        break;
                }
            })
        })
        data.push(tmp);
    })
    return data;
}

function getGroupTable(id, colorTable, pagTableId, perPage, e) {
    searchState[id].groupTable = [];
    let arr = getGroupData(Array.from(searchState[id].filteredRows), searchState[id].groupBy.group_columns, searchState[id].groupBy.settings_columns);
    searchState[id].groupTable = arr;

    if (searchState[id].filteredRows.length !== 0 && Object.keys(searchState[id].groupTable[0]).length === 0) {
        searchState[id].groupTable = Array.from(searchState[id].filteredRows);
        let wrapper = e.target.closest('.table-filter-btn');
        setTimeout(() => {
            let btn = wrapper.querySelector('.reset-filter-btn');
            btn.click();
        }, 2500);
    } else if (searchState[id].filteredRows.length === 0) {
        return;
    }

    const tablePaginationBlock = document.getElementById(`${pagTableId}`);
    const paginationList = tablePaginationBlock.querySelector(".ydc-pagination");

    let currentPage = 1;

    setupPagination(id, searchState[id].groupTable.length, pagTableId, perPage, 0, searchState[id].groupTable);
    showRowCount(perPage, 1, searchState[id].groupTable.length, pagTableId);
    updateGroupPagination(searchState[id].groupTable, paginationList, searchState[id].groupTable.length, perPage, currentPage, pagTableId, 0);
    createTableGroupDisplay(searchState[id].groupTable, colorTable, 1, perPage, pagTableId, 0);
}

function updateGroupPagination(visibleRows, paginationList, totalRows, maxRows, currentPage, pagTableId, columnIndex) {
    paginationList.innerHTML = "";
    const maxVisiblePages = 3;
    const totalPages = Math.ceil(totalRows / maxRows);
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage < maxVisiblePages - 1) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    if (startPage > 1) {
        paginationList.insertAdjacentHTML(
            "beforeend",
            '<li data-page="1" class="activeg">1</li>' + '<li data-text="...">...</li>',
        );
    }

    for (let i = startPage; i <= endPage; i++) {
        paginationList.insertAdjacentHTML("beforeend", `<li data-page="${i}">${i}</li>`);
    }

    if (endPage < totalPages) {
        paginationList.insertAdjacentHTML(
            "beforeend",
            '<li data-text="...">...</li>' + `<li data-page="${totalPages}">${totalPages}</li>`,
        );
    }
    paginationList.querySelectorAll("li").forEach((pageItem) => {
        const pageNum = parseInt(pageItem.getAttribute("data-page"));
        pageItem.addEventListener("click", () => {
            if (!isNaN(pageNum)) {
                currentPage = pageNum;
                createTableGroupDisplay(visibleRows, currentPage, maxRows, pagTableId, columnIndex);
                updateGroupPagination(visibleRows, paginationList, totalRows, maxRows, currentPage, pagTableId, columnIndex);
                showRowCount(maxRows, currentPage, totalRows, pagTableId);
                getActivePage(currentPage, pagTableId);
            }
        });
        getActivePage(currentPage, pagTableId);
    });
}

function createTableGroupDisplay(rows, colorTable, currentPage, maxRows, pagTableId, columnIndex) {
    let pagination = document.getElementById(`${pagTableId}`);
    let id = pagTableId.replace('p-', '');
    let activeTableId = document.getElementById(id)

    let data = [];
    let from = (currentPage - 1) * maxRows;
    let to = (currentPage * maxRows);
    data = rows.slice(from, to);

    let columnKeys = data.length > 0 ? Object.keys(data[0]) : '';

    let thead = activeTableId.querySelector("table thead");
    let headerRow = document.createElement("tr");
    columnKeys.forEach((columnName, index) => {
        let operator = "";
        searchState[id].groupBy.settings_columns.forEach(item => {
            operator = item.operator;
            item.column === columnName ? operator = item.operator : "none";
        })
        searchState[id].groupBy.group_columns.forEach(item => {
            item === columnName ? operator = 'Group' : operator;
        })
        let th = document.createElement("th");
        if (operator === 'Group') {
            th.textContent = `${t(columnName)} (${t("Group")})`;
        } else {
            th.textContent = t(columnName);
        }


        if (index % 2 === 0) {
            th.style.backgroundColor = colorTable.backgroundTableEven;
            th.style.color = colorTable.colorEven;
        } else {
            th.style.backgroundColor = colorTable.backgroundTableOdd;
            th.style.color = colorTable.colorOdd;
        }

        th.setAttribute('data-name', columnName);
        headerRow.appendChild(th);
    });
    thead.innerHTML = '';
    thead.appendChild(headerRow);

    let tbody = activeTableId.querySelector("table tbody");
    tbody.innerHTML = '';

    data.forEach((rowData) => {
        let dataRow = document.createElement("tr");
        columnKeys.forEach((columnName) => {
            let th = document.createElement("th");
            th.textContent = rowData[columnName];
            dataRow.appendChild(th);
        });
        tbody.appendChild(dataRow);
    });

    tbody.classList.add('max-height');
}

function renderTableHead(tableElem, columnKeys, backgroundTableEven, colorEven, backgroundTableOdd, colorOdd,
                         tableId, pagTableId, paginationList, perPage) {
    let oldThead = tableElem.querySelector('thead');
    if (oldThead) {
        oldThead.remove();
    }

    let thead = document.createElement("thead");
    let headerRow = document.createElement("tr");

    columnKeys.forEach((key, j) => {
        columnIndex = j;

        let th = document.createElement("th");
        if (j % 2 === 0) {
            th.style.backgroundColor = backgroundTableEven;
            th.style.color = colorEven;
        } else {
            th.style.backgroundColor = backgroundTableOdd;
            th.style.color = colorOdd;
        }
        th.setAttribute('data-column-index', j);
        th.setAttribute('data-name', columnKeys[j] === "0" ? "name" : columnKeys[j])
        th.textContent = columnKeys[j] === "0" ? t("name") : t(columnKeys[j]);
        let svgHTML =
            '<svg class="svg-inline--fa fa-sort" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sort" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg=""><path fill="currentColor" d="M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z"></path></svg>';

        let searchInput = document.createElement("input");
        let b = document.createElement('div');
        b.classList.add('search-block-th');
        b.appendChild(searchInput);
        searchInput.type = "text";
        searchInput.placeholder = `${t('Search')}...`;
        searchInput.classList.add("search-input");
        let showBlock = document.createElement('div');
        showBlock.classList.add('show-btn-filter');
        showBlock.innerHTML = hideFilter;
        b.append(showBlock);

        let filterBlock = document.createElement("div");
        filterBlock.classList.add('filter-table-wrapper');
        filterBlock.innerHTML = `
    <div class="container-filter-block">
        <div class="block-radios">
            <div class="radio-filter-table">
                <input type="radio" name="searchType-${tableId}-${j}" value="exact" id="searchExact-${tableId}-${j}">
                <label for="searchExact-${tableId}-${j}" class="radio-filter-table-label">${t('Exact')}</label>
            </div>
            <div class="radio-filter-table">
                <input type="radio" name="searchType-${tableId}-${j}" checked value="contains" id="searchContains-${tableId}-${j}">
                <label for="searchContains-${tableId}-${j}" class="radio-filter-table-label">${t('Contains')}</label>
            </div>
            <div class="radio-filter-table">
                <input type="radio" name="searchType-${tableId}-${j}" value="start_with" id="searchStartsWith-${tableId}-${j}">
                <label for="searchStartsWith-${tableId}-${j}" class="radio-filter-table-label">${t('Start with')}</label>
            </div>
            <div class="radio-filter-table">
                <input type="radio" name="searchType-${tableId}-${j}" value="between" class="searchBetween" id="searchBetween-${tableId}-${j}">
                <label for="searchBetween-${tableId}-${j}" class="radio-filter-table-label">${t('Between')}</label>
            </div>
            <div class="radio-filter-table">
                <input type="radio" name="searchType-${tableId}-${j}" value="none" class="searchNone" id="searchNone-${tableId}-${j}">
                <label for="searchNone-${tableId}-${j}" class="radio-filter-table-label">${t('None')}</label>
            </div>
        </div>
        </div>
        <div class="extra-block-between">
            <label>${t('From')}: <input type="text" class="searchFrom" id="searchFrom-${tableId}-${j}"></label>
            <label>${t('To')}: <input type="text" class="searchTo" id="searchTo-${tableId}-${j}"></label>
        </div>
    </div>`;


        th.insertAdjacentHTML("beforeend", svgHTML);
        b.appendChild(filterBlock);
        th.append(b);

        headerRow.appendChild(th);
        searchInput.addEventListener('input', function () {
            let query = this.value;
            let columnIndex = this.closest('th').getAttribute('data-column-index');
            let tableId = tableElem.getAttribute('id');

            searchState[tableId].queries[columnIndex] = query;
            searchType = searchState[tableId].types[columnIndex];
            searchState[tableId].filteredRows = Array.from(searchState[tableId].filteredRows);

            setTimeout(() => {
                filterTableByColumn(tableId, columnIndex, query, paginationList, perPage, pagTableId,
                    searchState[tableId].types[columnIndex]);
            }, 500);
        });

        setTimeout(() => {
            document.querySelectorAll(`input[name="searchType-${tableId}-${j}"]`).forEach((radio) => {
                radio.addEventListener('change', handleSearchTypeChange.bind(null, tableElem, tableId, pagTableId, columnIndex, perPage));
            });
        }, 400);
    });

    thead.appendChild(headerRow);
    tableElem.prepend(thead);

    createShowFilterBtns();
}

function createShowFilterBtns() {
    let isFilterBlockVisible = false;
    let showFilterBtns = document.querySelectorAll('.show-btn-filter');
    showFilterBtns.forEach((btn) => {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();

            let filterBlock = this.parentNode;
            let filterPopup = filterBlock.querySelector('.filter-table-wrapper');
            let containerFilterBlock = filterBlock.querySelector('.container-filter-block');
            if (isFilterBlockVisible) {
                containerFilterBlock.classList.remove('visible-block');
                filterPopup.classList.remove('show-popup');
                isFilterBlockVisible = false;
            } else {
                containerFilterBlock.classList.add('visible-block');
                filterPopup.classList.add('show-popup');
                isFilterBlockVisible = true;
            }
        });
    });
}


function createLoadingOverlay() {
    let loading = document.createElement('div');
    loading.classList.add('loading-text');
    loading.setAttribute('id', 'loader');

    let loaderTextBlock = document.createElement('div');
    loaderTextBlock.classList.add('loader-text-block');

    let wrapper = document.createElement('div');
    wrapper.classList.add('wrapper-loader');
    wrapper.append(loaderTextBlock);

    loading.appendChild(wrapper);
    document.body.appendChild(loading);
}

function removeLoadingOverlay() {
    let loading = document.querySelector('#loader');
    if (loading) {
        loading.remove();
    }
}

index();
