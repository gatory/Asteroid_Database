/*
 * These functions below are for various webpage functionalities. 
 * Each function serves to process data on the frontend:
 *      - Before sending requests to the backend.
 *      - After receiving responses from the backend.
 * 
 * To tailor them to your specific needs,
 * adjust or expand these functions to match both your 
 *   backend endpoints 
 * and 
 *   HTML structure.
 * 
 */

// This function checks the database connection and updates its status on the frontend.
async function checkDbConnection() {
    const statusElem = document.getElementById('dbStatus');
    const loadingGifElem = document.getElementById('loadingGif');

    const response = await fetch('/check-db-connection', {
        method: "GET"
    });

    // Hide the loading GIF once the response is received.
    loadingGifElem.style.display = 'none';
    // Display the statusElem's text in the placeholder.
    statusElem.style.display = 'inline';

    response.text()
    .then((text) => {
        statusElem.textContent = text;
    })
    .catch((error) => {
        statusElem.textContent = 'connection timed out';  // Adjust error handling if required.
    });
}

// Fetches data from the table with tableID and displays it.
async function fetchAndDisplay(tableID, endpoint) {
    const tableElement = document.getElementById(tableID);
    const tableBody = tableElement.querySelector('tbody');

    const response = await fetch(endpoint, {
        method: 'GET'
    });

    const data = await response.json();
    const tableContent = data.data;

    // Always clear old, already fetched data before new fetching process.
    if (tableBody) {
        tableBody.innerHTML = '';
    }

    tableContent.forEach(user => {
        const row = tableBody.insertRow();
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;
        });
    });
}

// This function resets or initializes the demotable.
async function resetDemotables(event) {
    event.preventDefault();
    const messageElement = document.getElementById('resetResultMsg');
    messageElement.textContent = "Resetting database... please wait.";

    try {
        const response = await fetch("/initiate-demotables", {
            method: 'POST'
        });
        const responseData = await response.json();

        if (responseData.success) {
            messageElement.textContent = "Demotables initiated successfully!";
            // Refresh the tables to show the newly inserted data
            fetchTableData();
        } else {
            messageElement.textContent = "Error initiating tables! Check server logs for details.";
        }
    } catch (error) {
        console.error('Error during table reset:', error);
        messageElement.textContent = 'An error occurred during reset. Check the browser console for details.';
    }
}

// Inserts new Maintenance into the maintenanceRecordTable.
async function insertMaintenanceRecordTable(event) {
    event.preventDefault();

    const technicianNameValue = document.getElementById('insertMaintenanceRecordTechnicianName').value;
    const repairTypeValue = document.getElementById('insertMaintenanceRecordRepairType').value;
    const repairDateValue = document.getElementById('insertMaintenanceRecordRepairDate').value;
    const activeSatelliteIDValue = document.getElementById('insertMaintenanceRecordActiveSatelliteID').value;
    const recordNumberValue = document.getElementById('insertMaintenanceRecordNumber').value;

    const response = await fetch('/insert-maintenance-record-table', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            technicianName: technicianNameValue,
            repairType: repairTypeValue,
            repairDate: repairDateValue,
            activeSatelliteID: activeSatelliteIDValue,
            recordNumber: recordNumberValue
        })
    });

    const responseData = await response.json();
    const messageElement = document.getElementById('insertMaintenanceRecordTableMsg');

    if (responseData.success) {
        messageElement.textContent = responseData.message;
        messageElement.style.color = "green";
        fetchTableData();
    } else {
        messageElement.textContent = responseData.message;
        messageElement.style.color = "red";
    }
}

// Inserts new LaunchPad into the LaunchPadTable.
async function insertLaunchPadTable(event) {
    event.preventDefault();

    const locationValue = document.getElementById('insertLaunchPadLocation').value;
    const agencyValue = document.getElementById('insertLaunchPadAgency').value;
    const nameValue = document.getElementById('insertLaunchPadName').value;
    const dateValue = document.getElementById('insertLaunchPadDate').value;

    const response = await fetch('/insert-launch-pad-table', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            location: locationValue,
            agency: agencyValue,
            name: nameValue,
            date: dateValue
        })
    });

    const responseData = await response.json();
    const messageElement = document.getElementById('insertLaunchPadTableMsg');

    if (responseData.success) {
        messageElement.textContent = "New Launch Pad inserted successfully!";
        fetchTableData();
    } else {
        messageElement.textContent = "Error inserting Launch Pad!";
    }
}

async function fetchAndDisplayRocketTable() {
    const tableElement = document.getElementById('rocketTable');
    const tableBody = tableElement.querySelector('tbody');

    const response = await fetch('/rocket-table', {
        method: 'GET'
    });

    const data = await response.json();
    const tableContent = data.data;

    // Always clear old, already fetched data before new fetching process.
    if (tableBody) {
        tableBody.innerHTML = '';
    }

    const attributes = ["", "weight", "name", "launchDate", "launchPadLocation"]

    tableContent.forEach(user => {
        const row = tableBody.insertRow();
        let rocketID;
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;

            if(index == 0) {
                rocketID = field
            } else if (index >= 0) {
                cell.contentEditable = true;
                const oldvalue = field;
                 setChangeListener(cell, async function(event) {
                    await updateRocket(event, rocketID, attributes[index], cell, oldvalue);
                });
            }
        });
    });
}

function setChangeListener (cell, listener) {
    cell.addEventListener("blur", listener);
}

async function updateRocket(event, id, attributeName, cell, oldvalue) {
    event.preventDefault();

    if (cell.textContent === oldvalue) {
        return;
    }
   
    const response = await fetch('/update-rocket-table', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: id,
            attributeName: attributeName,
            newValue: cell.textContent,
        })
    });

    const data = await response.json();
    const messageElement = document.getElementById('updateRocketResultMsg');

    if (data.success) {
        messageElement.textContent = `${attributeName} updated successfully!`;
        fetchTableData();
    } else {
        messageElement.textContent = `Error updating ${attributeName}!`;
        cell.textContent = oldvalue;
    }
}

async function updateRocketRow(event) {
    event.preventDefault();

    const rocketID = document.getElementById("update-rocketID").value;
    const weight = document.getElementById("update-weight");
    const name = document.getElementById("update-name");
    const launchDate = document.getElementById("update-launchDate");
    const launchPadLocation = document.getElementById("update-launchPadLocation");

    const response = await fetch('/update-rocket-table-row', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            rocketID: rocketID,
            weight: weight ? weight.value : null,
            name: name ? name.value : null,
            launchDate: launchDate ? launchDate.value : null,
            launchPadLocation: launchPadLocation ? launchPadLocation.value : null,
        })
    });

    const data = await response.json();
    const messageElement = document.getElementById('updateRocketResultMsg');

    if (data.success) {
        messageElement.textContent = `Rocket ${rocketID} updated successfully!`;
        fetchTableData();
    } else {
        messageElement.textContent = `Error updating Rocket ${rocketID}!`;
    }
}

// Fetches data from the table with tableID and displays it.
async function fetchAndDisplayActiveSatellite() {
    const tableElement = document.getElementById('activeSatelliteTable');
    const tableBody = tableElement.querySelector('tbody');

    const response = await fetch('/active-satellite-table', {
        method: 'GET'
    });

    const data = await response.json();
    const tableContent = data.data;

    // Always clear old, already fetched data before new fetching process.
    if (tableBody) {
        tableBody.innerHTML = '';
    }

    tableContent.forEach(user => {
        const row = tableBody.insertRow();
        row.id = "active-satellite-row";
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;
        });
    });

    addOptionsToSelection();
}

function addOptionsToSelection() {
  const selectIDs = [
    'selection-id-values',
    'selection-composition-values',
    'selection-satellite-size-values',
    'selection-weight-values',
    'selection-fuel-level-values',
    'selection-operational-status-values',
    'selection-purpose-values',
    'selection-cost-values',
    'selection-rocket-id-values',
    'selection-org-name-values',
    'selection-orbital-space-id-values'
  ]

  for (let i = 0; i < selectIDs.length; i++) {
    createSelectOptions(getColumn(i), selectIDs[i]);
  }
}

function createSelectOptions(options, selectionID) {
    const filtered = [... new Set(options.filter((element) => element != undefined))];
    const select = document.getElementById(selectionID);

    for (const element of filtered) {
        let option = document.createElement('option');
        option.setAttribute('value', element);
        option.appendChild(document.createTextNode(element));
        select.appendChild(option);
    }
}

// https://stackoverflow.com/questions/18486662/retrieving-column-from-html-table
function getColumn(column) {
    let rows = document.getElementById('activeSatelliteTable').getElementsByTagName('tr');

    return [].slice.call(rows).map(function(tr) {
        const cells = tr.getElementsByTagName('td');
        if (cells.length == 0) { return; }
        return cells[column].textContent;
    });
}

let selectionBinds = {};
let bindCounter = 1;

function addOr(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    if (text == null || text === "") {
        predicate.textContent = "OR"
        predicate.dataset.sql = "OR"
    } else {
        predicate.textContent = text + " OR"
        predicate.dataset.sql = sqlText + " OR"
    }
}

function addAnd(event) {
    event.preventDefault();
    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    if (text == null || text === "") {
        predicate.textContent = "AND"
        predicate.dataset.sql = "AND"
    } else {
        predicate.textContent = text + " AND"
        predicate.dataset.sql = sqlText + " AND"
    }
}

function clear(event) {
    event.preventDefault();
    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    if (text == null || text === "") {
       return
    } else {
        predicate.textContent = "";
        predicate.dataset.sql = "";
        selectionBinds = {};
        bindCounter = 1;
    }
}

function addID(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-id-op").value;
    const value = document.getElementById("selection-id-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `ID ${operator} :${bindKey}`;
    const displayClause = `ID ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addComposition(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-composition-op").value;
    const value = document.getElementById("selection-composition-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `composition ${operator} :${bindKey}`;
    const displayClause = `composition ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addSatelliteSize(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-satellite-size-op").value;
    const value = document.getElementById("selection-satellite-size-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `satellite_size ${operator} :${bindKey}`;
    const displayClause = `satellite_size ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addWeight(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-weight-op").value;
    const value = document.getElementById("selection-weight-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `weight ${operator} :${bindKey}`;
    const displayClause = `weight ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addFuelLevel(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-fuel-level-op").value;
    const value = document.getElementById("selection-fuel-level-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `fuelLevel ${operator} :${bindKey}`;
    const displayClause = `fuelLevel ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addOperationalStatus(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-operational-status-op").value;
    const value = document.getElementById("selection-operational-status-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `operationalStatus ${operator} :${bindKey}`;
    const displayClause = `operationalStatus ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addPurpose(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-purpose-op").value;
    const value = document.getElementById("selection-purpose-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `purpose ${operator} :${bindKey}`;
    const displayClause = `purpose ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addCost(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-cost-op").value;
    const value = document.getElementById("selection-cost-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `cost ${operator} :${bindKey}`;
    const displayClause = `cost ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addRocketID(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-rocket-id-op").value;
    const value = document.getElementById("selection-rocket-id-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `rocketID ${operator} :${bindKey}`;
    const displayClause = `rocketID ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addOrganizationName(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-org-name-op").value;
    const value = document.getElementById("selection-org-name-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `organizationName ${operator} :${bindKey}`;
    const displayClause = `organizationName ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

function addOrbitalSpaceID(event) {
    event.preventDefault();

    const predicate = document.getElementById("selection-predicate");
    let text = predicate.textContent;
    let sqlText = predicate.dataset.sql || "";

    const operator = document.getElementById("selection-orbital-space-id-op").value;
    const value = document.getElementById("selection-orbital-space-id-values").value

    const bindKey = `val${bindCounter++}`;
    selectionBinds[bindKey] = value;
    const clause = `orbitalSpaceID ${operator} :${bindKey}`;
    const displayClause = `orbitalSpaceID ${operator} '${value}'`;

    if (text == null || text === "") {
        predicate.textContent = displayClause;
        predicate.dataset.sql = clause;
    } else {
        predicate.textContent = text + " " + displayClause;
        predicate.dataset.sql = sqlText + " " + clause;
    }
}

async function selectFromActiveSatellite(event) {
    event.preventDefault();

    const predicateElement = document.getElementById("selection-predicate");
    const predicateText = predicateElement.textContent;
    const predicate = predicateElement.dataset.sql;

    if (!predicateText) {
        return;
    }

    const res = await fetch('/select-from-active-satellite-table', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            predicate: predicate,
            binds: selectionBinds
        })
    });

    const data = await res.json();
    const messageElement = document.getElementById('selectionMessage');
    
    if (data.success) {
       displaySelectionResult(data.data, predicateText);
    } else {
        messageElement.textContent = `Could not select Active Satellite`;
    }
}

function displaySelectionResult(data, predicate) {
    const tableDiv = document.getElementById('selectionResult');

    if (tableDiv) {
        tableDiv.innerHTML = '';
    }

    tableDiv.textContent = `All active satellites that have ${predicate}`

    const table = document.createElement('table');
    table.setAttribute('border', 1);
    const tHead = document.createElement('thead');

    const headers = [
        'ID',
        'Composition',
        'Satellite Size',
        'Weight',
        'Fuel Level', 
        'Operational Status', 
        'Purpose',
        'Cost',
        'Rocket ID',
        'Organization Name',
        'Orbital Space ID'
    ];

    const tr = document.createElement('tr');

    for (const header of headers) {
        const th = document.createElement('th');
        th.textContent = header;
        tr.appendChild(th);
    }

    tHead.appendChild(tr);
    table.appendChild(tHead);

    const tableContent = data;

    const tbody = document.createElement('tbody');

    tableContent.forEach(user => {
        const row = tbody.insertRow();
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;
        });
    });

    table.appendChild(tbody);
    tableDiv.appendChild(table);
}

async function deleteDebris(event) {
    event.preventDefault();

    const debrisID = document.getElementById('deleteDebrisId').value;
    
    const response = await fetch('/delete-debris-table', {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: debrisID
        })
    });
    
    const data = await response.json();
    const messageElement = document.getElementById('deleteDebrisResultMsg');

    if (data.success) {
        messageElement.textContent = `Debris ${debrisID} deleted successfully!`;
        fetchTableData();
    } else {
        messageElement.textContent = `Error deleting Debris ${debrisID}!`;
    }
}

let orderedProjectionAttributes = [];

function updateProjectionOrder(event) {
    const val = event.target.value;
    if (event.target.checked) {
        orderedProjectionAttributes.push(val);
    } else {
        orderedProjectionAttributes = orderedProjectionAttributes.filter(attr => attr !== val);
    }
}

async function fetchProjectedMaintenanceRecordFromDb(event) {
    event.preventDefault();

    if (orderedProjectionAttributes.length === 0) {
        document.getElementById('projectionMaintenanceRecordResultMsg').textContent = "Please select at least one attribute to project.";
        return;
    }
    
    let query = orderedProjectionAttributes.join(', ');
    
    // Process each attribute: split by comma, remove all spaces, and lowercase the first letter
    query = query.split(',').map(attr => {
        let noSpace = attr.replace(/\s+/g, '');
        return noSpace ? noSpace.charAt(0).toLowerCase() + noSpace.slice(1) : '';
    }).filter(Boolean).join(', ');

    const response = await fetch(`/projection-maintenance-record?query=${encodeURIComponent(query)}`, {
        method: 'GET'
    });

    const data = await response.json();
    const messageElement = document.getElementById('projectionMaintenanceRecordResultMsg');

    if (data.success) {
        messageElement.textContent = `Projection successful!`;
        
        displayProjectedMaintenanceRecord(event, data.data);
    } else {
        messageElement.textContent = `Error projecting Maintenance Record!`;
    }
}

function displayProjectedMaintenanceRecord(event, data) {
    event.preventDefault();

    const resultSection = document.getElementById('projectionMaintenanceRecordResult');
    resultSection.innerHTML = '';

    const table = document.createElement('table');

    table.style.border = '1px solid black';
    
    const thead = document.createElement('thead');
    const tbody = document.createElement('tbody');

    const headerRow = document.createElement('tr');
    // Assuming the first row of data contains the column names for projection.
    data[0].forEach(columnName => {
        const th = document.createElement('th');
        th.textContent = columnName;
        th.style.border = '1px solid black';
        headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);

    // Populate the table body with the projected data.
    for (let i = 1; i < data.length; i++) {
        const row = document.createElement('tr');
        data[i].forEach(cellData => {
            const td = document.createElement('td');
            td.textContent = cellData;
            td.style.border = '1px solid black';
            row.appendChild(td);
        });
        tbody.appendChild(row);
    }

    table.appendChild(thead);
    table.appendChild(tbody);
    resultSection.appendChild(table);
}

async function fetchWellMonitoredDebris(event) {
    event.preventDefault();

    const response = await fetch('/get-well-monitored-debris', {
        method: 'GET'
    });

    const data = await response.json();
    const messageElement = document.getElementById('wellMonitoredDebrisResultMsg');

    if (data.success) {
        messageElement.textContent = `Well-monitored debris fetched successfully!`;
        console.log(data.data);
        displayWellMonitoredDebris(event, data.data);
    } else {
        messageElement.textContent = `Error fetching well-monitored debris!`;
    }

    return data.data;
};

function displayWellMonitoredDebris(event, debrisList) {
    event.preventDefault();

    const resultElement = document.getElementById('showAllWellMonitoredTable');
    let table = document.createElement('table');
    table.style.border = '1px solid black';
    table.style.borderCollapse = 'collapse';

    let headerRow = table.insertRow();
    let th1 = document.createElement('th');
    th1.textContent = "Debris ID";
    th1.style.border = '1px solid black';
    headerRow.appendChild(th1);

    let th2 = document.createElement('th');
    th2.textContent = "Sensor Count";
    th2.style.border = '1px solid black';
    headerRow.appendChild(th2);

    debrisList.forEach(debris => {
        let row = table.insertRow();
        let td1 = row.insertCell();
        td1.textContent = debris[0];
        td1.style.border = '1px solid black';
        
        let td2 = row.insertCell();
        td2.textContent = debris[1];
        td2.style.border = '1px solid black';
    });

    resultElement.innerHTML = '';
    resultElement.appendChild(table);
};

async function aggregateDebrisFieldRadius(event) {
    event.preventDefault();

    const type = document.getElementById('aggregation-selection').value;

    const res = await fetch('/group-by-debris-field', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            type: type
        })
    });

    const data = await res.json();
    const messageElement = document.getElementById('debrisFieldAggreationResult');

    if (data.success) {
        messageElement.textContent = `The ${type.toLowerCase()} radius by date:`;
        displayDebrisFieldAggretaion(data.data, type);
    } else {
        messageElement.textContent = `Could not find the ${type.toLowerCase()} radius`;
    }
}

function displayDebrisFieldAggretaion(data, type) {
    const tableDiv = document.getElementById('debrisFieldAggreationTable');

    if (tableDiv) {
        tableDiv.innerHTML = '';
    }
    
    const table = document.createElement('table');
    table.setAttribute('border', 1);
    const tHead = document.createElement('thead');

    const headers = [
        'Discovery Date',
        `${type} Radius`
    ];

    const tr = document.createElement('tr');

    for (const header of headers) {
        const th = document.createElement('th');
        th.textContent = header;
        tr.appendChild(th);
    }

    tHead.appendChild(tr);
    table.appendChild(tHead);

    const tableContent = data;

    console.log(data);

    const tbody = document.createElement('tbody');

    tableContent.forEach(user => {
        const row = tbody.insertRow();
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;
        });
    });

    table.appendChild(tbody);
    tableDiv.appendChild(table);
}

async function findLargeOrbitalSpaces(event) {
    event.preventDefault();

    const res = await fetch('/find-large-orbital-spaces', {
        method: 'GET'
    });

    const data = await res.json();
    const messageElement = document.getElementById("largeOrbitalSpacesResultMsg")

    if(data.success) {
        displayLargeOrbitalSpaces(data.data);
    } else {
        messageElement.textContent = "Could not find large orbital spaces."
    }
}

function displayLargeOrbitalSpaces(data) {
    const tableDiv = document.getElementById('largeOrbitalSpacesTable');

    if (tableDiv) {
        tableDiv.innerHTML = '';
    }

    tableDiv.textContent = `Altidutes with Large Orbital Spaces`

    const table = document.createElement('table');
    table.setAttribute('border', 1);
    const tHead = document.createElement('thead');

    const headers = [
        'Altitude',
        'Average Area'
    ];

    const tr = document.createElement('tr');

    for (const header of headers) {
        const th = document.createElement('th');
        th.textContent = header;
        tr.appendChild(th);
    }

    tHead.appendChild(tr);
    table.appendChild(tHead);

    const tableContent = data;

    const tbody = document.createElement('tbody');

    tableContent.forEach(user => {
        const row = tbody.insertRow();
        user.forEach((field, index) => {
            const cell = row.insertCell(index);
            cell.textContent = field;
        });
    });

    table.appendChild(tbody);
    tableDiv.appendChild(table);
}

async function fetchSuperScientists(event) {
    event.preventDefault();

    const response = await fetch('/get-super-scientists', {
        method: 'GET'
    });

    const data = await response.json();
    const messageElement = document.getElementById('superScientistsResultMsg');

    if (data.success) {
        messageElement.textContent = `Super scientists fetched successfully!`;
        console.log(data.data);
        displaySuperScientists(event, data.data);
    } else {
        messageElement.textContent = `Error fetching super scientists!`;
    }

    return data.data;
}

function displaySuperScientists(event, scientistList) {
    event.preventDefault();

    const resultElement = document.getElementById('showAllSuperScientistsTable');
    let table = document.createElement('table');
    table.style.border = '1px solid black';
    table.style.borderCollapse = 'collapse';

    let headerRow = table.insertRow();
    let th1 = document.createElement('th');
    th1.textContent = "Scientist ID";
    th1.style.border = '1px solid black';
    headerRow.appendChild(th1);

    let th2 = document.createElement('th');
    th2.textContent = "Name";
    th2.style.border = '1px solid black';
    headerRow.appendChild(th2);

    scientistList.forEach(scientist => {
        let row = table.insertRow();
        let td1 = row.insertCell();
        td1.textContent = scientist[0];
        td1.style.border = '1px solid black';

        let td2 = row.insertCell();
        td2.textContent = scientist[1];
        td2.style.border = '1px solid black';
    });

    resultElement.innerHTML = '';
    resultElement.appendChild(table);
}

async function fetchRocketsByAgency(event) {
    event.preventDefault();

    const agency = document.getElementById('joinRocketLaunchPadAgency').value;
    const tableDiv = document.getElementById('joinResult');

    const response = await fetch('/join-rockets-by-agency', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ agency: agency })
    });

    const data = await response.json();
    const messageElement = document.getElementById('joinRocketLaunchPadMsg');

    if (data.success) {
        messageElement.textContent = `All rockets launched by ${agency}:`;
        displayRocketsByAgency(data.data, agency);
    } else {
        messageElement.textContent = `Error: Could not find rockets for agency ${agency}`;
        tableDiv.innerHTML = '';
    }
}

function displayRocketsByAgency(data, agency) {
    const tableDiv = document.getElementById('joinResult');
    tableDiv.innerHTML = '';

    if (data.length === 0) {
        tableDiv.innerHTML = `<p>No rockets found by ${agency}.</p>`
        return;
    }

    const table = document.createElement('table');
    table.setAttribute('border', 1);

    const tHead = document.createElement('tHead');
    const header = document.createElement('tr');

    const headers = ['ID', 'Weight', 'Name', 'Launch Date', 'Launch Pad Location'];

    headers.forEach(h => {
        const th = document.createElement('th');
        th.textContent = h;
        header.appendChild(th);
    });

    tHead.appendChild(header);
    table.appendChild(tHead);

    const tBody = document.createElement('tBody');

    data.forEach(rocket => {
        const row = tBody.insertRow();
        rocket.forEach(attribute => {
            const cell = row.insertCell();
            cell.textContent = attribute;
       }); 
    });

    table.appendChild(tBody);

    tableDiv.appendChild(table);
}

// ---------------------------------------------------------------
// Initializes the webpage functionalities.
// Add or remove event listeners based on the desired functionalities.
window.onload = function() {
    checkDbConnection();
    fetchTableData();
    document.getElementById("resetButton").addEventListener("click", resetDemotables);

    document.getElementById("insertMaintenanceRecordTable").addEventListener("submit", insertMaintenanceRecordTable);
    // document.getElementById("insertLaunchPadTable").addEventListener("submit", insertLaunchPadTable);

    document.getElementById("updateRocketTable").addEventListener("submit", updateRocketRow);

    document.getElementById("or-button").addEventListener("click", addOr);
    document.getElementById("and-button").addEventListener("click", addAnd);
    document.getElementById("clear-clause").addEventListener("click", clear);

    document.getElementById("add-id-to-predicate").addEventListener("click", addID);
    document.getElementById("add-composition-to-predicate").addEventListener("click", addComposition);
    document.getElementById("add-satellite-size-to-predicate").addEventListener("click", addSatelliteSize);
    document.getElementById("add-weight-to-predicate").addEventListener("click", addWeight);
    document.getElementById("add-fuel-level-to-predicate").addEventListener("click", addFuelLevel);
    document.getElementById("add-operational-status-to-predicate").addEventListener("click", addOperationalStatus);
    document.getElementById("add-purpose-to-predicate").addEventListener("click", addPurpose);
    document.getElementById("add-cost-to-predicate").addEventListener("click", addCost);
    document.getElementById("add-rocket-id-to-predicate").addEventListener("click", addRocketID);
    document.getElementById("add-org-name-to-predicate").addEventListener("click", addOrganizationName);
    document.getElementById("add-orbital-space-id-to-predicate").addEventListener("click", addOrbitalSpaceID);
    
    document.getElementById("selectFromActiveSatellite").addEventListener("submit", selectFromActiveSatellite);
    document.getElementById("deleteDebrisForm").addEventListener("submit", deleteDebris);
    document.getElementById("projectionMaintenanceRecordForm").addEventListener("submit", fetchProjectedMaintenanceRecordFromDb);
    document.querySelectorAll('input[name="projectionAttribute"]').forEach(checkbox => {
        checkbox.addEventListener('change', updateProjectionOrder);
    });
    document.getElementById("showAllWellMonitoredDebrisButton").addEventListener("click", fetchWellMonitoredDebris);
    document.getElementById("aggregate-debris-field").addEventListener("submit", aggregateDebrisFieldRadius);
    document.getElementById("find-large-orbital-spaces").addEventListener("submit", findLargeOrbitalSpaces);
    document.getElementById("showAllSuperScientistsButton").addEventListener("click", fetchSuperScientists);
    document.getElementById("joinRocketLaunchPadTable").addEventListener("submit", fetchRocketsByAgency)
};

// General function to refresh the displayed table data. 
// You can invoke this after any table-modifying operation to keep consistency.
function fetchTableData() {
    fetchAndDisplay("launchPadTable", "/launch-pad-table");
    fetchAndDisplay("organizationFundingTable", "/organization-funding-table");
    fetchAndDisplay("organizationTable", "/organization-table");
    fetchAndDisplay("orbitalSpaceTable", "/orbital-space-table");
    fetchAndDisplay("debrisFieldRelativeSizeTable", "/debris-field-relative-size-table");
    fetchAndDisplay("debrisFieldTable", "/debris-field-table");
    fetchAndDisplay("scientistTable", "/scientist-table");
    fetchAndDisplay("groundSensorsTable", "/ground-sensors-table");
    fetchAndDisplay("rocketTeamTable", "/rocket-team-table");
    fetchAndDisplayRocketTable();

    fetchAndDisplayActiveSatellite();
    fetchAndDisplay("debrisTable", "/debris-table");
    fetchAndDisplay("maintenanceRecordTable", "/maintenance-record-table")
    fetchAndDisplay("analyzeTable", "/analyze-table")
    fetchAndDisplay("monitorActiveSatelliteTable", "/monitor-active-satellite-table")
    fetchAndDisplay("monitorDebrisTable", "/monitor-debris-table")
}
