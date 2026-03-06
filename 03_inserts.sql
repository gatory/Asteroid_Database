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

-- 15. MonitorActiveSatellite
INSERT INTO MonitorActiveSatellite VALUES ('Loc 1', 100);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 2', 200);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 3', 300);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 4', 400);
INSERT INTO MonitorActiveSatellite VALUES ('Loc 5', 500);

-- 16. MonitorDebris
INSERT INTO MonitorDebris VALUES ('Loc 1', 1000);
INSERT INTO MonitorDebris VALUES ('Loc 2', 2000);
INSERT INTO MonitorDebris VALUES ('Loc 3', 3000);
INSERT INTO MonitorDebris VALUES ('Loc 4', 4000);
INSERT INTO MonitorDebris VALUES ('Loc 5', 5000);