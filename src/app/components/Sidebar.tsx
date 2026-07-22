import { BookOpen, Building2, CalendarDays, LayoutDashboard, MoreHorizontal, Plus } from "lucide-react";
import { Booking, Room, Tab, User } from "../types";
import React from "react";

interface SidebarProps {
  tab: Tab;
  setTab: (t: Tab) => void;
  onBook: () => void;
  rooms: Room[];
  bookings: Booking[];
  user?: User;
  onOpenProfile?: () => void;
}

export function Sidebar({ tab, setTab, onBook, rooms, bookings, user, onOpenProfile }: SidebarProps) {
  const myBookingsCount = bookings.filter(b => b.organizer === "Bạn").length;

  const NAV_ITEMS: { id: Tab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: "dashboard", label: "Tổng quan",    icon: LayoutDashboard },
    { id: "rooms",     label: "Phòng họp",    icon: Building2 },
    { id: "calendar",  label: "Lịch công ty", icon: CalendarDays },
    { id: "bookings",  label: "Lịch của tôi", icon: BookOpen, badge: myBookingsCount },
  ];

  return (
    <aside className="w-[220px] flex-shrink-0 flex flex-col" style={{ background: "linear-gradient(180deg, #0B1C4E 0%, #0F2056 100%)" }}>
      {/* Logo */}
      <div className="px-5 py-6 border-b border-[#1E3A7B]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-[10px] flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #3B72F0 0%, #1E3A8A 100%)", boxShadow: "0 4px 12px rgba(37,99,235,0.4)" }}>
            <span className="text-white text-[11px] font-extrabold tracking-tight">XYZ</span>
          </div>
          <div>
            <p className="text-[13px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Company</p>
            <p className="text-[9px] text-[#4A6FA5] font-medium">Room Booking System</p>
          </div>
        </div>
      </div>

      {/* New Booking CTA */}
      <div className="px-4 py-4">
        <button onClick={onBook}
          className="w-full flex items-center justify-center gap-2 text-[12px] font-bold text-white py-3 rounded-xl transition-all active:scale-[0.97]"
          style={{ background: "linear-gradient(135deg, #059669 0%, #047857 100%)", boxShadow: "0 4px 16px rgba(5,150,105,0.45)" }}>
          <Plus size={15} /> Đặt phòng mới
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 space-y-0.5">
        <p className="text-[8px] font-bold text-[#3A5A90] uppercase tracking-widest px-3 pb-2 pt-1">Menu chính</p>
        {NAV_ITEMS.map(({ id, label, icon: Icon, badge }) => (
          <button key={id} onClick={() => setTab(id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all group ${
              tab === id
                ? "bg-[#2563EB] text-white shadow-lg"
                : "text-[#A8BDD4] hover:bg-[#1A2E6B] hover:text-white"
            }`}>
            <Icon size={16} className="flex-shrink-0" />
            <span className="text-[12px] font-semibold flex-1">{label}</span>
            {badge != null && (
              <span className={`text-[9px] font-extrabold w-5 h-5 flex items-center justify-center rounded-full ${
                tab === id ? "bg-white text-[#1E3A8A]" : "bg-[#2563EB] text-white"
              }`}>{badge}</span>
            )}
          </button>
        ))}

        {/* Divider */}
        <div className="mx-2 my-3 border-t border-[#1E3A7B]" />

        <p className="text-[8px] font-bold text-[#3A5A90] uppercase tracking-widest px-3 pb-2">Thống kê nhanh</p>
        {[
          { label: "Phòng trống", value: `${rooms.filter(r => r.status === "available").length}/${rooms.length}`, color: "#059669" },
          { label: "Họp hôm nay", value: `${bookings.filter(b => b.day === 0).length}`, color: "#2563EB" },
          { label: "Chờ duyệt", value: `${bookings.filter(b => b.status === "pending").length}`, color: "#D97706" },
        ].map(({ label, value, color }) => (
          <div key={label} className="flex items-center justify-between px-3 py-2">
            <span className="text-[11px] text-[#6B8DB8]">{label}</span>
            <span className="text-[12px] font-bold" style={{ color }}>{value}</span>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="px-4 py-4 border-t border-[#1E3A7B]">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={onOpenProfile}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #3B72F0 0%, #1A3480 100%)", boxShadow: "0 2px 8px rgba(37,99,235,0.3)" }}>
            <span className="text-white text-[10px] font-bold">
              {user ? user.FullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'JD'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[12px] font-bold text-white leading-tight group-hover:text-[#3B72F0] transition-colors">{user ? user.FullName : 'Jane Doe'}</p>
            <p className="text-[10px] text-[#4A6FA5]">Product Manager</p>
          </div>
          <button className="w-7 h-7 rounded-lg group-hover:bg-[#1A2E6B] flex items-center justify-center text-[#4A6FA5] group-hover:text-white transition-colors">
            <MoreHorizontal size={15} />
          </button>
        </div>
      </div>
    </aside>
  );
}
