import { useState } from "react";
import { CheckCircle2, X } from "lucide-react";
import { User } from "../types";

interface ProfileModalProps {
  user: User;
  onClose: () => void;
  onSave: (user: User) => void;
}

export function ProfileModal({ user, onClose, onSave }: ProfileModalProps) {
  const [form, setForm] = useState({
    FullName: user.FullName || "",
    Email: user.Email || "",
    Phone: user.Phone || ""
  });

  const handleConfirm = () => {
    onSave({
      ...user,
      ...form
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center bg-[#0F1C4A]/60 backdrop-blur-sm">
      <div className="bg-white w-full sm:w-[480px] rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#F1F5F9]">
          <div>
            <h2 className="text-[16px] font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Cấu hình tài khoản
            </h2>
            <p className="text-[11px] text-[#94A3B8] mt-0.5">Quản lý thông tin cá nhân của bạn</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 rounded-full hover:bg-[#F1F5F9] flex items-center justify-center text-[#64748B]">
            <X size={16} />
          </button>
        </div>

        <div className="px-6 py-5 space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Họ và tên *</label>
            <input
              className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
              placeholder="VD: Nguyễn Văn A"
              value={form.FullName}
              onChange={e => setForm(f => ({ ...f, FullName: e.target.value }))}
            />
          </div>
          
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Email *</label>
            <input
              type="email"
              className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
              placeholder="VD: email@company.com"
              value={form.Email}
              onChange={e => setForm(f => ({ ...f, Email: e.target.value }))}
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wider mb-1.5">Số điện thoại</label>
            <input
              className="w-full border border-[#E2E8F0] rounded-xl px-4 py-3 text-[13px] text-[#0F172A] outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 transition-all"
              placeholder="VD: 0987654321"
              value={form.Phone}
              onChange={e => setForm(f => ({ ...f, Phone: e.target.value }))}
            />
          </div>

          <div className="flex gap-3 mt-6">
            <button onClick={onClose} className="flex-1 py-3.5 border border-[#E2E8F0] text-[#64748B] font-medium text-[13px] rounded-xl hover:bg-[#F8FAFD] transition-all flex items-center justify-center gap-2">
              Hủy bỏ
            </button>
            <button onClick={handleConfirm}
              className="flex-1 flex-grow py-3.5 bg-[#059669] hover:bg-[#047857] text-white font-semibold text-[13px] rounded-xl transition-all flex items-center justify-center gap-2">
              <CheckCircle2 size={15} /> Lưu thay đổi
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
