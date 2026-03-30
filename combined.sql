-- Some Key Adjustments:
-- - Removed ON UPDATE CASCADE since Oracle oes not support it
-- - Changed FLOAT to NUMBER and INTEGER to NUMBER to support Oracle standards
-- - RocketTeam.size changed to RocketTeam.team_size due to naming conflict
-- - ActivateSatellite.size changed to ActiveSatellite.satellite_size due to naming conflict
-- - added RocketTeam.launchDate, we forgot to put it in the table
-- - ActiveSatellite.rocketID does not have ON DELETE RESTRICT due to not being able to compile
--   Debris.rocketID does not have ON DELETE RESTRICT for same reason above
-- - Debris.size changed to Debris.debris_size due to naming conflict
DROP TABLE MonitorDebris;
DROP TABLE MonitorActiveSatellite;
DROP TABLE Analyze;
DROP TABLE MaintenanceRecord;
DROP TABLE Debris;
DROP TABLE ActiveSatellite;
DROP TABLE Rocket;
DROP TABLE RocketTeam;
DROP TABLE GroundSensors;
DROP TABLE Scientist;
DROP TABLE DebrisField;
DROP TABLE DebrisFieldRelativeSize;
DROP TABLE OrbitalSpace;
DROP TABLE Organization;
DROP TABLE OrganizationFunding;
DROP TABLE LaunchPad;

CREATE TABLE LaunchPad (
    location VARCHAR2(20) PRIMARY KEY,
    agency VARCHAR2(20),
    name VARCHAR2(20) UNIQUE,
    constructionDate DATE
);

CREATE TABLE OrganizationFunding (
    country VARCHAR2(20) PRIMARY KEY,
    budget NUMBER
);

CREATE TABLE Organization (
    name VARCHAR2(20) PRIMARY KEY,
    country VARCHAR2(20),
    successfulLaunches NUMBER,
    FOREIGN KEY (country) REFERENCES OrganizationFunding ON DELETE CASCADE
);

CREATE TABLE OrbitalSpace (
    ID NUMBER PRIMARY KEY,
    name VARCHAR2(20),
    altitude NUMBER,
    area NUMBER
);

CREATE TABLE DebrisFieldRelativeSize (
    radius NUMBER PRIMARY KEY,
    density NUMBER
);

CREATE TABLE DebrisField (
    name VARCHAR2(20) PRIMARY KEY,
    radius NUMBER,
    discoveryDate DATE,
    FOREIGN KEY (radius) REFERENCES DebrisFieldRelativeSize ON DELETE CASCADE
);

CREATE TABLE Scientist (
    ID NUMBER PRIMARY KEY,
    name VARCHAR2(20),
    age NUMBER,
    education VARCHAR2(50)
);

CREATE TABLE GroundSensors (
    location VARCHAR2(20) PRIMARY KEY,
    type VARCHAR2(10),
    range NUMBER,
    firmwareVersion VARCHAR2(20)
);

CREATE TABLE RocketTeam (
    name VARCHAR2(20) PRIMARY KEY,
    team_size NUMBER
);

CREATE TABLE Rocket (
    ID NUMBER PRIMARY KEY,
    weight NUMBER,
    name VARCHAR2(20),
    launchDate DATE,
    launchPadLocation VARCHAR2(20) NOT NULL,
    FOREIGN KEY (name) REFERENCES RocketTeam ON DELETE CASCADE,
    FOREIGN KEY (launchPadLocation) REFERENCES LaunchPad ON DELETE CASCADE
);

CREATE TABLE ActiveSatellite (
    ID NUMBER PRIMARY KEY,
    composition VARCHAR2(20),
    satellite_size NUMBER,
    weight NUMBER,
    fuelLevel NUMBER,
    operationalStatus VARCHAR2(20),
    purpose VARCHAR2(100),
    cost NUMBER,
    rocketID NUMBER NOT NULL,
    organizationName VARCHAR2(20),
    orbitalSpaceID NUMBER NOT NULL UNIQUE,
    FOREIGN KEY (rocketID) REFERENCES Rocket, -- ON DELETE RESTRICT,
    FOREIGN KEY (organizationName) REFERENCES Organization ON DELETE SET NULL,
    FOREIGN KEY (orbitalSpaceID) REFERENCES OrbitalSpace ON DELETE CASCADE
);

CREATE TABLE Debris (
    ID NUMBER PRIMARY KEY,
    composition VARCHAR2(20),
    debris_size NUMBER,
    weight NUMBER,
    dangerLevel VARCHAR2(20),
    lastSeen DATE,
    age NUMBER,
    origin VARCHAR2(20),
    rocketID NUMBER NOT NULL,
    debrisFieldName VARCHAR2(20),
    FOREIGN KEY (rocketID) REFERENCES Rocket, -- ON DELETE RESTRICT,
    FOREIGN KEY (debrisFieldName) REFERENCES DebrisField(name) ON DELETE SET NULL
);

CREATE TABLE MaintenanceRecord (
    technicianName VARCHAR2(20),
    repairType VARCHAR2(20),
    repairDate DATE,
    activeSatelliteID NUMBER,
    recordNumber NUMBER,
    PRIMARY KEY (recordNumber, activeSatelliteID),
    FOREIGN KEY (activeSatelliteID) REFERENCES ActiveSatellite ON DELETE CASCADE
);

CREATE TABLE Analyze (
    scientistID NUMBER,
    groundSensorsLocation VARCHAR2(20),
    PRIMARY KEY (scientistID, groundSensorsLocation),
    FOREIGN KEY (scientistID) REFERENCES Scientist ON DELETE CASCADE,
    FOREIGN KEY (groundSensorsLocation) REFERENCES GroundSensors(location) ON DELETE CASCADE
);

CREATE TABLE MonitorActiveSatellite (
    groundSensorsLocation VARCHAR2(20),
    activeSatelliteID NUMBER,
    PRIMARY KEY (groundSensorsLocation, activeSatelliteID),
    FOREIGN KEY (groundSensorsLocation) REFERENCES GroundSensors ON DELETE CASCADE,
    FOREIGN KEY (activeSatelliteID) REFERENCES ActiveSatellite ON DELETE CASCADE
);

CREATE TABLE MonitorDebris (
    groundSensorsLocation VARCHAR2(20),
    debrisID NUMBER,
    PRIMARY KEY (groundSensorsLocation, debrisID),
    FOREIGN KEY (groundSensorsLocation) REFERENCES GroundSensors ON DELETE CASCADE,
    FOREIGN KEY (debrisID) REFERENCES Debris ON DELETE CASCADE
);

-- 1. LaunchPad
INSERT INTO LaunchPad VALUES ('Site A', 'NASA', 'Pad 1', TO_DATE('1980-01-01', 'YYYY-MM-DD'));
INSERT INTO LaunchPad VALUES ('Site B', 'ESA', 'Pad 2', TO_DATE('1990-05-10', 'YYYY-MM-DD'));
INSERT INTO LaunchPad VALUES ('Site C', 'SpaceX', 'Pad 3', TO_DATE('2015-06-20', 'YYYY-MM-DD'));
INSERT INTO LaunchPad VALUES ('Site D', 'ISRO', 'Pad 4', TO_DATE('2000-11-12', 'YYYY-MM-DD'));
INSERT INTO LaunchPad VALUES ('Site E', 'JAXA', 'Pad 5', TO_DATE('1970-02-28', 'YYYY-MM-DD'));

-- 2. OrganizationFunding
INSERT INTO OrganizationFunding VALUES ('Country A', 1000000);
INSERT INTO OrganizationFunding VALUES ('Country B', 2000000);
INSERT INTO OrganizationFunding VALUES ('Country C', 3000000);
INSERT INTO OrganizationFunding VALUES ('Country D', 4000000);
INSERT INTO OrganizationFunding VALUES ('Country E', 5000000);

-- 3. Organization
INSERT INTO Organization VALUES ('Org 1', 'Country A', 10);
INSERT INTO Organization VALUES ('Org 2', 'Country B', 20);
INSERT INTO Organization VALUES ('Org 3', 'Country C', 30);
INSERT INTO Organization VALUES ('Org 4', 'Country D', 40);
INSERT INTO Organization VALUES ('Org 5', 'Country E', 50);

-- 4. OrbitalSpace
INSERT INTO OrbitalSpace VALUES (1, 'Orbit 1', 100, 100);
INSERT INTO OrbitalSpace VALUES (2, 'Orbit 2', 200, 200);
INSERT INTO OrbitalSpace VALUES (3, 'Orbit 3', 300, 300);
INSERT INTO OrbitalSpace VALUES (4, 'Orbit 4', 400, 400);
INSERT INTO OrbitalSpace VALUES (5, 'Orbit 5', 500, 500);
INSERT INTO OrbitalSpace VALUES (6, 'Orbit 6', 100, 50);
INSERT INTO OrbitalSpace VALUES (7, 'Orbit 6', 200, 250);
INSERT INTO OrbitalSpace VALUES (8, 'Orbit 8', 300, 250);
INSERT INTO OrbitalSpace VALUES (9, 'Orbit 9', 400, 100);
INSERT INTO OrbitalSpace VALUES (10, 'Orbit 10', 500, 700);

-- 5. DebrisFieldRelativeSize
INSERT INTO DebrisFieldRelativeSize VALUES (10, 0.1);
INSERT INTO DebrisFieldRelativeSize VALUES (20, 0.2);
INSERT INTO DebrisFieldRelativeSize VALUES (30, 0.3);
INSERT INTO DebrisFieldRelativeSize VALUES (40, 0.4);
INSERT INTO DebrisFieldRelativeSize VALUES (50, 0.5);

-- 6. DebrisField
INSERT INTO DebrisField VALUES ('Field 1', 10, TO_DATE('2020-01-01', 'YYYY-MM-DD'));
INSERT INTO DebrisField VALUES ('Field 2', 20, TO_DATE('2021-01-01', 'YYYY-MM-DD'));
INSERT INTO DebrisField VALUES ('Field 3', 30, TO_DATE('2022-01-01', 'YYYY-MM-DD'));
INSERT INTO DebrisField VALUES ('Field 4', 40, TO_DATE('2023-01-01', 'YYYY-MM-DD'));
INSERT INTO DebrisField VALUES ('Field 5', 50, TO_DATE('2024-01-01', 'YYYY-MM-DD'));

-- 7. Scientist
INSERT INTO Scientist VALUES (1, 'User 1', 25, 'Bachelors');
INSERT INTO Scientist VALUES (2, 'User 2', 30, 'Masters');
INSERT INTO Scientist VALUES (3, 'User 3', 35, 'PhD');
INSERT INTO Scientist VALUES (4, 'User 4', 40, 'Bachelors');
INSERT INTO Scientist VALUES (5, 'User 5', 45, 'Masters');

-- 8. GroundSensors
INSERT INTO GroundSensors VALUES ('Loc 1', 'Type 1', 100, 'v1');
INSERT INTO GroundSensors VALUES ('Loc 2', 'Type 2', 200, 'v2');
INSERT INTO GroundSensors VALUES ('Loc 3', 'Type 3', 300, 'v3');
INSERT INTO GroundSensors VALUES ('Loc 4', 'Type 4', 400, 'v4');
INSERT INTO GroundSensors VALUES ('Loc 5', 'Type 5', 500, 'v5');

-- 9. RocketTeam
INSERT INTO RocketTeam VALUES ('Team 1', 10);
INSERT INTO RocketTeam VALUES ('Team 2', 20);
INSERT INTO RocketTeam VALUES ('Team 3', 30);
INSERT INTO RocketTeam VALUES ('Team 4', 40);
INSERT INTO RocketTeam VALUES ('Team 5', 50);

-- 10. Rocket
INSERT INTO Rocket VALUES (10, 1000, 'Team 1', TO_DATE('2024-01-01', 'YYYY-MM-DD'), 'Site A');
INSERT INTO Rocket VALUES (20, 2000, 'Team 2', TO_DATE('2024-02-02', 'YYYY-MM-DD'), 'Site B');
INSERT INTO Rocket VALUES (30, 3000, 'Team 3', TO_DATE('2024-03-03', 'YYYY-MM-DD'), 'Site C');
INSERT INTO Rocket VALUES (40, 4000, 'Team 4', TO_DATE('2024-04-04', 'YYYY-MM-DD'), 'Site D');
INSERT INTO Rocket VALUES (50, 5000, 'Team 5', TO_DATE('2024-05-05', 'YYYY-MM-DD'), 'Site E');

-- 11. ActiveSatellite
INSERT INTO ActiveSatellite VALUES (100, 'Mat 1', 1, 10, 100, 'OK', 'Task 1', 1000, 10, 'Org 1', 1);
INSERT INTO ActiveSatellite VALUES (200, 'Mat 2', 2, 20, 90, 'OK', 'Task 2', 2000, 20, 'Org 2', 2);
INSERT INTO ActiveSatellite VALUES (300, 'Mat 3', 3, 30, 80, 'FAIL', 'Task 3', 3000, 30, 'Org 3', 3);
INSERT INTO ActiveSatellite VALUES (400, 'Mat 4', 4, 40, 70, 'OK', 'Task 4', 4000, 40, 'Org 4', 4);
INSERT INTO ActiveSatellite VALUES (500, 'Mat 5', 5, 50, 60, 'OK', 'Task 5', 5000, 50, 'Org 5', 5);

-- 12. Debris
INSERT INTO Debris VALUES (1000, 'Type A', 1, 1, 'Low', TO_DATE('2025-01-01', 'YYYY-MM-DD'), 1, 'Origin 1', 10, 'Field 1');
INSERT INTO Debris VALUES (2000, 'Type B', 2, 2, 'Med', TO_DATE('2025-02-01', 'YYYY-MM-DD'), 2, 'Origin 2', 20, 'Field 2');
INSERT INTO Debris VALUES (3000, 'Type C', 3, 3, 'High', TO_DATE('2025-03-01', 'YYYY-MM-DD'), 3, 'Origin 3', 30, 'Field 3');
INSERT INTO Debris VALUES (4000, 'Type D', 4, 4, 'Low', TO_DATE('2025-04-01', 'YYYY-MM-DD'), 4, 'Origin 4', 40, 'Field 4');
INSERT INTO Debris VALUES (5000, 'Type E', 5, 5, 'Med', TO_DATE('2025-05-01', 'YYYY-MM-DD'), 5, 'Origin 5', 50, 'Field 5');

-- 13. MaintenanceRecord
INSERT INTO MaintenanceRecord VALUES ('Staff 1', 'Repair 1', TO_DATE('2025-06-01', 'YYYY-MM-DD'), 100, 1);
INSERT INTO MaintenanceRecord VALUES ('Staff 2', 'Repair 2', TO_DATE('2025-07-01', 'YYYY-MM-DD'), 200, 1);
INSERT INTO MaintenanceRecord VALUES ('Staff 3', 'Repair 3', TO_DATE('2025-08-01', 'YYYY-MM-DD'), 300, 1);
INSERT INTO MaintenanceRecord VALUES ('Staff 4', 'Repair 4', TO_DATE('2025-09-01', 'YYYY-MM-DD'), 400, 1);
INSERT INTO MaintenanceRecord VALUES ('Staff 5', 'Repair 5', TO_DATE('2025-10-01', 'YYYY-MM-DD'), 500, 1);

-- 14. Analyze
INSERT INTO Analyze VALUES (1, 'Loc 1');
INSERT INTO Analyze VALUES (2, 'Loc 2');
INSERT INTO Analyze VALUES (3, 'Loc 3');
INSERT INTO Analyze VALUES (4, 'Loc 4');
INSERT INTO Analyze VALUES (5, 'Loc 5');
INSERT INTO Analyze VALUES (1, 'Loc 2');
INSERT INTO Analyze VALUES (1, 'Loc 3');
INSERT INTO Analyze VALUES (1, 'Loc 4');
INSERT INTO Analyze VALUES (1, 'Loc 5');
INSERT INTO Analyze VALUES (2, 'Loc 1');
INSERT INTO Analyze VALUES (2, 'Loc 3');
INSERT INTO Analyze VALUES (2, 'Loc 4');
INSERT INTO Analyze VALUES (2, 'Loc 5');


-- 15. MonitorActiveSatellite
INSERT INTO MonitorActiveSatellite VALUES ('Loc 1', 100);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 2', 200);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 3', 300);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 4', 400);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 5', 500);

-- 16. MonitorDebris
INSERT INTO MonitorDebris VALUES ('Loc 1', 1000);
INSERT INTO MonitorDebris VALUES ('Loc 2', 1000);
INSERT INTO MonitorDebris VALUES ('Loc 3', 1000);
INSERT INTO MonitorDebris VALUES ('Loc 2', 2000);
INSERT INTO MonitorDebris VALUES ('Loc 3', 3000);
INSERT INTO MonitorDebris VALUES ('Loc 4', 4000);
INSERT INTO MonitorDebris VALUES ('Loc 5', 5000);