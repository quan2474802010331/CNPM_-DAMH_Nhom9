CREATE DATABASE Hethongquanlylichhop;
GO

USE Hethongquanlylichhop;
GO
CREATE TABLE Roles
(
    RoleID INT IDENTITY(1,1) PRIMARY KEY,
    RoleName NVARCHAR(50) NOT NULL UNIQUE
);

INSERT INTO Roles(RoleName)
VALUES
(N'Employee'),
(N'Meeting Manager'),
(N'Administrator');

CREATE TABLE Department
(
    DepartmentID INT IDENTITY(1,1) PRIMARY KEY,
    DepartmentName NVARCHAR(100) NOT NULL UNIQUE
);

CREATE TABLE Users
(
    UserID INT IDENTITY(1,1) PRIMARY KEY,

    FullName NVARCHAR(100) NOT NULL,

    Email VARCHAR(100) NOT NULL UNIQUE,

    PasswordHash VARCHAR(255) NOT NULL,

    Phone VARCHAR(20),

    DepartmentID INT,

    RoleID INT NOT NULL,

    Status BIT DEFAULT 1,

    CreatedDate DATETIME DEFAULT GETDATE(),

    LastLogin DATETIME NULL,

    FOREIGN KEY(RoleID)
        REFERENCES Roles(RoleID),

    FOREIGN KEY(DepartmentID)
        REFERENCES Department(DepartmentID)
);


CREATE TABLE MeetingRoom
(
    RoomID INT IDENTITY(1,1) PRIMARY KEY,

    RoomName NVARCHAR(50) NOT NULL UNIQUE,

    Capacity INT NOT NULL CHECK(Capacity>0),

    Location NVARCHAR(100),

    Description NVARCHAR(300),

    Status NVARCHAR(30)
        DEFAULT N'Available'
        CHECK(Status IN
        (N'Available',N'Busy',N'Maintenance'))
);

CREATE TABLE Equipment
(
    EquipmentID INT IDENTITY(1,1) PRIMARY KEY,

    EquipmentName NVARCHAR(100) NOT NULL UNIQUE,

    Quantity INT DEFAULT 1 CHECK(Quantity>=0)
);

CREATE TABLE RoomEquipment
(
    RoomID INT,

    EquipmentID INT,

    PRIMARY KEY(RoomID,EquipmentID),

    FOREIGN KEY(RoomID)
        REFERENCES MeetingRoom(RoomID),

    FOREIGN KEY(EquipmentID)
        REFERENCES Equipment(EquipmentID)
);

CREATE TABLE Meeting
(
    MeetingID INT IDENTITY(1,1) PRIMARY KEY,

    Title NVARCHAR(200) NOT NULL,

    Description NVARCHAR(MAX),

    MeetingType NVARCHAR(30)
        CHECK(MeetingType IN
        (N'Offline',N'Online',N'Hybrid')),

    Priority NVARCHAR(20)
        DEFAULT N'Trung bình'
        CHECK(Priority IN
        (N'Cao',N'Trung bình',N'Thấp')),

    RoomID INT NOT NULL,

    OrganizerID INT NOT NULL,

    StartTime DATETIME NOT NULL,

    EndTime DATETIME NOT NULL,

    Note NVARCHAR(500),

    Status NVARCHAR(30)
        DEFAULT N'Pending'
        CHECK(Status IN
        (N'Pending',N'Approved',N'Cancelled',N'Finished')),

    CreateDate DATETIME DEFAULT GETDATE(),

    CHECK(StartTime<EndTime),

    FOREIGN KEY(RoomID)
        REFERENCES MeetingRoom(RoomID),

    FOREIGN KEY(OrganizerID)
        REFERENCES Users(UserID)
);

CREATE TABLE MeetingParticipant
(
    MeetingID INT,

    UserID INT,

    InviteStatus NVARCHAR(20)
        DEFAULT N'Pending'
        CHECK(InviteStatus IN
        (N'Pending',N'Accepted',N'Rejected')),

    ResponseTime DATETIME NULL,

    PRIMARY KEY(MeetingID,UserID),

    FOREIGN KEY(MeetingID)
        REFERENCES Meeting(MeetingID)
        ON DELETE CASCADE,

    FOREIGN KEY(UserID)
        REFERENCES Users(UserID)
);

CREATE TABLE PasswordHistory
(
    HistoryID INT IDENTITY(1,1) PRIMARY KEY,

    UserID INT NOT NULL,

    PasswordHash VARCHAR(255),

    ChangeDate DATETIME DEFAULT GETDATE(),

    FOREIGN KEY(UserID)
        REFERENCES Users(UserID)
);

CREATE TABLE RoomBookingHistory
(
    HistoryID INT IDENTITY(1,1) PRIMARY KEY,

    RoomID INT,

    MeetingID INT,

    BookingDate DATETIME DEFAULT GETDATE(),

    FOREIGN KEY(RoomID)
        REFERENCES MeetingRoom(RoomID),

    FOREIGN KEY(MeetingID)
        REFERENCES Meeting(MeetingID)
);

GO

CREATE TRIGGER TR_CheckRoomSchedule
ON Meeting
INSTEAD OF INSERT
AS
BEGIN

    IF EXISTS
    (
        SELECT *
        FROM Meeting m
        JOIN inserted i
            ON m.RoomID=i.RoomID
        WHERE
        i.StartTime < m.EndTime
        AND
        i.EndTime > m.StartTime
    )
    BEGIN
        RAISERROR(N'Phòng đã có lịch trong khoảng thời gian này!',16,1);
        RETURN;
    END

    INSERT INTO Meeting
    (
        Title,
        Description,
        MeetingType,
        Priority,
        RoomID,
        OrganizerID,
        StartTime,
        EndTime,
        Note,
        Status
    )

    SELECT
        Title,
        Description,
        MeetingType,
        Priority,
        RoomID,
        OrganizerID,
        StartTime,
        EndTime,
        Note,
        Status
    FROM inserted;

END;
GO
CREATE VIEW vwMeetingSchedule
AS
SELECT
M.MeetingID,
M.Title,
R.RoomName,
U.FullName AS Organizer,
M.StartTime,
M.EndTime,
M.Status
FROM Meeting M
JOIN Users U
ON M.OrganizerID=U.UserID
JOIN MeetingRoom R
ON M.RoomID=R.RoomID;
GO
CREATE VIEW vwDashboard
AS
SELECT
COUNT(*) AS TotalMeeting,
SUM(DATEDIFF(HOUR,StartTime,EndTime)) AS TotalHours
FROM Meeting;
GO
CREATE PROC sp_CheckAvailableRoom
@Start DATETIME,
@End DATETIME
AS
BEGIN
SELECT *
FROM MeetingRoom
WHERE RoomID NOT IN
(
SELECT RoomID
FROM Meeting
WHERE
@Start < EndTime
AND
@End > StartTime
);
END;
GO