// Synthetic data for prototype — not real people
import type { Area } from "./types";

/** The current league season (December 2026). */
export const SEASON = { starts: "2026-12-01", ends: "2026-12-31" } as const;

/** Neighbourhood goals: host-confirmed safe meals this month (never kg). */
export interface NeighbourhoodGoal {
  area: Area;
  targetMeals: number;
  /** Host-confirmed meals before the demo evening. */
  mealsBefore: number;
}

export const NEIGHBOURHOOD_GOALS: NeighbourhoodGoal[] = [
  { area: "Katubedda", targetMeals: 1000, mealsBefore: 732 },
  { area: "Moratuwa", targetMeals: 1500, mealsBefore: 1104 },
  { area: "Dehiwala", targetMeals: 800, mealsBefore: 365 },
];

/** Missions this season before the demo evening (team league input). */
export interface SeasonRecord {
  missions: number;
  onTime: number;
}

export const SEASON_RECORDS: Record<string, SeasonRecord> = {
  "v-hashini": { missions: 5, onTime: 5 },
  "v-nuwan": { missions: 8, onTime: 7 },
  "v-ayesha": { missions: 2, onTime: 2 },
  "v-kasun": { missions: 4, onTime: 4 },
  "v-ishara": { missions: 3, onTime: 3 },
  "v-sanduni": { missions: 6, onTime: 5 },
  "v-tharindu": { missions: 9, onTime: 8 },
  "v-pradeep": { missions: 1, onTime: 1 },
};

/** Badge progress before the demo evening, per person. */
export interface BadgeSeed {
  fullChecklistHandovers: number;
  earlyDeliveries: number;
  /** Days with surplus rescued (host-confirmed), "YYYY-MM-DD". */
  rescueDates: string[];
}

export const BADGE_SEED: Record<string, BadgeSeed> = {
  "v-hashini": { fullChecklistHandovers: 4, earlyDeliveries: 3, rescueDates: [] },
  // Sunrise Bakery: rescued Monday to Thursday of the demo week.
  "d-sunrise": {
    fullChecklistHandovers: 3,
    earlyDeliveries: 0,
    rescueDates: ["2026-12-07", "2026-12-08", "2026-12-09", "2026-12-10"],
  },
};
