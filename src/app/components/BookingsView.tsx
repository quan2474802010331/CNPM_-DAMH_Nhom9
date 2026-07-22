import { useState } from "react";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { Booking, BookingStatus, Room } from "../types";
import { DATES, DAYS_FULL } from "../data";
import { AMENITY_ICON, fmtTime } from "../utils";

interface BookingsViewProps {
  bookings: Booking[];
  rooms: Room[];
  onEdit: (booking: Booking) => void;
  onCancel: (bookingId: number) => void;
}

export function BookingsView({ bookings, rooms, onEdit, onCancel }: BookingsViewProps) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  const myBookings = bookings.filter(b => b.organizer === "Bạn");
  const filteredBookings = tab === "upcoming" 
    ? myBookings.filter(b => b.day >= 0) // simplify logic for mockup
    : myBookings.filter(b => b.day < 0); 

  const statusStyle: Record<BookingStatus, { label: string; cls: string }> = {
    confirmed: { label: "Đã xác nhận", cls: "bg-[#ECFDF5] text-[#059669]" },
    pending:   { label: "Chờ duyệt",   cls: "bg-[#FFFBEB] text-[#D97706]" },
    cancelled: { label: "Đã hủy",      cls: "bg-[#FFF1F2] text-[#E11D48]" },
  };

  return (
    <div className="p-8 overflow-y-auto h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-extrabold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Lịch đặt phòng của tôi</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">{myBookings.length} cuộc họp trong tuần này</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-[#F0F4FF] rounded-xl p-1 w-fit border border-[#DDE5F4] mb-6">
        {(["upcoming", "past"] as const).map(t => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-6 py-2.5 rounded-lg text-[12px] font-semibold transition-all ${tab === t ? "bg-white text-[#1E3A8A] shadow-sm" : "text-[#64748B] hover:text-[#0F172A]"}`}>
            {t === "upcoming" ? "Sắp diễn ra" : "Đã qua"}
          </button>
        ))}
      </div>

      {/* Booking cards */}
      <div className="space-y-4">
        {filteredBookings.length === 0 ? (
          <div className="py-12 text-center text-[#64748B] text-[14px]">
            Không có cuộc họp nào trong danh sách này.
          </div>
        ) : filteredBookings.map(b => {
          const room = rooms.find(r => r.id === b.roomId);
          const s = statusStyle[b.status];
          return (
            <div key={b.id} className="bg-white rounded-2xl border border-[#E8EFF8] overflow-hidden hover:shadow-md transition-all"
              style={{ boxShadow: "0 2px 8px rgba(15,28,74,0.05)" }}>
              <div className="flex">
                {/* Color strip */}
                <div className="w-1.5 flex-shrink-0" style={{ backgroundColor: b.color }} />

                {/* Room photo */}
                {room && (
                  <div className="w-[120px] flex-shrink-0 overflow-hidden bg-[#E2E8F0]">
                    <img src={room.photo} alt={room.name} className="w-full h-full object-cover" />
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="text-[15px] font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{b.title}</h3>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${s.cls}`}>{s.label}</span>
                      </div>
                      <div className="flex items-center gap-4 text-[12px] text-[#64748B]">
                        <span className="flex items-center gap-1.5"><CalendarDays size={13} />{DAYS_FULL[b.day]}, {DATES[b.day]}/07/2026</span>
                        <span className="flex items-center gap-1.5"><Clock size={13} />{fmtTime(b.start)} – {fmtTime(b.end)}</span>
                        <span className="flex items-center gap-1.5"><MapPin size={13} />{b.roomName} · {b.floor}</span>
                        <span className="flex items-center gap-1.5"><Users size={13} />{b.attendees} người</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      {b.status !== "cancelled" && (
                        <>
                          <button onClick={() => onEdit(b)} className="text-[11px] font-semibold text-[#2563EB] border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] px-3 py-2 rounded-xl transition-colors">
                            Chỉnh sửa
                          </button>
                          <button onClick={() => {
                            if (window.confirm("Bạn có chắc chắn muốn hủy đặt phòng này?")) {
                              onCancel(b.id);
                            }
                          }} className="text-[11px] font-semibold text-[#E11D48] border border-[#FECDD3] bg-[#FFF1F2] hover:bg-[#FFE4E6] px-3 py-2 rounded-xl transition-colors">
                            Hủy đặt
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Amenities */}
                  {room && (
                    <div className="flex gap-2 mt-3">
                      {room.amenities.slice(0, 4).map(a => (
                        <span key={a} className="flex items-center gap-1 text-[10px] text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-1 rounded-lg">
                          {AMENITY_ICON[a]}{a}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
