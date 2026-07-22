import { Room, Booking } from "./types";

export const INITIAL_ROOMS: Room[] = [
  {
    id: 1, name: "Atlas", floor: "Tầng 12", building: "Tòa A",
    capacity: 8, status: "available",
    amenities: ["Video", "Whiteboard", "WiFi"],
    photo: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=340&fit=crop&auto=format",
    rating: 4.8, nextAvailable: "Còn trống", description: "Phòng họp hiện đại với tầm nhìn panorama.",
  },
  {
    id: 2, name: "Meridian", floor: "Tầng 11", building: "Tòa A",
    capacity: 12, status: "busy",
    amenities: ["Video", "AV System", "Phone", "WiFi"],
    photo: "https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=600&h=340&fit=crop&auto=format",
    rating: 4.6, nextAvailable: "15:30 hôm nay", description: "Phòng hội nghị lớn cho các cuộc họp quan trọng.",
  },
  {
    id: 3, name: "Pinnacle", floor: "Tầng 14", building: "Tòa B",
    capacity: 20, status: "available",
    amenities: ["Video", "AV System", "Whiteboard", "Phone", "WiFi"],
    photo: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=600&h=340&fit=crop&auto=format",
    rating: 4.9, nextAvailable: "Còn trống", description: "Phòng điều hành cao cấp, dành cho ban lãnh đạo.",
  },
  {
    id: 4, name: "Horizon", floor: "Tầng 10", building: "Tòa A",
    capacity: 6, status: "maintenance",
    amenities: ["Video", "Whiteboard"],
    photo: "https://images.unsplash.com/photo-1497366754035-f200581cabbc?w=600&h=340&fit=crop&auto=format",
    rating: 4.3, nextAvailable: "Bảo trì", description: "Không gian nhỏ gọn cho các cuộc họp nhanh.",
  },
  {
    id: 5, name: "Focus A", floor: "Tầng 12", building: "Tòa A",
    capacity: 4, status: "available",
    amenities: ["Whiteboard", "WiFi"],
    photo: "https://images.unsplash.com/photo-1560472354-b33ff0ad4a39?w=600&h=340&fit=crop&auto=format",
    rating: 4.5, nextAvailable: "Còn trống", description: "Phòng nhỏ yên tĩnh, lý tưởng cho 1:1.",
  },
  {
    id: 6, name: "Atrium", floor: "Tầng 9", building: "Tòa B",
    capacity: 30, status: "available",
    amenities: ["Video", "AV System", "Phone", "WiFi", "Projector"],
    photo: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=340&fit=crop&auto=format",
    rating: 4.7, nextAvailable: "Còn trống", description: "Hội trường lớn cho sự kiện và hội thảo toàn công ty.",
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  { id: 1, title: "Product Standup", roomId: 1, roomName: "Atlas", floor: "Tầng 12", day: 0, start: 9, end: 9.75, attendees: 6, organizer: "Bạn", status: "confirmed", color: "#2563EB" },
  { id: 2, title: "Q4 Client Review", roomId: 2, roomName: "Meridian", floor: "Tầng 11", day: 1, start: 10.5, end: 12, attendees: 12, organizer: "Bạn", status: "confirmed", color: "#2563EB" },
  { id: 3, title: "UX Workshop", roomId: 1, roomName: "Atlas", floor: "Tầng 12", day: 2, start: 9, end: 11.5, attendees: 8, organizer: "D. Park", status: "confirmed", color: "#059669" },
  { id: 4, title: "Board Meeting", roomId: 3, roomName: "Pinnacle", floor: "Tầng 14", day: 2, start: 14, end: 16, attendees: 15, organizer: "Ban GĐ", status: "confirmed", color: "#D97706" },
  { id: 5, title: "Sprint Planning", roomId: 4, roomName: "Horizon", floor: "Tầng 10", day: 3, start: 9.5, end: 11, attendees: 9, organizer: "Bạn", status: "confirmed", color: "#2563EB" },
  { id: 6, title: "Vendor Demo", roomId: 2, roomName: "Meridian", floor: "Tầng 11", day: 4, start: 13, end: 14, attendees: 5, organizer: "Procurement", status: "pending", color: "#D97706" },
  { id: 7, title: "1:1 Marcus K.", roomId: 5, roomName: "Focus A", floor: "Tầng 12", day: 0, start: 14, end: 14.5, attendees: 2, organizer: "Bạn", status: "confirmed", color: "#2563EB" },
  { id: 8, title: "Bảo trì hệ thống", roomId: 4, roomName: "Horizon", floor: "Tầng 10", day: 1, start: 8, end: 9, attendees: 0, organizer: "Facilities", status: "confirmed", color: "#94A3B8" },
  { id: 9, title: "Lunch & Learn", roomId: 6, roomName: "Atrium", floor: "Tầng 9", day: 4, start: 12, end: 13, attendees: 30, organizer: "HR", status: "confirmed", color: "#059669" },
  { id: 10, title: "Design Critique", roomId: 1, roomName: "Atlas", floor: "Tầng 12", day: 3, start: 14.5, end: 16, attendees: 7, organizer: "D. Park", status: "confirmed", color: "#059669" },
];

export const DAYS_SHORT = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];
export const DAYS_FULL  = ["Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy", "Chủ Nhật"];
export const DATES      = [7, 8, 9, 10, 11, 12, 13];
export const HOURS      = Array.from({ length: 12 }, (_, i) => i + 7);
export const CAL_START  = 7;
export const HOUR_H     = 60;
