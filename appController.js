const express = require('express');
const appService = require('./appService');

const router = express.Router();

// ----------------------------------------------------------
// API endpoints
// Modify or extend these routes based on your project's needs.
router.get('/check-db-connection', async (_req, res) => {
    const isConnect = await appService.testOracleConnection();
    if (isConnect) {
        res.send('connected');
    } else {
        res.send('unable to connect');
    }
});

router.post("/initiate-demotables", async (req, res) => {
    const initiateResult = await appService.initiateDemotables();
    if (initiateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.get("/launch-pad-table", async (_req, res) => {
    const tableContent = await appService.fetchLaunchPadFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/organization-funding-table", async (_req, res) => {
    const tableContent = await appService.fetchOrganizationFundingFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/organization-table", async (_req, res) => {
    const tableContent = await appService.fetchOrganizationFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/orbital-space-table", async (_req, res) => {
    const tableContent = await appService.fetchOrbitalSpaceFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/debris-field-relative-size-table", async (_req, res) => {
    const tableContent = await appService.fetchDebrisFieldRelativeSizeFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/debris-field-table", async (_req, res) => {
    const tableContent = await appService.fetchDebrisFieldFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/scientist-table", async (_req, res) => {
    const tableContent = await appService.fetchScientistFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/ground-sensors-table", async (_req, res) => {
    const tableContent = await appService.fetchGroundSensorsFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/rocket-team-table", async (_req, res) => {
    const tableContent = await appService.fetchRocketTeamFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/rocket-table", async (_req, res) => {
    const tableContent = await appService.fetchRocketFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/active-satellite-table", async (_req, res) => {
    const tableContent = await appService.fetchActiveSatelliteFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/debris-table", async (_req, res) => {
    const tableContent = await appService.fetchDebrisFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/maintenance-record-table", async (_req, res) => {
    const tableContent = await appService.fetchMaintenanceRecordFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/analyze-table", async (_req, res) => {
    const tableContent = await appService.fetchAnalyzeFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/monitor-active-satellite-table", async (_req, res) => {
    const tableContent = await appService.fetchMonitorActiveSatelliteFromDb();
    res.json({data: tableContent});
    return;
});

router.get("/monitor-debris-table", async (_req, res) => {
    const tableContent = await appService.fetchMonitorDebrisFromDb();
    res.json({data: tableContent});
    return;
});

router.post("/initiate-demotable", async (_req, res) => {
    const initiateResult = await appService.initiateDemotable();
    if (initiateResult) {
        res.json({ success: true });
        return;
    } else {
        res.status(500).json({ success: false });
        return;
    }
});

router.post("/insert-launch-pad-table", async (req, res) => {
    const { location, agency, name, date } = req.body;
    const insertResult = await appService.insertLaunchPadTable(location, agency, name, date);
    if (insertResult) {
        res.json({ success: true });
        return;
    } else {
        res.status(500).json({ success: false });
        return;
    }
});

router.post("/insert-maintenance-record-table", async (req, res) => {
    const { technicianName, repairType, repairDate, activeSatelliteID, recordNumber } = req.body;
    const insertResult = await appService.insertMaintenanceRecordTable(technicianName, repairType, repairDate, activeSatelliteID, recordNumber);
    if (insertResult.success) {
        res.json({ success: true, message: "New Maintenance Record registered successfully!" });
        return;
    } else {
        res.status(500).json({ success: false, message: insertResult.message });
        return;
    }
});

router.post("/update-rocket-table", async (req, res) => {
    const { id, attributeName, newValue } = req.body
    const updateResult = await appService.updateRocket(id, attributeName, newValue);
    

    if (updateResult) {
        res.status(200).json({ success: true});
        return;
    } else {
        res.status(500).json({ success: false })
        return;
    }
});

router.post("/update-rocket-table-row", async (req, res) => {
    const {rocketID, name, weight, launchDate, launchPadLocation } = req.body
   
    const updateResult = await appService.updateRocketRow(
        rocketID, 
        {
            name: name, 
            weight: weight, 
            launchDate: launchDate,
            launchPadLocation: launchPadLocation
         }
    );
    
    if (updateResult) {
        res.status(200).json({ success: true });
        return;
    } else {
        res.status(500).json({ success: false })
        return;
    }
});


router.post("/select-from-active-satellite-table", async (req, res) => {
    const { predicate, binds } = req.body

    const selectionResult = await appService.selectFromActiveSatellite(predicate, binds);

    if (selectionResult) {
        res.status(200).json({ success: true, data: selectionResult });
        return;
     } else {
        res.status(500).json({ success: false })
        return;
     }
});

router.delete("/delete-debris-table", async (req, res) => {
    const { id } = req.body;
    const deleteResult = await appService.deleteDebris(id);

    if (deleteResult) {
        res.status(200).json({ success: true });
        return;
    } else {
        res.status(500).json({ success: false });
        return;
    }
});


router.get("/projection-maintenance-record", async (req, res) => {
    const { query } = req.query;
    const projectionResult = await appService.getProjectedMaintenanceRecord(query);

    if (projectionResult) {
        res.status(200).json({ success: true, data: projectionResult });
        return;
    } else {
        res.status(500).json({ success: false, data: null });
        return;
    }
});

router.get("/get-well-monitored-debris", async (_req, res) => {
    const debrisList = await appService.getWellMonitoredDebris();
    if (debrisList) {
        res.status(200).json({ success: true, data: debrisList });
        return;
    } else {
        res.status(500).json({ success: false });
        return;
    }
});


router.post("/group-by-debris-field", async (req, res) => {
    const { type  } = req.body;

    const aggregation = await appService.aggregateDebrisField(type)

    if (aggregation) {
        res.status(200).json({ success: true, data: aggregation });
        return;
    } else {
        res.status(500).json({ success: false });
        return;
    }
});

router.get("/find-large-orbital-spaces", async(_req, res) => {
    const data = await appService.findLargeOrbitalSpaces();

    if (data) {
        res.status(200).json({ success: true, data: data });
        return;
    } else {
        res.status(500).json({ success: false });
        return;
    }
});

router.get("/get-super-scientists", async (_req, res) => {
    const scientistList = await appService.getSuperScientists();
    if (scientistList) {
        res.status(200).json({ success: true, data: scientistList });
        return;
    } else {
        res.status(500).json({ success: false });
        return;
    }
});

router.post("/join-rockets-by-agency", async (req, res) => {
    const { agency } = req.body;

    const joinResult = await appService.joinRocketsByAgency(agency);

    if (joinResult) {
        res.status(200).json({success: true, data: joinResult });
        return;
    } else {
        res.status(500).json({success: false});
        return;
    }
});

module.exports = router;