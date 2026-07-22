import { ChevronLeft, ChevronRight, Users } from "lucide-react";
import { Booking } from "../types";
import { CAL_START, DATES, DAYS_SHORT, HOURS, HOUR_H } from "../data";
import { fmtHour, timeToY } from "../utils";

interface CalendarViewProps {
  bookings: Booking[];
}

export function CalendarView({ bookings }: CalendarViewProps) {
  const colorFor = (b: Booking) => {
    const map: Record<string, { bg: string; border: string; text: string }> = {
      "#2563EB": { bg: "#EFF6FF", border: "#2563EB", text: "#1E40AF" },
      "#059669": { bg: "#ECFDF5", border: "#059669", text: "#065F46" },
      "#D97706": { bg: "#FFFBEB", border: "#D97706", text: "#92400E" },
      "#94A3B8": { bg: "#F8FAFC", border: "#CBD5E1", text: "#475569" },
    };
    return map[b.color] ?? map["#94A3B8"];
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Toolbar */}
      <div className="bg-white border-b border-[#E4EAF4] px-6 py-3.5 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex bg-[#F0F4FF] rounded-xl p-1 border border-[#DDE5F4]">
            {["Tuần", "Tháng", "Ngày"].map((v, i) => (
              <button key={v} className={`px-4 py-2 rounded-lg text-[12px] font-medium transition-all ${i === 0 ? "bg-white text-[#1E3A8A] shadow-sm" : "text-[#64748B] hover:text-[#0F172A]"}`}>{v}</button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button className="w-8 h-8 border border-[#E2E8F0] bg-white rounded-lg flex items-center justify-center text-[#64748B] hover:border-[#BFDBFE] transition-colors">
              <ChevronLeft size={15} />
            </button>
            <span className="text-[14px] font-bold text-[#0F172A] min-w-[180px] text-center" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Tháng 7, 2026 — Tuần 28
            </span>
            <button className="w-8 h-8 border border-[#E2E8F0] bg-white rounded-lg flex items-center justify-center text-[#64748B] hover:border-[#BFDBFE] transition-colors">
              <ChevronRight size={15} />
            </button>
            <button className="text-[12px] text-[#2563EB] font-semibold hover:underline px-2">Hôm nay</button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4">
          {[
            { label: "Của tôi", color: "#2563EB" },
            { label: "Nhóm", color: "#059669" },
            { label: "Đối tác", color: "#D97706" },
            { label: "Đã khóa", color: "#CBD5E1" },
          ].map(({ label, color }) => (
            <div key={label} className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: color }} />
              <span className="text-[11px] font-medium text-[#94A3B8]">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-auto bg-white">
        {/* Day headers */}
        <div className="flex sticky top-0 z-10 bg-white border-b border-[#E8EFF8]">
          <div className="w-[68px] flex-shrink-0 border-r border-[#F1F5F9]" />
          {DAYS_SHORT.map((day, i) => {
            const isToday = i === 0;
            const isWeekend = i >= 5;
            return (
              <div key={day}
                className={`flex-1 py-3 text-center border-l border-[#F1F5F9] ${isToday ? "bg-[#F7F9FF]" : ""}`}>
                <p className={`text-[9px] font-bold uppercase tracking-widest ${isWeekend ? "text-[#CBD5E1]" : "text-[#94A3B8]"}`}>{day}</p>
                <div className={`text-[16px] font-extrabold mt-1 mx-auto leading-none ${isWeekend ? "text-[#CBD5E1]" : ""}`}
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  {isToday ? (
                    <div className="w-8 h-8 bg-[#2563EB] text-white rounded-full flex items-center justify-center mx-auto text-[13px]">{DATES[i]}</div>
                  ) : (
                    <span className={isWeekend ? "text-[#CBD5E1]" : "text-[#0F172A]"}>{DATES[i]}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Time + events */}
        <div className="flex">
          <div className="w-[68px] flex-shrink-0 bg-white border-r border-[#F1F5F9]">
            {HOURS.map((h) => (
              <div key={h} style={{ height: `${HOUR_H}px` }} className="flex items-start justify-end pr-3 pt-2">
                <span className="text-[9px] font-medium text-[#B8C4D8]">{fmtHour(h)}</span>
              </div>
            ))}
          </div>

          {DAYS_SHORT.map((day, dayIdx) => {
            const isToday = dayIdx === 0;
            const isWeekend = dayIdx >= 5;
            return (
              <div key={day}
                className={`flex-1 relative border-l border-[#F1F5F9] ${isToday ? "bg-[#FAFBFF]" : isWeekend ? "bg-[#FBFCFE]" : ""}`}
                style={{ height: `${HOURS.length * HOUR_H}px` }}>
                {HOURS.map((_, i) => (
                  <div key={i} className="absolute inset-x-0 cursor-pointer hover:bg-[#2563EB]/5 transition-colors" style={{ top: `${i * HOUR_H}px`, height: HOUR_H }}>
                    <div className="border-t border-[#F1F5F9]" />
                    <div className="border-t border-dashed border-[#F8FAFD]" style={{ marginTop: `${HOUR_H / 2}px` }} />
                  </div>
                ))}

                {isToday && (
                  <div className="absolute inset-x-0 z-10 flex items-center pointer-events-none" style={{ top: `${timeToY(9.25)}px` }}>
                    <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444] -ml-1.5 flex-shrink-0 shadow-sm" />
                    <div className="flex-1 h-[2px] bg-[#EF4444] opacity-60" />
                  </div>
                )}

                {bookings.filter(b => b.day === dayIdx).map(b => {
                  const c = colorFor(b);
                  const top = timeToY(b.start);
                  const height = (b.end - b.start) * HOUR_H - 3;
                  return (
                    <div key={b.id}
                      className="absolute left-1 right-1 rounded-xl px-2 pt-1.5 pb-1 cursor-pointer overflow-hidden border-l-[3px] hover:brightness-95 hover:shadow-md transition-all active:scale-[0.98]"
                      style={{ top, height, backgroundColor: c.bg, borderLeftColor: c.border }}>
                      <p className="text-[10px] font-bold leading-tight truncate" style={{ color: c.text }}>{b.title}</p>
                      {height > 32 && <p className="text-[8px] mt-0.5 truncate" style={{ color: c.border }}>{b.roomName}</p>}
                      {height > 48 && (
                        <div className="flex items-center gap-1 mt-0.5">
                          <Users size={8} style={{ color: c.border }} />
                          <span className="text-[8px]" style={{ color: c.border }}>{b.attendees}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
