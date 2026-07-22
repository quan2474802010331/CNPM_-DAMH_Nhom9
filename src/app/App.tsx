import { useState, useEffect } from "react";
import { Booking, Room, Tab, User } from "./types";
import { INITIAL_BOOKINGS, INITIAL_ROOMS } from "./data";

import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { DashboardView } from "./components/DashboardView";
import { RoomsView } from "./components/RoomsView";
import { CalendarView } from "./components/CalendarView";
import { BookingsView } from "./components/BookingsView";
import { BookingModal } from "./components/BookingModal";
import { ProfileModal } from "./components/ProfileModal";

export default function App() {
  const [tab, setTab]             = useState<Tab>("dashboard");
  const [showModal, setShowModal] = useState(false);
  const [modalRoom, setModalRoom] = useState<Room | undefined>();
  const [globalSearchQ, setGlobalSearchQ] = useState("");

  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  
  const [user, setUser] = useState<User | undefined>();
  const [showProfileModal, setShowProfileModal] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/rooms')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setRooms(data);
      })
      .catch(err => console.error("Failed to fetch rooms:", err));

    fetch('http://localhost:5000/api/bookings')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setBookings(data);
      })
      .catch(err => console.error("Failed to fetch bookings:", err));
      
    fetch('http://localhost:5000/api/profile')
      .then(res => res.json())
      .then(data => {
        if (data.UserID) setUser(data);
      })
      .catch(err => console.error("Failed to fetch profile:", err));
  }, []);

  function openBook(room?: Room) {
    setModalRoom(room);
    setShowModal(true);
  }

  function handleSaveBooking(newBooking: Omit<Booking, "id">) {
    // Optimistic update
    const newId = bookings.length > 0 ? Math.max(...bookings.map(b => b.id)) + 1 : 1;
    setBookings([...bookings, { ...newBooking, id: newId }]);

    fetch('http://localhost:5000/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newBooking)
    })
    .then(async res => {
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.details || errData.error || "Lỗi máy chủ khi đặt phòng");
      }
      return res.json();
    })
    .then(() => {
      // Refresh bookings
      fetch('http://localhost:5000/api/bookings')
        .then(r => r.json())
        .then(data => { if (Array.isArray(data)) setBookings(data); });
    })
    .catch(err => {
      console.error("Failed to save booking:", err);
      alert("⚠️ Đặt phòng thất bại: " + err.message);
      // Revert optimistic update by refetching
      fetch('http://localhost:5000/api/bookings')
        .then(r => r.json())
        .then(data => { if (Array.isArray(data)) setBookings(data); });
    });
  }

  function handleCancelBooking(id: number) {
    // Optimistic update so the UI immediately reflects the change even if the backend is down
    setBookings(bookings.filter(b => b.id !== id));
    
    fetch(`http://localhost:5000/api/bookings/${id}`, { method: 'DELETE' })
      .catch(err => console.error("Failed to cancel booking:", err));
  }

  function handleEditBooking(booking: Booking) {
    // Basic implementation for now: open modal with the room
    const r = rooms.find(r => r.id === booking.roomId);
    openBook(r);
  }

  function handleSaveProfile(updatedUser: User) {
    fetch('http://localhost:5000/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedUser)
    })
    .then(res => res.json())
    .then(() => {
      setUser(updatedUser);
      setShowProfileModal(false);
    })
    .catch(err => console.error("Failed to update profile:", err));
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "'Inter', sans-serif", background: "#F0F4FF" }}>
      {/* ── SIDEBAR ─────────────────────────────────────────────────────── */}
      <Sidebar 
        tab={tab} 
        setTab={setTab} 
        onBook={() => openBook()} 
        rooms={rooms} 
        bookings={bookings}
        user={user}
        onOpenProfile={() => setShowProfileModal(true)}
      />

      {/* ── MAIN ──────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top bar */}
        <Header onSearch={setGlobalSearchQ} user={user} onOpenProfile={() => setShowProfileModal(true)} />

        {/* View content */}
        <div className="flex-1 overflow-hidden">
          {tab === "dashboard" && (
            <DashboardView 
              bookings={bookings} 
              rooms={rooms} 
              onBook={openBook} 
              onNavigateToBookings={() => setTab("bookings")} 
            />
          )}
          {tab === "rooms" && (
            <RoomsView 
              rooms={rooms} 
              onBook={openBook} 
              globalSearchQ={globalSearchQ} 
            />
          )}
          {tab === "calendar" && (
            <CalendarView 
              bookings={bookings} 
            />
          )}
          {tab === "bookings" && (
            <BookingsView 
              bookings={bookings} 
              rooms={rooms} 
              onEdit={handleEditBooking} 
              onCancel={handleCancelBooking} 
            />
          )}
        </div>
      </div>

      {/* Booking modal */}
      {showModal && (
        <BookingModal
          room={modalRoom}
          rooms={rooms}
          onClose={() => { setShowModal(false); setModalRoom(undefined); }}
          onSave={handleSaveBooking}
        />
      )}
      
      {/* Profile modal */}
      {showProfileModal && user && (
        <ProfileModal
          user={user}
          onClose={() => setShowProfileModal(false)}
          onSave={handleSaveProfile}
        />
      )}
    </div>
  );
}
