import { HOURS } from "./data";

/** Current day/minute in Pucioasa, regardless of the visitor's timezone. */
export function nowInPucioasa(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Bucharest",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));
  return { day, minutes: hour * 60 + minute, hh: get("hour"), mm: get("minute") };
}

export const fmt = (m: number) =>
  `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export type OpenState =
  | { open: true; closesAt: string; minutesLeft: number }
  | { open: false; opensAt: string; opensToday: boolean };

export function openState(date = new Date()): OpenState {
  const { day, minutes } = nowInPucioasa(date);
  const [o, c] = HOURS[day];
  if (minutes >= o && minutes < c) return { open: true, closesAt: fmt(c), minutesLeft: c - minutes };
  if (minutes < o) return { open: false, opensAt: fmt(o), opensToday: true };
  return { open: false, opensAt: fmt(HOURS[(day + 1) % 7][0]), opensToday: false };
}
