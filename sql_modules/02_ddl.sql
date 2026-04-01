CREATE TABLE LaunchPad (
    location VARCHAR2(50) PRIMARY KEY,
    agency VARCHAR2(20),
    name VARCHAR2(50) UNIQUE,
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
    name VARCHAR2(50),
    launchDate DATE,
    launchPadLocation VARCHAR2(50) NOT NULL,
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
