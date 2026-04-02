const oracledb = require('oracledb');
const loadEnvFile = require('./utils/envUtil');

const envVariables = loadEnvFile('./.env');

// Database configuration setup. Ensure your .env file has the required database credentials.
const dbConfig = {
    user: envVariables.ORACLE_USER,
    password: envVariables.ORACLE_PASS,
    connectString: `${envVariables.ORACLE_HOST}:${envVariables.ORACLE_PORT}/${envVariables.ORACLE_DBNAME}`,
    poolMin: 1,
    poolMax: 3,
    poolIncrement: 1,
    poolTimeout: 60
};

// initialize connection pool
async function initializeConnectionPool() {
    try {
        await oracledb.createPool(dbConfig);
        console.log('Connection pool started');
    } catch (err) {
        console.error('Initialization error: ' + err.message);
    }
}

async function closePoolAndExit() {
    console.log('\nTerminating');
    try {
        await oracledb.getPool().close(10); // 10 seconds grace period for connections to finish
        console.log('Pool closed');
        process.exit(0);
    } catch (err) {
        console.error(err.message);
        process.exit(1);
    }
}

initializeConnectionPool();

process
    .once('SIGTERM', closePoolAndExit)
    .once('SIGINT', closePoolAndExit);


// ----------------------------------------------------------
// Wrapper to manage OracleDB actions, simplifying connection handling.
async function withOracleDB(action) {
    let connection;
    try {
        connection = await oracledb.getConnection(); // Gets a connection from the default pool 
        return await action(connection);
    } catch (err) {
        console.error(err);
        throw err;
    } finally {
        if (connection) {
            try {
                await connection.close();
            } catch (err) {
                console.error(err);
            }
        }
    }
}


// ----------------------------------------------------------
// Core functions for database operations
// Modify these functions, especially the SQL queries, based on your project's requirements and design.
async function testOracleConnection() {
    return await withOracleDB(async (connection) => {
        return true;
    }).catch(() => {
        return false;
    });
}

// re-run the original sql script
async function initiateDemotables() {
    const fs = require('fs');
    const path = require('path');

    const filePath = path.join(__dirname, 'combined.sql');
    const sqlScript = fs.readFileSync(filePath, 'utf-8');

    const statements = sqlScript.split(';').map(stmt => stmt.trim()).filter(stmt => stmt.length > 0);

    return await withOracleDB(async (connection) => {
        for (const statement of statements) {
            try {
                await connection.execute(statement);
            } catch (err) {
                // For DROP statements, we can ignore the "table or view does not exist" error (ORA-00942)
                if (statement.toUpperCase().trim().startsWith('DROP TABLE') && err.errorNum === 942) {
                    continue; // This is expected, so we continue to the next statement.
                }
                console.error(`Error executing statement: ${statement}\n`, err);
                return false;
            }
        }
        await connection.commit(); // Commit the transaction to make sure all INSERTs are saved.
        console.log('Demotables initiated successfully!');
        return true;
    }).catch((err) => {
        console.error("Error in initiateDemotables:", err);
        return false;
    });
}

async function fetchLaunchPadFromDb() {
    return await withOracleDB(async (connection) => {
        const query = `
        SELECT location, agency, name, TO_CHAR(constructionDate, 'YYYY-MM-DD') AS constructionDate
        FROM LaunchPad
        ORDER BY constructionDate DESC
        `;

        const result = await connection.execute(query);
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchOrganizationFundingFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM OrganizationFunding ORDER BY country ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchOrganizationFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Organization ORDER BY name ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchOrbitalSpaceFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM OrbitalSpace ORDER BY name ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchDebrisFieldRelativeSizeFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM debrisFieldRelativeSize ORDER BY radius ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchDebrisFieldFromDb() {
    return await withOracleDB(async (connection) => {
        const query = `
        SELECT name, radius, TO_CHAR(discoveryDate, 'YYYY-MM-DD') AS discoveryDate
        FROM DebrisField
        ORDER BY discoveryDate DESC
        `;

        const result = await connection.execute(query);
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchScientistFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Scientist ORDER BY name ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchGroundSensorsFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM GroundSensors ORDER BY location ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchRocketTeamFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM RocketTeam ORDER BY name ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchRocketFromDb() {
    return await withOracleDB(async (connection) => {
        const query = `
        SELECT ID, weight, name, TO_CHAR(launchDate, 'YYYY-MM-DD') AS launchDate, launchPadLocation
        FROM Rocket
        ORDER BY launchDate DESC
        `;

        const result = await connection.execute(query);
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchActiveSatelliteFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM ActiveSatellite ORDER BY organizationName ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchDebrisFromDb() {
    return await withOracleDB(async (connection) => {
        const query = `
        SELECT ID, composition, debris_size, weight, dangerLevel, TO_CHAR(lastSeen, 'YYYY-MM-DD') AS lastSeen, age, origin, rocketID, debrisFieldName
        FROM Debris
        ORDER BY lastSeen DESC
        `;

        const result = await connection.execute(query);
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchMaintenanceRecordFromDb() {
    return await withOracleDB(async (connection) => {
        const query = `
        SELECT technicianName, repairType, TO_CHAR(repairDate, 'YYYY-MM-DD') AS repairDate, activeSatelliteID, recordNumber
        FROM MaintenanceRecord
        ORDER BY repairDate DESC
        `;

        const result = await connection.execute(query);
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchAnalyzeFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Analyze ORDER BY scientistID ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchMonitorActiveSatelliteFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM MonitorActiveSatellite ORDER BY activeSatelliteID ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchMonitorDebrisFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM MonitorDebris ORDER BY debrisID ASC');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

// Has already used bindings initially to prevent SQL injections
async function insertLaunchPadTable(location, agency, name, date) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `INSERT INTO LaunchPad (location, agency, name, constructionDate) VALUES (:location, :agency, :name, TO_DATE(:constructionDate, 'YYYY-MM-DD'))`,
            [location, agency, name, date],
            { autoCommit: true }
        );

        return result.rowsAffected && result.rowsAffected > 0;
    }).catch(() => {
        return false;
    });
}

// Has already used bindings initially to prevent SQL injections
async function insertMaintenanceRecordTable(technicianName, repairType, repairDate, activeSatelliteID, recordNumber) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `INSERT INTO MaintenanceRecord (technicianName, repairType, repairDate, activeSatelliteID, recordNumber) VALUES (:technicianName, :repairType, TO_DATE(:repairDate, 'YYYY-MM-DD'), :activeSatelliteID, :recordNumber)`,
            [technicianName, repairType, repairDate, activeSatelliteID, recordNumber],
            { autoCommit: true }
        );

        return { success: true };
    }).catch((err) => {
        // Duplicate Primary Key Error
        if (err.errorNum === 1) {
            return { success: false, message: "Each Satellite Maintenance Record must have a unique record number. Please try again!"};
        }

        // Unregistered Active Satellite ID Error
        if (err.errorNum === 2291) {
            return { success: false, message: "The Active Satellite ID you've entered has not been registered. Please try again!"};
        }

        // Date Formatting Errors
        if (err.errorNum === 1861 || err.errorNum === 1843 || err.errorNum === 1847 || err.errorNum === 1830 || err.errorNum === 1839) {
            return { success: false, message: "The date you've entered is not properly formatted (YYY-MM-DD). Please try again!"};
        }

        // Character Limit Error
        if (err.errorNum === 12899) {
            return { success: false, message: "One of the fields inputs have exceeded the character limit. Please try again!"};
        }

        // Invalid Number Error
        if (err.errorNum === 1722) {
            return { success: false, message: "Invalid number input. Please try again!"};
        }

        // Null Input Error
        if (err.errorNum === 1400) {
            return { success: false, message: "Missing field input. Please try again!"};
        }

        // General Error
        return { success: false, message: "An unexpected error has occurred."};
    });
}

// for this one, instead of positional binds, we use name bindings which require the value being
// passed in to be an object type
async function updateRocketRow(rocketID, attributes) {
    const allowedAttributes = ['weight', 'name', 'launchDate', 'launchPadLocation'];
    let update = 'UPDATE Rocket SET ';
    let values = {};
    let attrs = [];

    for (const [key, value] of Object.entries(attributes)) {
        if (value !== null && allowedAttributes.includes(key)) {
            if (key === 'launchDate') {
                attrs.push(`${key}=TO_DATE(:${key}, 'YYYY-MM-DD')`);
            } else {
                attrs.push(`${key}=:${key}`);
            }

            values[key] = value;
        }
    }

    // If no valid attributes were provided to update, we can exit early.
    if (attrs.length === 0) return {success: false, message: "No Rocket ID provided. Please try again!"};

    update += attrs.join(", ");
    update += ` where ID=:rocketID`

    values.rocketID = rocketID;

    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            update, values, { autoCommit: true } // 'values' is now an object, matching the named binds
           );

           if (rocketID === "") {
            return { success: false, message: `No Rocket ID provided. Please try again!`};
           }

           if (result.rowsAffected === 0) {
            return { success: false, message: `Rocket ID ${rocketID} not found. Please try again!`};
           }

        return { success: true };
    }).catch((err) => {
        // Unregistered Active Satellite ID Error
        if (err.errorNum === 2291) {
            return { success: false, message: "The Name and/or Launch Pad Location you've entered has not been registered. Please try again!"};
        }

        // Date Formatting Errors
        if (err.errorNum === 1861 || err.errorNum === 1843 || err.errorNum === 1847 || err.errorNum === 1830 || err.errorNum === 1839) {
            return { success: false, message: "The date you've entered is not properly formatted (YYY-MM-DD). Please try again!"};
        }

        // Character Limit Error
        if (err.errorNum === 12899) {
            return { success: false, message: "One of the fields inputs have exceeded the character limit. Please try again!"};
        }

        // Invalid Number Error
        if (err.errorNum === 1722) {
            return { success: false, message: "Invalid ID input. ID must be a number. Please try again!"};
        }

        // General Error
        return { success: false, message: "An unexpected error has occurred."};
    })
}

// Has already used bindings initially to prevent SQL injections
async function deleteDebris(debrisID) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
           `DELETE FROM Debris WHERE ID=:debrisID`, [debrisID], { autoCommit: true }
        );

        if (debrisID === '') {
            return { success: false, message: "Missing field input. Please try again!"};
        }
        
        if (result.rowsAffected === 0) {
            return { success: false, message: "The Debris ID you've entered has not been registered. Please try again!"};
        }

        return {success: true, message: `Debris ID ${debrisID} successfully deleted!`};
    }).catch((err) => {
        // Invalid Number Error
        if (err.errorNum === 1722) {
            return { success: false, message: "Invalid ID input. ID must be a number. Please try again!"};
        }

        // General Error
        return { success: false, message: "An unexpected error has occurred."};
    })
}


async function selectFromActiveSatellite(predicate, binds = {}) {
    if (!predicate || predicate.trim() === "") {
        return { success: false, message: "No conditions were added. Please select at least one condition." }
    }

    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT * FROM ActiveSatellite WHERE ${predicate}`,
            binds
        )

        if (result.rows.length > 0) {
            return { success: true, data: result.rows, message: `Success! Found ${result.rows.length} satellite(s)!`};
        } else {
            return { success: false, data: result.rows, message: `No satellites found matching your query.`}
        }
    }).catch((err) => {
        // Invalid Query
        if (err.errorNum === 920) {
            return { success: false, message: "Invalid query. Please ensure each condition is seperated with an AND or a OR operator."};
        }

        if (err.errorNum === 936) {
            return { success: false, message: "Invalid query. Please ensure your query starts with a condition instead of an AND or a OR operator."};
        }

        if (err.errorNum === 933) {
            return { success: false, message: "Invalid query. Please ensure your query conditions are separated by an AND or a OR operator, and that it ends with a condition instead of an AND or a OR operator."};
        }

        // General Error
        return { success: false, message: "An unexpected error has occurred."};
    })
}

// added initial check for attribute name since we can only bind literal data value and not column names,
// so we have to construct the query string with the attribute name directly
async function getProjectedMaintenanceRecord(query) {
    const allowedColumns = ['technicianName', 'repairType', 'repairDate', 'activeSatelliteID', 'recordNumber'];
    
    if (!query) return null;

    const columnsToProject = query.split(',').map(col => col.trim()).filter(Boolean);
    for (const col of columnsToProject) {
        if (!allowedColumns.includes(col)) {
            console.error(`Invalid projection column detected: ${col}`);
            return null;
        }
    }

    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT ${columnsToProject.join(', ')} FROM MaintenanceRecord`
        );
        const headers = result.metaData.map(col => col.name);
        return [headers, ...result.rows];
    }).catch((err) => {
        console.error("Projection error:", err);
        return null;
    });
}

async function getWellMonitoredDebris() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
           `SELECT debrisID, COUNT(groundSensorsLocation) AS sensor_count
            FROM MonitorDebris
            GROUP BY debrisID
            HAVING COUNT(groundSensorsLocation) >= 3`
        );

        return result.rows;
    }).catch(() => {
        return false;
    });
}

// added initial check for attribute name since we can only bind literal data value and not column names,
// so we have to construct the query string with the attribute name directly
async function aggregateDebrisField(type) {
    const allowedTypes = ['MIN', 'MAX', 'AVG', 'SUM', 'COUNT'];
    if (!allowedTypes.includes(type.toUpperCase())) return false;

    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT TO_CHAR(discoveryDate, 'YYYY-MM-DD') AS discoveryDate, ${type.toUpperCase()}(radius) 
             FROM DebrisField 
             GROUP BY (discoveryDate)`
        );

        return result.rows;
    }).catch(() => {
        return false;
    });
}

async function getSuperScientists() {
    return await withOracleDB(async (connection) => {
        // Find Scientists where there is no groundSensor that they have not analyzed
        const result = await connection.execute(
           `SELECT Scientist.id, name
            FROM SCIENTIST
            WHERE NOT EXISTS(
                SELECT GroundSensors.location
                FROM GROUNDSENSORS
                WHERE NOT EXISTS(
                    SELECT ANALYZE.groundSensorsLocation
                    FROM ANALYZE
                    WHERE Analyze.scientistID = Scientist.id AND
                            Analyze.groundSensorsLocation = GroundSensors.location
                )
            )`
        );

        return result.rows;
    }).catch(() => {
        return false;
    });
}

async function findLargeOrbitalSpaces() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT o.altitude, AVG(o.area)
            FROM OrbitalSpace o
            GROUP BY (o.altitude)
            HAVING AVG(o.area) > ALL (SELECT AVG(o2.area)
            FROM OrbitalSpace o2)`
        );

        return result.rows;
    }).catch(() => {
        return false;
    })
}

async function joinRocketsByAgency(agency) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `
            SELECT r.ID, r.weight, r.name, TO_CHAR(r.launchDate, 'YYYY-MM-DD') AS launchDate, l.location
            FROM Rocket r, LaunchPad l
            WHERE r.launchPadLocation = l.location
            AND l.agency = :agency
            `,
            [agency.trim()]
        );

        if (agency === '') {
            return { success: false, message: "Missing field input. Please try again!"};
        }

        if (result.rows.length === 0) {
            return { success: false, message: "The Agency you've entered has not been registered. Please try again!"};
        }

        return { success: true, data: result.rows, message: `All rockets launched by ${agency}:` };
    }).catch((err) => {
        // Character Limit Error
        if (err.errorNum === 12899) {
            return { success: false, message: "The input field have exceeded the character limit. Please try again!"};
        }

        // General Error
        return { success: false, message: "An unexpected error has occurred."};
    })
}

module.exports = {
    testOracleConnection,
    initiateDemotables,
    fetchLaunchPadFromDb,
    fetchOrganizationFundingFromDb,
    fetchOrganizationFromDb,
    fetchOrbitalSpaceFromDb,
    fetchDebrisFieldRelativeSizeFromDb,
    fetchDebrisFieldFromDb,
    fetchScientistFromDb,
    fetchGroundSensorsFromDb,
    fetchRocketTeamFromDb,
    fetchRocketFromDb,
    fetchActiveSatelliteFromDb,
    fetchDebrisFromDb,
    fetchMaintenanceRecordFromDb,
    fetchAnalyzeFromDb,
    fetchMonitorActiveSatelliteFromDb,
    fetchMonitorDebrisFromDb,

    insertMaintenanceRecordTable,

    insertLaunchPadTable, 

    updateRocketRow,

    selectFromActiveSatellite,

    deleteDebris,

    getProjectedMaintenanceRecord,

    getWellMonitoredDebris,
    
    getSuperScientists,

    aggregateDebrisField,

    findLargeOrbitalSpaces,

    joinRocketsByAgency
};