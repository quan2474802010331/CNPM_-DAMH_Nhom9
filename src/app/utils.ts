import { Monitor, PenLine, Phone, Projector, Video, Wifi } from "lucide-react";
import React from "react";
import { CAL_START, HOUR_H } from "./data";

export function timeToY(h: number) { return (h - CAL_START) * HOUR_H; }

export function fmtHour(h: number) {
  if (h === 12) return "12:00";
  if (h > 12) return `${h - 12}:00 CH`;
  return `${h}:00 SA`;
}

export function fmtTime(h: number) {
  const hrs  = Math.floor(h);
  const mins = Math.round((h - hrs) * 60);
  return `${hrs}:${mins.toString().padStart(2, "0")}`;
}

export const AMENITY_ICON: Record<string, React.ReactNode> = {
  "Video": React.createElement(Video, { size: 12 }),
  "Phone": React.createElement(Phone, { size: 12 }),
  "AV System": React.createElement(Monitor, { size: 12 }),
  "Whiteboard": React.createElement(PenLine, { size: 12 }),
  "WiFi": React.createElement(Wifi, { size: 12 }),
  "Projector": React.createElement(Projector, { size: 12 }),
};
