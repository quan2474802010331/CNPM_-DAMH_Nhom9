import { Building2, CalendarCheck, CalendarDays, Clock, MapPin, Plus, TrendingUp, Users, Zap } from "lucide-react";
import { Booking, Room } from "../types";
import { DAYS_FULL, DATES } from "../data";
import { fmtTime } from "../utils";
import { BookingsChart } from "./BookingsChart";

interface DashboardViewProps {
  bookings: Booking[];
  rooms: Room[];
  onBook: (room?: Room) => void;
  onNavigateToBookings: () => void;
}

export function DashboardView({ bookings, rooms, onBook, onNavigateToBookings }: DashboardViewProps) {
  const todayBookings = bookings.filter(b => b.day === 0).sort((a, b) => a.start - b.start);
  const myBookings = bookings.filter(b => b.organizer === "Bạn");

  return (
    <div className="p-8 space-y-8 overflow-y-auto h-full">
      {/* Hero row */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[13px] text-[#64748B] font-medium">Thứ Hai, 07 tháng 7 năm 2026</p>
          <h1 className="text-[28px] font-extrabold text-[#0F172A] mt-1 leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Xin chào, Jane 👋
          </h1>
          <p className="text-[14px] text-[#64748B] mt-1">Bạn có <span className="font-semibold text-[#2563EB]">{todayBookings.filter(b => b.organizer === "Bạn").length} cuộc họp</span> hôm nay.</p>
        </div>
        <button onClick={() => onBook()}
          className="flex items-center gap-2 px-5 py-3 text-white font-semibold text-[13px] rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
          style={{ background: "linear-gradient(135deg, #2563EB 0%, #1E3A8A 100%)", boxShadow: "0 6px 20px rgba(37,99,235,0.35)" }}>
          <Plus size={16} /> Đặt phòng mới
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Cuộc họp hôm nay", value: todayBookings.length.toString(), sub: "+1 so với hôm qua", icon: CalendarCheck, color: "#2563EB", bg: "#EFF6FF" },
          { label: "Phòng đang trống", value: `${rooms.filter(r => r.status === "available").length}/${rooms.length}`, sub: `${rooms.filter(r => r.status === "busy").length} đang được dùng`, icon: Building2, color: "#059669", bg: "#ECFDF5" },
          { label: "Giờ họp tuần này", value: "12.5h", sub: "Trung bình 2.5h/ngày", icon: Clock, color: "#7C3AED", bg: "#F5F3FF" },
          { label: "Tỷ lệ sử dụng", value: "78%", sub: "+4% so với tuần trước", icon: TrendingUp, color: "#D97706", bg: "#FFFBEB" },
        ].map(({ label, value, sub, icon: Icon, color, bg }) => (
          <div key={label} className="bg-white rounded-2xl p-5 border border-[#E8EFF8] hover:shadow-lg transition-all"
            style={{ boxShadow: "0 2px 8px rgba(15,28,74,0.06)" }}>
            <div className="flex items-start justify-between mb-3">
              <p className="text-[11px] font-semibold text-[#94A3B8] uppercase tracking-wider leading-tight pr-2">{label}</p>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: bg }}>
                <Icon size={16} style={{ color }} />
              </div>
            </div>
            <p className="text-[26px] font-extrabold text-[#0F172A] leading-none" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{value}</p>
            <p className="text-[11px] text-[#94A3B8] mt-2">{sub}</p>
          </div>
        ))}
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-6">
        {/* Today timeline */}
        <div className="col-span-2 bg-white rounded-2xl border border-[#E8EFF8] overflow-hidden" style={{ boxShadow: "0 2px 8px rgba(15,28,74,0.06)" }}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#F1F5F9]">
            <h2 className="text-[14px] font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Lịch hôm nay — Thứ Hai, 07/07
            </h2>
            <span className="text-[11px] text-[#2563EB] font-semibold bg-[#EFF6FF] px-3 py-1 rounded-full">
              {todayBookings.length} cuộc họp
            </span>
          </div>

          {/* Timeline */}
          <div className="px-6 py-4 space-y-3">
            {todayBookings.length === 0 ? (
              <div className="py-12 text-center">
                <CalendarCheck size={32} className="text-[#CBD5E1] mx-auto mb-3" />
                <p className="text-[13px] text-[#94A3B8]">Không có cuộc họp nào hôm nay</p>
              </div>
            ) : todayBookings.map(b => {
              const dur = b.end - b.start;
              const isNow = b.start <= 9.25 && b.end > 9.25;
              return (
                <div key={b.id} className={`flex gap-4 p-4 rounded-xl border transition-all cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                  isNow ? "border-[#2563EB] bg-[#EFF6FF]" : "border-[#F1F5F9] bg-[#FAFCFF] hover:border-[#BFDBFE]"
                }`}>
                  {/* Time */}
                  <div className="flex-shrink-0 w-16 text-right">
                    <p className="text-[11px] font-bold text-[#0F172A]">{fmtTime(b.start)}</p>
                    <p className="text-[10px] text-[#94A3B8]">{fmtTime(b.end)}</p>
                    {isNow && <span className="text-[8px] font-bold text-[#2563EB] bg-[#DBEAFE] px-1.5 py-0.5 rounded-full mt-1 inline-block">Ngay bây giờ</span>}
                  </div>

                  {/* Accent bar */}
                  <div className="w-1 rounded-full flex-shrink-0 my-0.5" style={{ backgroundColor: b.color }} />

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#0F172A]">{b.title}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-[11px] text-[#64748B]">
                        <MapPin size={11} />{b.roomName} · {b.floor}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-[#64748B]">
                        <Users size={11} />{b.attendees} người
                      </span>
                      <span className="text-[11px] text-[#94A3B8]">{Math.round(dur * 60)} phút</span>
                    </div>
                  </div>

                  {b.organizer === "Bạn" && (
                    <button className="flex-shrink-0 text-[10px] font-semibold text-[#2563EB] hover:underline"
                            onClick={(e) => { e.stopPropagation(); onNavigateToBookings(); }}>
                      Chi tiết
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-5">
          {/* Chart */}
          <BookingsChart />

          {/* Quick book widget */}
          <div className="bg-gradient-to-br from-[#1E3A8A] to-[#1E40AF] rounded-2xl p-5 text-white shadow-lg">
            <div className="flex items-center gap-2 mb-3">
              <Zap size={16} className="text-[#93C5FD]" />
              <p className="text-[12px] font-semibold text-[#93C5FD] uppercase tracking-wider">Đặt nhanh</p>
            </div>
            <p className="text-[14px] font-bold mb-4">Cần phòng ngay bây giờ?</p>
            <div className="space-y-2.5">
              {rooms.filter(r => r.status === "available").slice(0, 3).map(r => (
                <button key={r.id} onClick={() => onBook(r)}
                  className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 rounded-xl px-3 py-2.5 text-left transition-all active:scale-[0.98]">
                  <div>
                    <p className="text-[12px] font-semibold">{r.name}</p>
                    <p className="text-[10px] text-[#93C5FD]">{r.floor} · {r.capacity} người</p>
                  </div>
                  <div className="w-7 h-7 bg-[#059669] rounded-full flex items-center justify-center">
                    <Plus size={13} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* My upcoming */}
          <div className="bg-white rounded-2xl border border-[#E8EFF8] overflow-hidden" style={{ boxShadow: "0 2px 8px rgba(15,28,74,0.06)" }}>
            <div className="px-4 py-3.5 border-b border-[#F1F5F9] flex items-center justify-between">
              <h3 className="text-[13px] font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Lịch của tôi</h3>
              <button onClick={onNavigateToBookings} className="text-[10px] text-[#2563EB] font-semibold hover:underline">Xem tất cả</button>
            </div>
            <div className="px-4 py-2 divide-y divide-[#F8FAFC]">
              {myBookings.length === 0 ? (
                <p className="py-4 text-center text-[12px] text-[#94A3B8]">Bạn chưa có cuộc họp nào sắp tới.</p>
              ) : myBookings.slice(0, 4).map(b => (
                <div key={b.id} className="py-3 flex items-center gap-3 cursor-pointer hover:bg-[#F8FAFC] transition-colors rounded-lg px-2 -mx-2" onClick={onNavigateToBookings}>
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${b.color}18` }}>
                    <CalendarDays size={15} style={{ color: b.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-[#0F172A] truncate">{b.title}</p>
                    <p className="text-[10px] text-[#94A3B8]">{DAYS_FULL[b.day]}, {DATES[b.day]}/07 · {fmtTime(b.start)}</p>
                  </div>
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: b.color }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
