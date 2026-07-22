export type Tab = "dashboard" | "rooms" | "calendar" | "bookings";
export type RoomStatus = "available" | "busy" | "maintenance";
export type BookingStatus = "confirmed" | "pending" | "cancelled";

export interface Room {
  id: number;
  name: string;
  floor: string;
  building: string;
  capacity: number;
  status: RoomStatus;
  amenities: string[];
  photo: string;
  rating: number;
  nextAvailable: string;
  description: string;
}

export interface Booking {
  id: number;
  title: string;
  roomId: number;
  roomName: string;
  floor: string;
  day: number;    // 0=Mon
  start: number;  // decimal hours
  end: number;
  attendees: number;
  organizer: string;
  status: BookingStatus;
  color: string;
}

export interface User {
  UserID: number;
  FullName: string;
  Email: string;
  Phone?: string;
  RoleID: number;
}
