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