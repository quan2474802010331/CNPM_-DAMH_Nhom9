import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { day: "T2", bookings: 12 },
  { day: "T3", bookings: 15 },
  { day: "T4", bookings: 10 },
  { day: "T5", bookings: 22 },
  { day: "T6", bookings: 18 },
  { day: "T7", bookings: 8 },
  { day: "CN", bookings: 5 },
];

export function BookingsChart() {
  return (
    <div className="bg-white rounded-2xl border border-[#E8EFF8] p-5 h-[300px] flex flex-col" style={{ boxShadow: "0 2px 8px rgba(15,28,74,0.06)" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[14px] font-bold text-[#0F172A]" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Xu hướng đặt phòng</h3>
        <select className="text-[12px] text-[#64748B] bg-transparent outline-none cursor-pointer">
          <option>Tuần này</option>
          <option>Tháng này</option>
        </select>
      </div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94A3B8" }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94A3B8" }} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px", fontWeight: "bold", color: "#0F172A" }}
              itemStyle={{ color: "#2563EB" }}
            />
            <Area type="monotone" dataKey="bookings" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorBookings)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
