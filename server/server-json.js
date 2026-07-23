import express from 'express';
import cors from 'cors';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const dbPath = path.join(__dirname, 'data.json');

const app = express();
app.use(cors());
app.use(express.json());

const defaultData = {
  profile: {
    UserID: 1,
    FullName: 'Người Dùng Test',
    Email: 'test@company.com',
    Phone: '0123456789',
    RoleID: 1
  },
  rooms: [
    {
      id: 1, name: 'Atlas', floor: 'Tầng 12', building: 'Tòa A', capacity: 6,
      status: 'available', amenities: ["Video", "WiFi"],
      photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=340&fit=crop&auto=format",
      rating: 4.5, nextAvailable: "Còn trống", description: "Phòng họp tiêu chuẩn"
    },
    {
      id: 2, name: 'Meridian', floor: 'Tầng 11', building: 'Tòa A', capacity: 12,
      status: 'available', amenities: ["Video", "WiFi"],
      photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=340&fit=crop&auto=format",
      rating: 4.5, nextAvailable: "Còn trống", description: "Phòng họp lớn"
    },
    {
      id: 3, name: 'Horizon', floor: 'Tầng 10', building: 'Tòa A', capacity: 9,
      status: 'available', amenities: ["Video", "WiFi"],
      photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=340&fit=crop&auto=format",
      rating: 4.5, nextAvailable: "Còn trống", description: "Phòng tầm trung"
    },
    {
      id: 4, name: 'Zenith', floor: 'Tầng 9', building: 'Tòa A', capacity: 18,
      status: 'available', amenities: ["Video", "WiFi"],
      photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=340&fit=crop&auto=format",
      rating: 4.5, nextAvailable: "Còn trống", description: "Phòng hội nghị"
    }
  ],
  bookings: []
};

async function readDB() {
  try {
    const data = await fs.readFile(dbPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    if (error.code === 'ENOENT') {
      await fs.writeFile(dbPath, JSON.stringify(defaultData, null, 2), 'utf8');
      return defaultData;
    }
    throw error;
  }
}

async function writeDB(data) {
  await fs.writeFile(dbPath, JSON.stringify(data, null, 2), 'utf8');
}

// Get all rooms
app.get('/api/rooms', async (req, res) => {
  try {
    const db = await readDB();
    res.json(db.rooms);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch rooms' });
  }
});

// Get all bookings
app.get('/api/bookings', async (req, res) => {
  try {
    const db = await readDB();
    res.json(db.bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch bookings' });
  }
});

// Create a booking
app.post('/api/bookings', async (req, res) => {
  try {
    const { title, roomId, start, end, day } = req.body;
    const db = await readDB();
    
    const room = db.rooms.find(r => r.id === parseInt(roomId));
    const roomName = room ? room.name : 'Phòng';
    const floor = room ? room.floor : 'Tầng 1';
    
    const newBooking = {
      id: Date.now(), // Generate unique ID
      title,
      roomId: parseInt(roomId),
      roomName,
      floor,
      day: day || 0,
      start: parseFloat(start),
      end: parseFloat(end),
      attendees: 5,
      organizer: "Bạn",
      status: "confirmed",
      color: "#2563EB"
    };
    
    db.bookings.push(newBooking);
    await writeDB(db);
      
    res.status(201).json({ message: 'Booking created' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create booking.', details: err.message });
  }
});

// Cancel a booking (Delete)
app.delete('/api/bookings/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await readDB();
    
    db.bookings = db.bookings.filter(b => b.id !== parseInt(id));
    await writeDB(db);
      
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

// Get user profile
app.get('/api/profile', async (req, res) => {
  try {
    const db = await readDB();
    res.json(db.profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user profile
app.put('/api/profile', async (req, res) => {
  try {
    const db = await readDB();
    const { FullName, Email, Phone } = req.body;
    
    db.profile.FullName = FullName || db.profile.FullName;
    db.profile.Email = Email || db.profile.Email;
    db.profile.Phone = Phone || db.profile.Phone;
    
    await writeDB(db);
    res.json({ message: 'Profile updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`=> Dữ liệu được lưu trữ tại: ${dbPath}`);
});

