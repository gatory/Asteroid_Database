const express = require('express');
const appService = require('./appService');

const router = express.Router();

// ----------------------------------------------------------
// API endpoints
// Modify or extend these routes based on your project's needs.
router.get('/check-db-connection', async (req, res) => {
    const isConnect = await appService.testOracleConnection();
    if (isConnect) {
        res.send('connected');
    } else {
        res.send('unable to connect');
    }
});

router.get("/launch-pad-table", async (req, res) => {
    const tableContent = await appService.fetchLaunchPadFromDb();
    res.json({data: tableContent});
});

router.get("/organization-funding-table", async (req, res) => {
    const tableContent = await appService.fetchOrganizationFundingFromDb();
    res.json({data: tableContent});
});

router.get("/organization-table", async (req, res) => {
    const tableContent = await appService.fetchOrganizationFromDb();
    res.json({data: tableContent});
});

router.get("/orbital-space-table", async (req, res) => {
    const tableContent = await appService.fetchOrbitalSpaceFromDb();
    res.json({data: tableContent});
});

router.get("/debris-field-relative-size-table", async (req, res) => {
    const tableContent = await appService.fetchDebrisFieldRelativeSizeFromDb();
    res.json({data: tableContent});
});

router.get("/debris-field-table", async (req, res) => {
    const tableContent = await appService.fetchDebrisFieldFromDb();
    res.json({data: tableContent});
});

router.get("/scientist-table", async (req, res) => {
    const tableContent = await appService.fetchScientistFromDb();
    res.json({data: tableContent});
});

router.get("/ground-sensors-table", async (req, res) => {
    const tableContent = await appService.fetchGroundSensorsFromDb();
    res.json({data: tableContent});
});

router.get("/rocket-team-table", async (req, res) => {
    const tableContent = await appService.fetchRocketTeamFromDb();
    res.json({data: tableContent});
});

router.get("/rocket-table", async (req, res) => {
    const tableContent = await appService.fetchRocketFromDb();
    res.json({data: tableContent});
});

router.get("/active-satellite-table", async (req, res) => {
    const tableContent = await appService.fetchActiveSatelliteFromDb();
    res.json({data: tableContent});
});

router.get("/debris-table", async (req, res) => {
    const tableContent = await appService.fetchDebrisFromDb();
    res.json({data: tableContent});
});

router.get("/maintenance-record-table", async (req, res) => {
    const tableContent = await appService.fetchMaintenanceRecordFromDb();
    res.json({data: tableContent});
});

router.get("/analyze-table", async (req, res) => {
    const tableContent = await appService.fetchAnalyzeFromDb();
    res.json({data: tableContent});
});

router.get("/monitor-active-satellite-table", async (req, res) => {
    const tableContent = await appService.fetchMonitorActiveSatelliteFromDb();
    res.json({data: tableContent});
});

router.get("/monitor-debris-table", async (req, res) => {
    const tableContent = await appService.fetchMonitorDebrisFromDb();
    res.json({data: tableContent});
});

router.post("/initiate-demotable", async (req, res) => {
    const initiateResult = await appService.initiateDemotable();
    if (initiateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/insert-launch-pad-table", async (req, res) => {
    const { location, agency, name, date } = req.body;
    const insertResult = await appService.insertLaunchPadTable(location, agency, name, date);
    if (insertResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/insert-demotable", async (req, res) => {
    const { id, name } = req.body;
    const insertResult = await appService.insertDemotable(id, name);
    if (insertResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.post("/update-name-demotable", async (req, res) => {
    const { oldName, newName } = req.body;
    const updateResult = await appService.updateNameDemotable(oldName, newName);
    if (updateResult) {
        res.json({ success: true });
    } else {
        res.status(500).json({ success: false });
    }
});

router.get('/count-demotable', async (req, res) => {
    const tableCount = await appService.countDemotable();
    if (tableCount >= 0) {
        res.json({ 
            success: true,  
            count: tableCount
        });
    } else {
        res.status(500).json({ 
            success: false, 
            count: tableCount
        });
    }
});


module.exports = router;