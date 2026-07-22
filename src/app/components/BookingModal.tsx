import { useState } from "react";
import { ArrowRight, Check, CheckCircle2, ChevronLeft, X } from "lucide-react";
import { Room, Booking } from "../types";
import { AMENITY_ICON } from "../utils";

interface BookingModalProps {
  room?: Room;
  rooms: Room[];
  onClose: () => void;
  onSave: (booking: Omit<Booking, "id">) => void;
}

export function BookingModal({ room, rooms, onClose, onSave }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    title: "", date: "2026-07-07", startTime: "09:00",
    endTime: "10:00", attendees: "5", notes: "",
    roomId: room?.id ?? 1,
  });
  const [done, setDone] = useState(false);

  const selectedRoom = rooms.find(r => r.id === form.roomId) ?? rooms[0];

  const handleConfirm = () => {
    // Parse start and end time to decimal hours
    const [startH, startM] = form.startTime.split(":").map(Number);
    const startDecimal = startH + (startM / 60);
    const [endH, endM] = form.endTime.split(":").map(Number);
    const endDecimal = endH + (endM / 60);
    
    // Create booking object
    onSave({
      title: form.title || "Cuộc họp mới",
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      floor: selectedRoom.floor,
      day: 0, // Mock to Monday for now
      start: startDecimal,
      end: Math.max(startDecimal + 0.25, endDecimal), // Ensure end > start
      attendees: parseInt(form.attendees || "1"),
      organizer: "Bạn",
      status: "confirmed",
      color: "#059669"
    });
    setDone(true);
  };

  if (done) return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1C4A]/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-10 w-[420px] text-center shadow-2xl">
        <div className="w-16 h-16 bg-[#ECFDF5] rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={32} className="text-[#059669]" />
        </div>
        <h2 className="text-[20px] font-bold text-[#0F172A] mb-2" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
          Đặt phòng thành công!
        </h2>
        <p className="text-[13px] text-[#64748B] mb-1">{form.title || "Cuộc họp mới"}</p>
        <p className="text-[13px] text-[#64748B] mb-6">{selectedRoom.name} · {selectedRoom.floor} · {form.startTime}</p>
        <div className="flex gap-3">
          <button onClick={onClose} className="flex-1 py-3 border border-[#E2E8F0] rounded-xl text-[13px] font-medium text-[#64748B] hover:bg-[#F8FAFD]">
            Đóng
          </button>
          <button onClick={onClose} className="flex-1 py-3 bg-[#1E3A8A] text-white rounded-xl text-[13px] font-semibold hover:bg-[#2563EB]">
            Xem lịch
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-[#0F1C4A]/60 backdrop-blur-sm">
      <div className="bg-white w-full sm:w-[560px] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#F1F5F9]">
          <div>
            <h2 className="text-[16px] font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Đặt phòng họp
            </h2>
            <p className="text-[11px] text-[#94A3B8] mt-0.5">Bước {step} / 2</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#F1F5F9] flex items-center justify-center text-[#64748B]">
            <X size={16} />
          </button>
        </div>

        {/* Progress */}
        <div className="h-1 bg-[#F1F5F9]">
          <div className="h-full bg-[#2563EB] transition-all duration-300" style={{ width: step === 1 ? "50%" : "100%" }} />
        </div>

        {step === 1 ? (
          <div className="px-6 py-5 space-y-4">
            <div>
              <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Tiêu đề cuộc họp *</label>
              <input
                className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
                placeholder="VD: Họp nhóm dự án Q4"
                value={form.title}
                onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Ngày họp</label>
                <input type="date" className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] transition-all"
                  value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Giờ bắt đầu</label>
                <input type="time" className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] transition-all"
                  value={form.startTime} onChange={e => setForm(f => ({ ...f, startTime: e.target.value }))} />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Giờ kết thúc</label>
                <input type="time" className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] transition-all"
                  value={form.endTime} onChange={e => setForm(f => ({ ...f, endTime: e.target.value }))} />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Số người tham dự</label>
                <input type="number" min="1" max="50" className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] transition-all"
                  value={form.attendees} onChange={e => setForm(f => ({ ...f, attendees: e.target.value }))} />
              </div>
            </div>

            <button onClick={() => setStep(2)}
              className="w-full py-3.5 bg-[#1E3A8A] hover:bg-[#2563EB] text-white font-semibold text-[13px] rounded-xl transition-all flex items-center justify-center gap-2">
              Tiếp theo — Chọn phòng <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <div className="px-6 py-5">
            <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-3">Chọn phòng phù hợp</p>
            <div className="space-y-2.5 max-h-[320px] overflow-y-auto pr-1">
              {rooms.filter(r => r.status !== "maintenance" && r.capacity >= parseInt(form.attendees || "1")).map(r => (
                <div key={r.id} onClick={() => setForm(f => ({ ...f, roomId: r.id }))}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                    form.roomId === r.id
                      ? "border-[#2563EB] bg-[#EFF6FF]"
                      : "border-[#F1F5F9] hover:border-[#BFDBFE] bg-white"
                  }`}>
                  <img src={r.photo} alt={r.name} className="w-14 h-14 rounded-lg object-cover flex-shrink-0 bg-[#E2E8F0]" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-[13px] font-semibold text-[#0F172A]">{r.name}</p>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${r.status === "available" ? "bg-[#ECFDF5] text-[#059669]" : "bg-[#FEF3C7] text-[#D97706]"}`}>
                        {r.status === "available" ? "Còn trống" : r.nextAvailable}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#94A3B8] mt-0.5">{r.floor} · {r.building} · {r.capacity} người</p>
                    <div className="flex gap-1.5 mt-1">
                      {r.amenities.slice(0, 3).map(a => (
                        <span key={a} className="flex items-center gap-1 text-[9px] text-[#64748B] bg-[#F8FAFC] border border-[#E2E8F0] px-1.5 py-0.5 rounded-md">
                          {AMENITY_ICON[a]}{a}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                    form.roomId === r.id ? "border-[#2563EB] bg-[#2563EB]" : "border-[#CBD5E1]"
                  }`}>
                    {form.roomId === r.id && <Check size={11} className="text-white" />}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Ghi chú thêm</label>
              <textarea rows={2} className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] resize-none transition-all"
                placeholder="Cần chuẩn bị thêm gì không?" value={form.notes}
                onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} />
            </div>

            <div className="flex gap-3 mt-4">
              <button onClick={() => setStep(1)} className="flex-1 py-3.5 border border-[#E2E8F0] text-[#64748B] font-medium text-[13px] rounded-xl hover:bg-[#F8FAFD] transition-all flex items-center justify-center gap-2">
                <ChevronLeft size={14} /> Quay lại
              </button>
              <button onClick={handleConfirm}
                className="flex-2 flex-grow py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-semibold text-[13px] rounded-xl transition-all flex items-center justify-center gap-2">
                <CheckCircle2 size={15} /> Xác nhận đặt phòng
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
