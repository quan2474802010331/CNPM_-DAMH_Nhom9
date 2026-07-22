import express from 'express';
import cors from 'cors';
import { connectDB } from './db.js';

const app = express();
app.use(cors());
app.use(express.json());

async function seedDatabase(retries = 10) {
  try {
    const pool = await connectDB();
    
    // Check if Users table is empty
    const userResult = await pool.request().query('SELECT COUNT(*) as count FROM Users');
    if (userResult.recordset[0].count === 0) {
      await pool.request().query(`
        INSERT INTO Users (FullName, Email, PasswordHash, RoleID) 
        VALUES (N'Người Dùng Test', 'test@company.com', 'hash', 1)
      `);
      console.log('Seeded Users table');
    }

    // Check if MeetingRoom table is empty
    const roomResult = await pool.request().query('SELECT COUNT(*) as count FROM MeetingRoom');
    if (roomResult.recordset[0].count === 0) {
      await pool.request().query(`
        INSERT INTO MeetingRoom (RoomName, Capacity, Location, Status) VALUES
        (N'Atlas', 6, N'Tầng 12', N'Available'),
        (N'Meridian', 12, N'Tầng 11', N'Available'),
        (N'Horizon', 9, N'Tầng 10', N'Available'),
        (N'Zenith', 18, N'Tầng 9', N'Available')
      `);
      console.log('Seeded MeetingRoom table');
    }
  } catch (err) {
    console.error(`Error seeding database (${retries} retries left):`, err.message);
    if (retries > 0) {
      setTimeout(() => seedDatabase(retries - 1), 3000);
    }
  }
}

// Call seed on startup
seedDatabase();

// Helper to map DB rooms to frontend format
function mapRoom(dbRoom) {
  return {
    id: dbRoom.RoomID,
    name: dbRoom.RoomName,
    floor: dbRoom.Location || 'Tầng 1', // Mocking fields not in DB
    building: 'Tòa A', 
    capacity: dbRoom.Capacity,
    status: dbRoom.Status?.toLowerCase() === 'available' ? 'available' : (dbRoom.Status?.toLowerCase() === 'maintenance' ? 'maintenance' : 'busy'),
    amenities: ["Video", "WiFi"], // Mocking amenities
    photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=340&fit=crop&auto=format",
    rating: 4.5,
    nextAvailable: "Còn trống",
    description: dbRoom.Description || "Phòng họp tiêu chuẩn"
  };
}

// Get all rooms
app.get('/api/rooms', async (req, res) => {
  try {
    const pool = await connectDB();
    const result = await pool.request().query('SELECT * FROM MeetingRoom');
    const rooms = result.recordset.map(mapRoom);
    res.json(rooms);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
});

// Helper to map DB meetings to frontend format
function mapBooking(dbMeeting) {
  const start = new Date(dbMeeting.StartTime);
  const end = new Date(dbMeeting.EndTime);
  
  // Calculate day of week (0=Mon for frontend, JS getDay() is 0=Sun)
  let day = start.getDay() - 1;
  if (day < 0) day = 6;
  
  const startDecimal = start.getHours() + (start.getMinutes() / 60);
  const endDecimal = end.getHours() + (end.getMinutes() / 60);
  
  return {
    id: dbMeeting.MeetingID,
    title: dbMeeting.Title,
    roomId: dbMeeting.RoomID,
    roomName: dbMeeting.RoomName || 'Phòng', // Will be populated by JOIN
    floor: dbMeeting.Location || 'Tầng 1',
    day,
    start: startDecimal,
    end: endDecimal,
    attendees: 5, // Mock since it's stored in MeetingParticipant table
    organizer: "Bạn", // Mock organizer
    status: dbMeeting.Status?.toLowerCase() === 'cancelled' ? 'cancelled' : (dbMeeting.Status?.toLowerCase() === 'pending' ? 'pending' : 'confirmed'),
    color: "#2563EB" // Default color
  };
}

// Get all bookings
app.get('/api/bookings', async (req, res) => {
  try {
    const pool = await connectDB();
    const result = await pool.request().query(`
      SELECT m.*, r.RoomName, r.Location 
      FROM Meeting m 
      LEFT JOIN MeetingRoom r ON m.RoomID = r.RoomID
    `);
    const bookings = result.recordset.map(mapBooking);
    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Create a booking
app.post('/api/bookings', async (req, res) => {
  try {
    const pool = await connectDB();
    const { title, roomId, start, end, day } = req.body;
    
    // Convert decimal hours back to dates (mocking for today + offset)
    const today = new Date();
    // Monday of current week
    const diff = today.getDate() - today.getDay() + (today.getDay() === 0 ? -6 : 1);
    const targetDate = new Date(today.setDate(diff + (day || 0)));
    
    const startTime = new Date(targetDate);
    startTime.setHours(Math.floor(start), Math.round((start % 1) * 60), 0);
    
    const endTime = new Date(targetDate);
    endTime.setHours(Math.floor(end), Math.round((end % 1) * 60), 0);
    
    // We mock OrganizerID = 1 for now (needs to exist in Users table)
    // If Users table is empty, this will violate foreign key constraint!
    // But we'll try it. If it fails, we handle it.
    await pool.request()
      .input('Title', title)
      .input('RoomID', roomId)
      .input('OrganizerID', 1)
      .input('StartTime', startTime)
      .input('EndTime', endTime)
      .input('Status', 'Approved')
      .query(`
        INSERT INTO Meeting (Title, RoomID, OrganizerID, StartTime, EndTime, Status)
        VALUES (@Title, @RoomID, @OrganizerID, @StartTime, @EndTime, @Status)
      `);
      
    res.status(201).json({ message: 'Booking created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create booking.', details: err.message });
  }
});

// Cancel a booking (Delete)
app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const pool = await connectDB();
    const { id } = req.params;
    
    // Xóa tất cả reference từ MeetingParticipant trước khi xóa Meeting
    await pool.request().input('ID', id).query("DELETE FROM MeetingParticipant WHERE MeetingID = @ID");
    
    // Sau đó xóa cuộc họp
    await pool.request()
      .input('ID', id)
      .query("DELETE FROM Meeting WHERE MeetingID = @ID");
      
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

// Get user profile
app.get('/api/profile', async (req, res) => {
  try {
    const pool = await connectDB();
    const result = await pool.request().query('SELECT UserID, FullName, Email, Phone, RoleID FROM Users WHERE UserID = 1');
    if (result.recordset.length > 0) {
      res.json(result.recordset[0]);
    } else {
      res.status(404).json({ error: 'User not found' });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile
app.put('/api/profile', async (req, res) => {
  try {
    const pool = await connectDB();
    const { FullName, Email, Phone } = req.body;
    await pool.request()
      .input('FullName', FullName)
      .input('Email', Email)
      .input('Phone', Phone)
      .query(`
        UPDATE Users 
        SET FullName = @FullName, Email = @Email, Phone = @Phone 
        WHERE UserID = 1
      `);
    res.json({ message: 'Profile updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
