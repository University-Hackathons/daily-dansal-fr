import type { ClockTime } from "@/lib/data/types";

/** "23:00" → "11 PM", "07:30" → "7:30 AM" (quiet hours, adopted slots). */
export function formatClock12(time: ClockTime | string): string {
  const [h, m] = time.split(":").map(Number);
  const suffix = h < 12 ? "AM" : "PM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return m === 0
    ? `${hour} ${suffix}`
    : `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}
