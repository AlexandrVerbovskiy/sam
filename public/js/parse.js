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


let searchState = {};
var fullTableJson = [];

function initializeSearchState(tableId, columnCount) {
    if (!searchState[tableId]) {
        searchState[tableId] = {
            filteredRows: [],
            queries: new Array(columnCount).fill(''),
            types: new Array(columnCount).fill('contains'),
            between: new Array(columnCount).fill({ 'from': "", "to": "" }),
            type_column: new Array(columnCount).fill(''),
            columnsNames: [],
            visibleRows: [],
            sort: {
                "column": "",
                "direction": ""
            },
        };
    }
}

async function index() {
    try {
        let data = dataByJson;
        console.log(data);
        if (!data) {
            console.error("Error");
            return;
        }
        if (data && data.dataCharts && data.dataCharts.length) {
            data.dataCharts.forEach((chartData) => {
                const canvasId = chartData.id;
                const canvas = document.getElementById(canvasId);
                if (canvas) {
                    const ctx = canvas.getContext("2d");
                    if (chartData.labels) {
                        const config = {
                            type: chartData.type,
                            data: {
                                labels: chartData.labels,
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
                        console.log('DATASENT-Chart', myChart);
                    } else {
                        console.error(`chartData.labels is undefined for canvas with id ${canvasId}.`);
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
                }
            });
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

        let chartContainer = document.querySelectorAll(".chart-container canvas");
        if (chartContainer.length > 0) {
            chartContainer.forEach(function (canvas, event) {
                for (let i = 0; i < data.dataCharts.length; i++) {
                    if (data.dataCharts[i].id == canvas.getAttribute("id")) {
                        let btnChart = document.createElement("button");
                        btnChart.classList.add("btn-export");
                        btnChart.innerHTML = iconExcel;
                        let nameChart = canvas.getAttribute("id");
                        let chart = data.dataCharts.find((item) => item.id == nameChart);

                        btnChart.addEventListener("click", () => {
                            getTableExcelFromChart(nameChart, chart);
                        });

                        canvas.closest(".isResizable").prepend(btnChart);

                        let canvasId = canvas.getAttribute("id");
                        if (myChartsItems[canvasId]) {
                            myChartsItems[canvasId].destroy();
                        }

                        let configChart = data.dataCharts[i].datasets;
                        let labelsChart = data.dataCharts[i].labels;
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
                    }
                }
            });
        }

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
                })
            }

            document.querySelectorAll(".build-table").forEach((tableElem, index) => {
                if (typeof data.dataTables[index] !== "undefined") {
                    fullTableJson.push({
                        'id': data.dataTables[index].id,
                        'perPage': data.dataTables[index].perPage,
                        'fullTable': data.dataTables[index].table
                    });

                    let columnsNames = Object.keys(data.dataTables[index].table[0])

                    let tableRows = data.dataTables[index].table.length > data.dataTables[index].perPage ? data.dataTables[index].table.slice(0, data.dataTables[index].perPage) : data.dataTables[index].table.slice();

                    let tableId = data.dataTables[index].id;
                    let perPage = data.dataTables[index].perPage;

                    let colorOdd = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.colorOdd : null;
                    let colorEven = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.colorEven : null;
                    ;
                    let backgroundTableEven = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.backgroundColorEven : null;
                    ;
                    let backgroundTableOdd = typeof data.dataTables[index].colorTable !== "undefined" ? data.dataTables[index].colorTable.backgroundColorOdd : null;
                    ;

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

                    btnTable.addEventListener("click", () => {
                        getTableExcelFromTable(tableElem, searchState[tableId].filteredRows);
                    });

                    let thead = document.createElement("thead");
                    let tbody = document.createElement("tbody");
                    let headerRow = document.createElement("tr");
                    let columnKeys = Object.keys(tableRows[0]);

                    let blockT = [];

                    let columnIndex;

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
                        th.textContent = columnKeys[j] === "0" ? "name" : columnKeys[j];
                        let svgHTML =
                            '<svg class="svg-inline--fa fa-sort" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sort" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" data-fa-i2svg=""><path fill="currentColor" d="M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z"></path></svg>';

                        let searchInput = document.createElement("input");
                        let b = document.createElement('div');
                        b.classList.add('search-block-th');
                        b.appendChild(searchInput);
                        searchInput.type = "text";
                        searchInput.placeholder = "Search...";
                        searchInput.classList.add("search-input");
                        let showBlock = document.createElement('div');
                        showBlock.classList.add('show-btn-filter');
                        b.append(showBlock);

                        let filterBlock = document.createElement("div");
                        filterBlock.classList.add('filter-table-wrapper');
                        filterBlock.innerHTML = `
            <div class="container-filter-block">
            <div class="block-radios">
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" value="exact" id="searchExact-${tableId}-${j}">
                    <label for="searchExact-${tableId}-${j}" class="radio-filter-table-label">Exact</label>
                </div>
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" checked value="contains" id="searchContains-${tableId}-${j}">
                    <label for="searchContains-${tableId}-${j}" class="radio-filter-table-label">Contains</label>
                </div>
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" value="startsWith" id="searchStartsWith-${tableId}-${j}">
                    <label for="searchStartsWith-${tableId}-${j}" class="radio-filter-table-label">Start with</label>
                </div>
                <div class="radio-filter-table">
                    <input type="radio" name="searchType-${tableId}-${j}" value="between" class="searchBetween" id="searchBetween-${tableId}-${j}">
                    <label for="searchBetween-${tableId}-${j}" class="radio-filter-table-label">Between</label>
                </div>
                </div>
            </div>
                <div class="extra-block-between">
                    <label>From: <input type="text" class="searchFrom" id="searchFrom-${tableId}-${j}"></label>
                    <label>To: <input type="text" class="searchTo" id="searchTo-${tableId}-${j}"></label>
                </div>`;

                        th.insertAdjacentHTML("beforeend", svgHTML);
                        b.appendChild(filterBlock);
                        th.append(b);

                        headerRow.appendChild(th);

                        searchInput.addEventListener("input", function () {
                            let query = this.value;
                            let columnIndex = this.closest('th').getAttribute('data-column-index');
                            let tableId = tableElem.getAttribute('id');

                            if (!searchState[tableId]) {
                                let columnCount = tableElem.querySelectorAll('thead th').length;
                                initializeSearchState(tableId, columnCount);
                            }

                            searchState[tableId].columnsNames = columnsNames

                            searchState[tableId].queries[[columnIndex]] = query;
                            searchType = searchState[tableId].types[columnIndex];

                            filterTableByColumn(tableId, columnIndex, query, paginationList, perPage, pagTableId, searchState[tableId].types[columnIndex]);
                        });

                        setTimeout(() => {
                            document.querySelectorAll(`input[name="searchType-${tableId}-${j}"]`).forEach((radio) => {
                                radio.addEventListener('change', handleSearchTypeChange.bind(null, tableElem, tableId, pagTableId, columnIndex, perPage));
                            });
                        }, 200);

                    });

                    thead.appendChild(headerRow);
                    tableElem.appendChild(thead);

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
                        console.log(data.dataTables[index].id, columnsNames.length)
                        initializeSearchState(data.dataTables[index].id, columnsNames.length);
                        searchState[data.dataTables[index].id].columnsNames = columnsNames;
                        searchState[data.dataTables[index].id].filteredRows = fullTableJson[index].fullTable;
                    }

                    setupPagination(tableId, fullTableJson[index].fullTable.length, pagTableId, perPage, 0, blockT);
                    showRowCount(perPage, 1, fullTableJson[index].fullTable.length, pagTableId);
                }
            });
        } else {
            let tablesBlock = document.querySelectorAll('.build-table-wrapper');
            if (tablesBlock) {
                tablesBlock.forEach(table => {
                    table.nextElementSibling.remove();
                    table.innerHTML = "";
                })
            }
        }

        let showFilterBtns = document.querySelectorAll('.show-btn-filter');
        showFilterBtns.forEach((btn) => {
            btn.innerHTML = hideFilter;
            btn.addEventListener('click', function (e) {
                e.stopPropagation();
                let filterBlock = this.parentNode;

                let filterPopup = filterBlock.querySelector('.filter-table-wrapper');
                let containerFilterBlock = filterBlock.querySelector('.container-filter-block');
                containerFilterBlock.classList.toggle('visible-block');
                filterPopup.classList.toggle('show-popup');

                let extraBetween = filterBlock.querySelector('.extra-block-between');

                let radioButtons = filterBlock.querySelectorAll('.radio-filter-table input[type="radio"]');
                radioButtons.forEach(radio => {
                    if (radio.value === 'between' && radio.checked && containerFilterBlock.classList.contains('visible-block')) {
                        extraBetween.classList.add('extra-visible-block');
                    } else {
                        extraBetween.classList.remove('extra-visible-block');
                    }
                });

                if (containerFilterBlock.classList.contains('visible-block')) {
                    this.innerHTML = showFilter;
                } else {
                    this.innerHTML = hideFilter;
                }
            });
        });

        document.addEventListener("click", async function (e) {
            if (e.target.closest(".build-table thead th") && !e.target.closest("input") && !e.target.closest('.filter-table-wrapper')) {
                let th = e.target.closest(".build-table thead th");
                let table = th.closest(".build-table");
                let tableId = table.getAttribute('id');
                let maxRows = table.closest(".build-table-wrapper").getAttribute("data-perpage");
                let columnIndex = Array.from(th.parentElement.children).indexOf(th);

                let childNodes = th.childNodes;
                let textNode = Array.from(childNodes).find(node => node.nodeType === Node.TEXT_NODE);
                let columnName = textNode ? textNode.textContent.trim() : '';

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
                let direction = currentDirection === "asc" ? "ascending" : "descending";

                let filteredRows = [];
                searchState[tableId].sort = {
                    "column": columnName,
                    "direction": direction
                }

                if (searchState[tableId] && searchState[tableId].filteredRows.length > 0) {
                    filteredRows = searchState[tableId].filteredRows;
                } else {
                    filteredRows = fullTableJson.find(item => item.id === tableId).fullTable;
                }

                let loading = document.createElement('div');
                loading.classList.add('loading-text');
                loading.setAttribute('id', 'loader');

                let loaderTextBlock = document.createElement('div');
                loaderTextBlock.classList.add('loader-text-block');

                let wrapper = document.createElement('div');
                wrapper.classList.add('wrapper-loader');
                wrapper.append(loaderTextBlock);

                loading.appendChild(wrapper);
                let body = document.querySelector('body');


                body.appendChild(loading);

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
                            compareResult = parseFloat(aValue) - parseFloat(bValue);
                        } else if (aIsNumber && !bIsNumber) {
                            compareResult = -1;
                        } else if (!aIsNumber && bIsNumber) {
                            compareResult = 1;
                        } else {
                            compareResult = aValue.localeCompare(bValue);
                        }

                        return currentDirection === "asc" ? compareResult : -compareResult;
                    });


                    loading.remove();

                    tbody.innerHTML = "";

                    filteredRows.forEach((rowData) => {
                        let dataRow = document.createElement("tr");
                        Object.values(rowData).forEach((cellValue) => {
                            let td = document.createElement("td");
                            td.textContent = cellValue;
                            dataRow.appendChild(td);
                        });
                        tbody.appendChild(dataRow);
                    });

                    let pathDataAsc =
                        "M137.4 41.4c12.5-12.5 32.8-12.5 45.3 0l128 128c9.2 9.2 11.9 22.9 6.9 34.9s-16.6 19.8-29.6 19.8H32c-12.9 0-24.6-7.8-29.6-19.8s-2.2-25.7 6.9-34.9l128-128zm0 429.3l-128-128c-9.2-9.2-11.9-22.9-6.9-34.9s16.6-19.8 29.6-19.8H288c12.9 0 24.6 7.8 29.6 19.8s2.2 25.7-6.9 34.9l-128 128c-12.5 12.5-32.8 12.5-45.3 0z";
                    let pathDataDesc =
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
    } catch (error) {
        console.error("An error occurred:", error);
    }
};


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


    if (!searchState[tableId]) {
        initializeSearchState(tableId, tableElem.querySelectorAll('thead th').length);
    }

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
        searchState[tableId].between[columnIndex] = { 'from': "", 'to': "" };
    }
}

function getExtraData(event, extraDataXLabel, extraDataYLabel, currentChart, canvas) {
    if (currentChart) {
        var elements = currentChart.getElementsAtEventForMode(event, "point", { intersect: true });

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
                                labelElement.textContent = "Label: ";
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
                                                strong.innerHTML = "Title: ";
                                                divTitle.append(strong);
                                                divTitle.append(extraDataXLabel[j].title);
                                                popupChartElement.appendChild(divTitle);
                                            }
                                            if (extraDataXLabel[j].text.length > 0) {
                                                let divText = document.createElement("div");
                                                let strongText = document.createElement("strong");
                                                strongText.innerHTML = "Text: ";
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
let count1 = 0;
let count2 = 0;

function filterTableByColumn(tableId, columnIndex, query, paginationList, maxRows, pagTableId, searchType) {
    let tableData = fullTableJson.filter(item => item.id === tableId);

    let columnCount = Object.keys(tableData[0].fullTable[0]).length;

    searchState[tableId].queries[columnIndex] = query;

    searchType = searchState[tableId].types[columnIndex];

    let filteredData = [];

    if (searchState[tableId] && searchState[tableId].hasOwnProperty('filteredRows')) {
        filteredData = searchState[tableId].filteredRows;
    } else {
        filteredData = tableData[0].fullTable.slice();
    }

    if (searchType === 'between') {
        searchState[tableId].between[columnIndex] = { 'from': '', 'to': '' };
        const fromInput = document.querySelector(`#searchFrom-${tableId}-${columnIndex}`);
        const toInput = document.querySelector(`#searchTo-${tableId}-${columnIndex}`);
        searchState[tableId].between[columnIndex]['from'] = fromInput.value || '';
        searchState[tableId].between[columnIndex]['to'] = toInput.value || '';
    }

    const filterMethods = {
        'exact': (text, query) => {
            const words = text.split(' ');
            const sanitizedQuery = query.toLowerCase().trim();
            return words.find(word => word.toLowerCase() === sanitizedQuery);
        },
        'contains': (text, query) => {
            if (!isNaN(parseFloat(text)) && isFinite(text)) {
                text = text.toString();
            }
            const lowerText = text.toLowerCase();
            const lowerQuery = query.toLowerCase();
            return lowerText.includes(lowerQuery);
        },
        'startsWith': (text, query) => {
            const words = text.split(' ');
            const sanitizedQuery = query.toLowerCase().trim();
            return words.some(word => word.toLowerCase().startsWith(sanitizedQuery));
        },
        'between': (text, from, to) => {
            if (from.length > 0 && to.length > 0) {
                const dataType = isDateTimeOrDate(text) ? isDateTimeOrDate(text) : (isNumeric(text) ? 'number' : 'string');
                switch (dataType) {
                    case 'datetime':
                    case 'date':
                        searchState[tableId].type_column[columnIndex] = dataType;
                        text = new Date(text.trim());
                        from = new Date(from.trim());
                        to = new Date(to.trim());
                        if ((text.getTime() >= from.getTime()) && (text.getTime() <= to.getTime())) {
                            return true;
                        } else {
                            return false;
                        }
                    case 'number':
                        searchState[tableId].type_column[columnIndex] = dataType;
                        const numericText = parseFloat(text);
                        const numericFrom = parseFloat(from.trim());
                        const numericTo = parseFloat(to.trim());
                        if (!isNaN(numericText) && (numericText >= numericFrom) && (numericText <= numericTo)) {
                            return true;
                        } else {
                            return false;
                        }
                    case 'string':
                        searchState[tableId].type_column[columnIndex] = dataType;
                        const words = text.split(' ');
                        if (words.some(word => word.toLowerCase() >= from.toLowerCase() && word.toLowerCase() <= to.toLowerCase())) {
                            return true;
                        } else {
                            return false;
                        }

                    default:
                        return false;
                }
            }
            return false;
        }
    };

    let sortedRows = tableData[0].fullTable.filter((r) => {
        let match = true;
        for (let i = 0; i < columnCount; i++) {
            const cell = Object.values(r)[i].toString().trim();
            const searchType = searchState[tableId].types[i];
            const query = searchState[tableId].queries[i].toLowerCase().trim();

            switch (searchType) {
                case 'exact':
                case 'contains':
                case 'startsWith':
                    match = match && filterMethods[searchType](cell.toLowerCase(), query);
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

        return match;
    });

    searchState[tableId].filteredRows = sortedRows;
    searchState[tableId].visibleRows = sortedRows;


    console.log(searchState[tableId]);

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
        { regex: /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, mapper: (d, m, y) => new Date(y, m - 1, d) },
        {
            regex: /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (y, m, d, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        { regex: /^(\d{4})-(\d{2})-(\d{2})$/, mapper: (y, m, d) => new Date(y, m - 1, d) },
        {
            regex: /^(\d{1,2})\/(\d{1,2})\/(\d{4}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (m, d, y, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        { regex: /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/, mapper: (m, d, y) => new Date(y, m - 1, d) },
        {
            regex: /^(\d{4})\/(\d{2})\/(\d{2}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (y, m, d, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        { regex: /^(\d{4})\/(\d{2})\/(\d{2})$/, mapper: (y, m, d) => new Date(y, m - 1, d) },
        {
            regex: /^(\d{1,2})-(\d{1,2})-(\d{4}) (\d{2}):(\d{2}):(\d{2})$/,
            mapper: (d, m, y, h, min, s) => new Date(y, m - 1, d, h, min, s)
        },
        { regex: /^(\d{1,2})-(\d{1,2})-(\d{4})$/, mapper: (d, m, y) => new Date(y, m - 1, d) }
    ];

    for (const { regex, mapper } of formats) {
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
    var activeTableId = pagination.previousElementSibling;
    let id = activeTableId.querySelector("table").getAttribute("id");

    let tableData = fullTableJson.filter(item => item.id === id);

    if (!searchState[id]) {
        let columnCount = activeTableId.querySelector("table").querySelectorAll('thead th').length;
        initializeSearchState(id, columnCount);
        flag = true;
    }

    let from = (currentPage - 1) * maxRows;
    let to = (currentPage * maxRows);

    console.log(tableData)

    let columnKeys = tableData[0].fullTable.length > 0 ? Object.keys(tableData[0].fullTable[0]) : '';
    let table = document.getElementById(tableData[0].id);

    let tbody = table.querySelector("tbody");
    tbody.innerHTML = '';

    let data = []

    if (flag === true) {
        data = tableData[0].fullTable.slice(from, to);
        searchState[id].filteredRows = tableData[0].fullTable;
    } else {
        data = searchState[id].filteredRows.slice(from, to);
    }
    if (searchState[id].filteredRows.length === 0 && flag === false) {
        data = searchState[id].filteredRows.slice(from, to);
    }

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

    const string = `Showing ${start_index} to ${end_index} of ${totalRows} entries`;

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

async function getTableExcelFromChart(nameChart, chart) {
    if (domain) {
        let dataObj = {
            "dashboard_id": document.querySelector('body').getAttribute('data-id'),
            "element_id": nameChart,
            "sort": {},
            "filters": []
        };
        let raw = JSON.stringify(dataObj);
        let url = domain + "/api/export-excel?data=" + encodeURIComponent(raw);
        console.log(dataObj);
        window.location.href = url;
    } else {
        const chartData = {
            type: chart.type,
            labels: chart.labels,
            datasets: chart.datasets,
        };

        let workbook = new ExcelJS.Workbook();
        let worksheet = workbook.addWorksheet("Test");

        const titleCell = worksheet.getCell(1, 1);
        titleCell.value = `Data from Chart ${nameChart}`;
        titleCell.font = {
            size: 14,
            bold: true,
        };
        worksheet.mergeCells(1, 1, 1, chartData.labels.length);

        let labels = chartData.labels;
        let temp = [" "];
        labels = temp.concat(labels);
        labels.forEach((label, idx) => {
            let cell = worksheet.getCell(3, idx + 1);
            cell.value = label;
            cell.fill = {
                type: "pattern",
                pattern: "solid",
                fgColor: { argb: "5ed690" },
            };
            applyBorderStyle(cell);
            cell.font = {
                bold: true,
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
}

async function exportExcelFile(workbook, nameChart) {
    const buffer = await workbook.xlsx.writeBuffer();
    saveAs(new Blob([buffer]), `${nameChart}.xlsx`);
}

function applyBorderStyle(cell) {
    cell.border = {
        top: { style: "thin" },
        left: { style: "thin" },
        bottom: { style: "thin" },
        right: { style: "thin" },
    };
}

function createFilters(sourceObject) {
    console.log(sourceObject)
    let filters = [];
    sourceObject.queries.forEach((query, index) => {
        if (query.trim() !== "") {
            let filter = {
                "operator": sourceObject.types[index],
                "column": sourceObject.columnsNames[index],
                "query": query
            };
            filters.push(filter);
        }
    });

    sourceObject.between.forEach((betweenObj, index) => {
        if (betweenObj.from.trim() !== "" && betweenObj.to.trim() !== "") {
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

    let loading = document.createElement('div');
    loading.classList.add('loading-text');
    loading.setAttribute('id', 'loader');

    let loaderTextBlock = document.createElement('div');
    loaderTextBlock.classList.add('loader-text-block');

    let wrapper = document.createElement('div');
    wrapper.classList.add('wrapper-loader');
    wrapper.append(loaderTextBlock);

    loading.appendChild(wrapper);
    let body = document.querySelector('body');

    body.appendChild(loading);

    let filters = createFilters(searchState[tableName]);

    let filteredObj = {
        "dashboard_id": document.querySelector('body').getAttribute('data-id'),
        "element_id": tableName,
        "sort": {
            "column": searchState[tableName].sort.column || "",
            "direction": searchState[tableName].sort.direction || "",
        },
        "filters": filters
    };

    if (!filteredObj.sort.column && !filteredObj.sort.direction) {
        filteredObj.sort = {};
    }

    console.log(filteredObj);

    if (domain) {
        let raw = JSON.stringify(filteredObj);
        let url = domain + "/api/export-excel?data=" + encodeURIComponent(raw);
        window.location.href = url;
    } else {
        let t = tableData.length;
        let counter = Math.ceil(t / 20000);
        for (let i = 0; i < counter; i++) {
            let start = i * 20000;
            let end = start + 20000 < t ? start + 20000 : t;
            let tmpData = tableData.slice(start, end);
            let workbook = new ExcelJS.Workbook();
            let worksheet = workbook.addWorksheet("Test");

            const titleCell = worksheet.getCell(1, 1);
            titleCell.value = `Data from Table: ${tableName}`;
            titleCell.font = {
                size: 16,
                bold: true,
            };
            worksheet.mergeCells(1, 1, 1, Object.keys(tableData[0]).length);

            let columnKeys = Object.keys(tableData[0]);

            let headerRow = worksheet.addRow(columnKeys);
            headerRow.font = { bold: true };
            headerRow.eachCell((cell) => {
                cell.fill = {
                    type: "pattern",
                    pattern: "solid",
                    fgColor: { argb: "5ed690" },
                };
                applyBorderStyle(cell);
            });

            tmpData.forEach((rowData) => {
                let dataRow = worksheet.addRow(columnKeys.map((columnName) => rowData[columnName]));
                dataRow.eachCell((cell) => {
                    applyBorderStyle(cell);
                    cell.font = {
                        bold: false,
                    };
                });
            });

            setColumnWidths(worksheet, tableData, columnKeys);
            await exportExcelFile(workbook, tableName);
        }
    }
    loading.remove();
}

function setColumnWidths(worksheet, tableRows, columnKeys) {
    let maxWidths = new Array(columnKeys.length).fill(0);
    tableRows.forEach(row => {
        columnKeys.forEach((key, index) => {
            const length = row[key] ? row[key].toString().length : 0;
            if (length > maxWidths[index]) {
                maxWidths[index] = length;
            }
        });
    });
    columnKeys.forEach((_, index) => {
        worksheet.getColumn(index + 1).width = maxWidths[index] + 2;
    });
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

        if (!searchState[tableId]) {
            initializeSearchState(tableId, tableElem.querySelectorAll('thead th').length);
        }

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

index();
