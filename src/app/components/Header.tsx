import { Bell, ChevronDown, Search } from "lucide-react";
import { User } from "../types";

interface HeaderProps {
  onSearch: (q: string) => void;
  user?: User;
  onOpenProfile?: () => void;
}

export function Header({ onSearch, user, onOpenProfile }: HeaderProps) {
  return (
    <header className="h-[60px] bg-white border-b border-[#E4EAF4] flex items-center px-6 gap-4 flex-shrink-0 z-10"
      style={{ boxShadow: "0 1px 4px rgba(15,28,74,0.06)" }}>
      <div className="flex-1">
        <div className="flex items-center gap-2 bg-[#F0F4FF] border border-[#DDE5F4] rounded-xl px-4 py-2.5 max-w-[320px]">
          <Search size={14} className="text-[#94A3B8]" />
          <input className="bg-transparent text-[13px] text-[#0F172A] placeholder-[#94A3B8] outline-none flex-1"
            placeholder="Tìm phòng, cuộc họp…"
            onChange={e => onSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={() => alert('Không có thông báo mới!')} className="relative w-9 h-9 rounded-xl hover:bg-[#F0F4FF] flex items-center justify-center text-[#64748B] border border-transparent hover:border-[#DDE5F4] transition-all">
          <Bell size={17} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-[#EF4444] rounded-full border-2 border-white" />
        </button>
        <div className="h-6 w-px bg-[#E4EAF4]" />
        <div onClick={onOpenProfile} className="flex items-center gap-2.5 cursor-pointer hover:bg-[#F0F4FF] px-3 py-2 rounded-xl transition-colors">
          <div className="w-7 h-7 rounded-full flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #3B72F0 0%, #1A3480 100%)" }}>
            <span className="text-white text-[9px] font-bold">
              {user ? user.FullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'JD'}
            </span>
          </div>
          <span className="text-[12px] font-semibold text-[#0F172A]">{user ? user.FullName : 'Jane Doe'}</span>
          <ChevronDown size={13} className="text-[#94A3B8]" />
        </div>
      </div>
    </header>
  );
}
