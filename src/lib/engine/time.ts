import type { ClockTime, TimeWindow, Weekday } from "@/lib/data/types";

/** Sri Lanka is UTC+05:30 all year (no daylight saving). */
const SL_OFFSET_MS = 330 * 60_000;

export function toDate(value: Date | string): Date {
  return value instanceof Date ? value : new Date(value);
}

/** Weekday, minutes after midnight and date in Sri Lanka, whatever the device's time zone. */
export function slClock(value: Date | string): { weekday: Weekday; minutes: number; date: string } {
  const shifted = new Date(toDate(value).getTime() + SL_OFFSET_MS);
  return {
    weekday: shifted.getUTCDay() as Weekday,
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
    date: shifted.toISOString().slice(0, 10),
  };
}

/** "HH:mm" in Sri Lanka time. */
export function formatSlTime(value: Date | string): string {
  const { minutes } = slClock(value);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function clockToMinutes(time: ClockTime): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** Whole minutes from `from` to `to` (negative if `to` is earlier). */
export function minutesBetween(from: Date | string, to: Date | string): number {
  return Math.floor((toDate(to).getTime() - toDate(from).getTime()) / 60_000);
}

export function addMinutes(value: Date | string, minutes: number): Date {
  return new Date(toDate(value).getTime() + minutes * 60_000);
}

/** Is `at` inside the window? Windows that end before they start wrap past midnight. */
export function isWithinWindow(at: Date | string, window: TimeWindow): boolean {
  const { weekday, minutes } = slClock(at);
  const start = clockToMinutes(window.start);
  const end = clockToMinutes(window.end);
  if (start < end) return window.days.includes(weekday) && minutes >= start && minutes < end;
  const previous = ((weekday + 6) % 7) as Weekday;
  return (
    (window.days.includes(weekday) && minutes >= start) ||
    (window.days.includes(previous) && minutes < end)
  );
}

/** The Sri Lanka time "HH:mm" on the same Sri Lanka date as `day`, as a Date. */
export function slTimeOnDate(day: Date | string, time: string): Date {
  return new Date(`${slClock(day).date}T${time}:00+05:30`);
}
