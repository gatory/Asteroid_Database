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

async function fetchLaunchPadFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM LaunchPad');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchOrganizationFundingFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM OrganizationFunding');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchOrganizationFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Organization');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchOrbitalSpaceFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM OrbitalSpace');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchDebrisFieldRelativeSizeFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM DebrisFieldRelativeSize');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchDebrisFieldFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM DebrisField');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchScientistFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Scientist');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchGroundSensorsFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM GroundSensors');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchRocketTeamFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM RocketTeam');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchRocketFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Rocket');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchActiveSatelliteFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM ActiveSatellite');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchDebrisFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Debris');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchMaintenanceRecordFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM MaintenanceRecord');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchAnalyzeFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM Analyze');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchMonitorActiveSatelliteFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM MonitorActiveSatellite');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

async function fetchMonitorDebrisFromDb() {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute('SELECT * FROM MonitorDebris');
        return result.rows;
    }).catch(() => {
        return [];
    });
}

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

async function updateRocket(rocketID, attributeName, newValue) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
           `UPDATE Rocket SET ${attributeName}=:newValue where ID=:rocketID`, [newValue, rocketID], { autoCommit: true }
        );

        return result.rowsAffected && result.rowsAffected > 0;
    }).catch(() => {
        return false;
    })
}

async function updateRocketRow(rocketID, attributes) {
    let update = 'UPDATE Rocket SET ';
    let values = [];
    let attrs = [];

    for (const [key, value] of Object.entries(attributes)) {
        if (value !== null) {
            attrs.push(`${key}=:${key}`);
            values.push(value);
        }
    }

    update += attrs.join(", ");
    update += ` where ID=:rocketID`

    values.push(rocketID);

    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            update, values, { autoCommit: true }
        );

        return result.rowsAffected && result.rowsAffected > 0;
    }).catch(() => {
        return false;
    })
}

async function selectFromActiveSatellite(predicate) {
    return await withOracleDB(async (connection) => {
        const result = await connection.execute(
            `SELECT * FROM ActiveSatellite WHERE ${predicate}`
        )
        return result.rows;
    }).catch(() => {
        return false;
    })
}

module.exports = {
    testOracleConnection,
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

    insertLaunchPadTable, 

    updateRocket,
    updateRocketRow,

    selectFromActiveSatellite
};