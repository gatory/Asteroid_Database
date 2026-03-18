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

// // Fetches data from the demotable and displays it.
// async function fetchAndDisplayUsers() {
//     const tableElement = document.getElementById('demotable');
//     const tableBody = tableElement.querySelector('tbody');

//     const response = await fetch('/demotable', {
//         method: 'GET'
//     });

//     const responseData = await response.json();
//     const demotableContent = responseData.data;

//     // Always clear old, already fetched data before new fetching process.
//     if (tableBody) {
//         tableBody.innerHTML = '';
//     }

//     demotableContent.forEach(user => {
//         const row = tableBody.insertRow();
//         user.forEach((field, index) => {
//             const cell = row.insertCell(index);
//             cell.textContent = field;
//         });
//     });
// }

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
async function resetDemotable() {
    const response = await fetch("/initiate-demotable", {
        method: 'POST'
    });
    const responseData = await response.json();

    if (responseData.success) {
        const messageElement = document.getElementById('resetResultMsg');
        messageElement.textContent = "demotable initiated successfully!";
        fetchTableData();
    } else {
        alert("Error initiating table!");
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

// Inserts new records into the demotable.
async function insertDemotable(event) {
    event.preventDefault();

    const idValue = document.getElementById('insertId').value;
    const nameValue = document.getElementById('insertName').value;

    const response = await fetch('/insert-demotable', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            id: idValue,
            name: nameValue
        })
    });

    const responseData = await response.json();
    const messageElement = document.getElementById('insertResultMsg');

    if (responseData.success) {
        messageElement.textContent = "Data inserted successfully!";
        fetchTableData();
    } else {
        messageElement.textContent = "Error inserting data!";
    }
}

// Updates names in the demotable.
async function updateNameDemotable(event) {
    event.preventDefault();

    const oldNameValue = document.getElementById('updateOldName').value;
    const newNameValue = document.getElementById('updateNewName').value;

    const response = await fetch('/update-name-demotable', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            oldName: oldNameValue,
            newName: newNameValue
        })
    });

    const responseData = await response.json();
    const messageElement = document.getElementById('updateNameResultMsg');

    if (responseData.success) {
        messageElement.textContent = "Name updated successfully!";
        fetchTableData();
    } else {
        messageElement.textContent = "Error updating name!";
    }
}

// Counts rows in the demotable.
// Modify the function accordingly if using different aggregate functions or procedures.
async function countDemotable() {
    const response = await fetch("/count-demotable", {
        method: 'GET'
    });

    const responseData = await response.json();
    const messageElement = document.getElementById('countResultMsg');

    if (responseData.success) {
        const tupleCount = responseData.count;
        messageElement.textContent = `The number of tuples in demotable: ${tupleCount}`;
    } else {
        alert("Error in count demotable!");
    }
}


// ---------------------------------------------------------------
// Initializes the webpage functionalities.
// Add or remove event listeners based on the desired functionalities.
window.onload = function() {
    checkDbConnection();
    fetchTableData();
    document.getElementById("resetDemotable").addEventListener("click", resetDemotable);
    document.getElementById("insertDemotable").addEventListener("submit", insertDemotable);
    document.getElementById("updataNameDemotable").addEventListener("submit", updateNameDemotable);
    document.getElementById("countDemotable").addEventListener("click", countDemotable);

    document.getElementById("insertLaunchPadTable").addEventListener("submit", insertLaunchPadTable);
};

// General function to refresh the displayed table data. 
// You can invoke this after any table-modifying operation to keep consistency.
function fetchTableData() {
    fetchAndDisplay("demoTable", "/demotable");

    fetchAndDisplay("launchPadTable", "/launch-pad-table");
    fetchAndDisplay("organizationFundingTable", "/organization-funding-table");
    fetchAndDisplay("organizationTable", "/organization-table");
    fetchAndDisplay("orbitalSpaceTable", "/orbital-space-table");
    fetchAndDisplay("debrisFieldRelativeSizeTable", "/debris-field-relative-size-table");
    fetchAndDisplay("debrisFieldTable", "/debris-field-table");
    fetchAndDisplay("scientistTable", "/scientist-table");
    fetchAndDisplay("groundSensorsTable", "/ground-sensors-table");
    fetchAndDisplay("rocketTeamTable", "/rocket-team-table");
    fetchAndDisplay("rocketTable", "/rocket-table");
    fetchAndDisplay("activeSatelliteTable", "/active-satellite-table");
    fetchAndDisplay("debrisTable", "/debris-table");
    fetchAndDisplay("maintenanceRecordTable", "/maintenance-record-table")
    fetchAndDisplay("analyzeTable", "/analyze-table")
    fetchAndDisplay("monitorActiveSatelliteTable", "/monitor-active-satellite-table")
    fetchAndDisplay("monitorDebrisTable", "/monitor-debris-table")
}
