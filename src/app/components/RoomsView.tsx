import { useState } from "react";
import { Clock, Search, Star, Users } from "lucide-react";
import { Room, RoomStatus } from "../types";
import { AMENITY_ICON } from "../utils";

interface RoomsViewProps {
  rooms: Room[];
  onBook: (room: Room) => void;
  globalSearchQ: string;
}

export function RoomsView({ rooms, onBook, globalSearchQ }: RoomsViewProps) {
  const [statusFilter, setStatusFilter] = useState("all");
  const [capFilter, setCapFilter] = useState("all");
  const [localSearchQ, setLocalSearchQ] = useState("");

  const activeSearch = globalSearchQ || localSearchQ;

  const filtered = rooms.filter(r => {
    if (statusFilter !== "all" && r.status !== statusFilter) return false;
    if (capFilter === "small" && r.capacity > 6) return false;
    if (capFilter === "medium" && (r.capacity < 7 || r.capacity > 15)) return false;
    if (capFilter === "large" && r.capacity < 16) return false;
    if (activeSearch && !r.name.toLowerCase().includes(activeSearch.toLowerCase()) && !r.building.toLowerCase().includes(activeSearch.toLowerCase())) return false;
    return true;
  });

  const statusLabel: Record<RoomStatus, string> = { available: "Còn trống", busy: "Đang dùng", maintenance: "Bảo trì" };

  return (
    <div className="p-8 overflow-y-auto h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-extrabold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Danh sách phòng họp</h1>
          <p className="text-[13px] text-[#64748B] mt-0.5">{rooms.filter(r => r.status === "available").length} phòng đang trống • {rooms.length} phòng tổng cộng</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-2 bg-white border border-[#E2E8F0] rounded-xl px-3 py-2.5 flex-1 max-w-[260px]"
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
          <Search size={14} className="text-[#94A3B8]" />
          <input className="bg-transparent text-[13px] text-[#0F172A] placeholder-[#94A3B8] outline-none flex-1"
            placeholder="Tìm phòng…"
            value={localSearchQ} onChange={e => setLocalSearchQ(e.target.value)} />
        </div>

        <div className="flex items-center bg-white border border-[#E2E8F0] rounded-xl p-1" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
          {[["all","Tất cả"],["available","Còn trống"],["busy","Đang dùng"]].map(([v, l]) => (
            <button key={v} onClick={() => setStatusFilter(v)}
              className={`px-4 py-2 rounded-lg text-[12px] font-medium transition-all ${statusFilter === v ? "bg-[#1E3A8A] text-white shadow-sm" : "text-[#64748B] hover:text-[#0F172A]"}`}>
              {l}
            </button>
          ))}
        </div>

        <div className="flex items-center bg-white border border-[#E2E8F0] rounded-xl p-1" style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.05)" }}>
          {[["all","Mọi quy mô"],["small","≤ 6 người"],["medium","7–15"],["large","16+"]].map(([v, l]) => (
            <button key={v} onClick={() => setCapFilter(v)}
              className={`px-3 py-2 rounded-lg text-[12px] font-medium transition-all ${capFilter === v ? "bg-[#1E3A8A] text-white shadow-sm" : "text-[#64748B] hover:text-[#0F172A]"}`}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Room cards grid */}
      <div className="grid grid-cols-3 gap-5">
        {filtered.map(room => (
          <div key={room.id} className="bg-white rounded-2xl overflow-hidden border border-[#E8EFF8] hover:shadow-xl transition-all group"
            style={{ boxShadow: "0 2px 8px rgba(15,28,74,0.06)" }}>
            {/* Photo */}
            <div className="relative overflow-hidden h-[180px] bg-[#E2E8F0]">
              <img src={room.photo} alt={room.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              {/* Status badge */}
              <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                room.status === "available" ? "bg-[#ECFDF5]/90 text-[#059669] border-[#A7F3D0]" :
                room.status === "busy"      ? "bg-[#EFF6FF]/90 text-[#2563EB] border-[#BFDBFE]" :
                                             "bg-[#FEF3C7]/90 text-[#D97706] border-[#FDE68A]"
              }`}>{statusLabel[room.status]}</span>
              {/* Rating */}
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/40 backdrop-blur-sm rounded-full px-2 py-1">
                <Star size={10} className="text-[#FBBF24] fill-[#FBBF24]" />
                <span className="text-[10px] font-bold text-white">{room.rating}</span>
              </div>
              {/* Floor tag */}
              <div className="absolute bottom-3 left-3">
                <span className="text-[11px] font-semibold text-white">{room.floor} · {room.building}</span>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-[15px] font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Phòng {room.name}
                </h3>
                <div className="flex items-center gap-1 text-[#64748B]">
                  <Users size={13} />
                  <span className="text-[12px] font-semibold">{room.capacity}</span>
                </div>
              </div>

              <p className="text-[11px] text-[#94A3B8] mb-3 leading-relaxed">{room.description}</p>

              {/* Amenities */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {room.amenities.map(a => (
                  <span key={a} className="flex items-center gap-1 text-[10px] text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] px-2 py-1 rounded-lg font-medium">
                    {AMENITY_ICON[a]}{a}
                  </span>
                ))}
              </div>

              {/* Next available */}
              {room.status !== "available" && (
                <p className="text-[11px] text-[#94A3B8] mb-3 flex items-center gap-1">
                  <Clock size={11} />Trống lúc: <span className="font-semibold text-[#64748B]">{room.nextAvailable}</span>
                </p>
              )}

              {/* CTA */}
              <button
                onClick={() => room.status !== "maintenance" && onBook(room)}
                disabled={room.status === "maintenance"}
                className={`w-full py-2.5 rounded-xl text-[12px] font-semibold transition-all active:scale-[0.98] ${
                  room.status === "maintenance"
                    ? "bg-[#F1F5F9] text-[#94A3B8] cursor-not-allowed"
                    : room.status === "available"
                    ? "bg-[#1E3A8A] hover:bg-[#2563EB] text-white"
                    : "bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] border border-[#BFDBFE]"
                }`}>
                {room.status === "maintenance" ? "Đang bảo trì" : room.status === "available" ? "Đặt phòng ngay" : "Đặt cho lần sau"}
              </button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-3 py-12 text-center text-[#64748B] text-[14px]">
            Không tìm thấy phòng họp phù hợp.
          </div>
        )}
      </div>
    </div>
  );
}
