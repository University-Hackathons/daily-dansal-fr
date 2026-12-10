// Synthetic data for prototype — not real people
import { DEMO_DATE, isoDate, mulberry32 } from "./surplus-history";

/** Meals served at a Point on one night. A count only: never who ate. */
export interface ServingsNight {
  /** "YYYY-MM-DD" (Sri Lanka date). */
  date: string;
  servings: number;
}

const NIGHTS = 14;

/** Typical servings per night, before tonight. Weekends are busier. */
const BASE: Record<string, { weekday: number; weekend: number; seed: number }> = {
  "p-st-annes": { weekday: 38, weekend: 55, seed: 31 },
  "p-sri-bodhi": { weekday: 30, weekend: 44, seed: 47 },
  "p-masjid-kitchen": { weekday: 34, weekend: 50, seed: 59 },
};

/** The 14 nights before the demo date, oldest first. Deterministic. */
export function servingsHistory(pointId: string, endDate: string = DEMO_DATE): ServingsNight[] {
  const base = BASE[pointId];
  if (!base) return [];
  const random = mulberry32(base.seed);
  const end = new Date(`${endDate}T00:00:00Z`);
  const nights: ServingsNight[] = [];
  for (let i = NIGHTS; i >= 1; i--) {
    const day = new Date(end.getTime() - i * 86_400_000);
    const weekend = day.getUTCDay() === 0 || day.getUTCDay() === 6;
    const typical = weekend ? base.weekend : base.weekday;
    nights.push({ date: isoDate(day), servings: Math.round(typical * (0.8 + random() * 0.4)) });
  }
  return nights;
}
