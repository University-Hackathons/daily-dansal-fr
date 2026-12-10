// Synthetic data for prototype — not real people
import type { SurplusDay, Weekday } from "./types";

/** The demo evening every sample is set around: Friday 11 Dec 2026, Sri Lanka time. */
export const DEMO_DATE = "2026-12-11";
export const DEMO_NOW = "2026-12-11T20:00:00+05:30";

/** History covers the 8 weeks (56 days) before the demo date. */
const HISTORY_DAYS = 56;

/** Fictional poya days and rainy evenings inside the history window. */
export const POYA_DATES = ["2026-11-05", "2026-12-04"];
export const RAINY_DATES = ["2026-10-22", "2026-11-12", "2026-11-13", "2026-11-26", "2026-12-08"];

/** Small seeded PRNG so the "random" history is the same on every load. */
export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/**
 * 56 days of end-of-day surplus, oldest first. `weekdayPortions` is the
 * typical surplus for Sunday…Saturday; days vary ±15%, poya days spike
 * (more cooking for almsgiving, ×1.3–1.5) and rainy evenings dip (×0.7–0.85).
 */
export function generateSurplusHistory(
  weekdayPortions: readonly [number, number, number, number, number, number, number],
  seed: number,
  endDate: string = DEMO_DATE,
): SurplusDay[] {
  const random = mulberry32(seed);
  const end = new Date(`${endDate}T00:00:00Z`);
  const days: SurplusDay[] = [];

  for (let i = HISTORY_DAYS; i >= 1; i--) {
    const day = new Date(end.getTime() - i * 86_400_000);
    const date = isoDate(day);
    const weekday = day.getUTCDay() as Weekday;
    const isPoya = POYA_DATES.includes(date);
    const isRainy = RAINY_DATES.includes(date);
    let portions = weekdayPortions[weekday] * (0.85 + random() * 0.3);
    if (isPoya) portions *= 1.3 + random() * 0.2;
    if (isRainy) portions *= 0.7 + random() * 0.15;
    days.push({ date, weekday, portions: Math.round(portions), isPoya, isRainy });
  }
  return days;
}
