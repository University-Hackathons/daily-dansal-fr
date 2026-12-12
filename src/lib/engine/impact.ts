import { weekStart } from "./gamification";

/*
 * Impact estimates. These are rough, clearly labelled assumptions for the
 * prototype, never measurements: the only counted number is meals served,
 * which the host enters on arrival. Every estimate shown in the UI carries an
 * "Estimate" label and a "How is this estimated?" explanation.
 */

/**
 * ASSUMPTION: one served portion of cooked food weighs about 0.35 kg
 * (a typical rice-and-curry plate or a few short eats). Used only to turn
 * meals into "food kept from the bin"; kilograms never earn points.
 */
export const KG_PER_SERVING = 0.35;

/**
 * ASSUMPTION: about 2.5 kg CO2e is avoided for each kg of food that is eaten
 * instead of wasted. A rough global average, from the FAO "Food wastage
 * footprint" study (2013: about 3.3 Gt CO2e for about 1.3 Gt of food wasted
 * a year). It covers growing, cooking and disposal. Not measured for these
 * kitchens; real figures vary a lot by food type.
 */
export const CO2E_PER_KG_FOOD = 2.5;

/**
 * One decimal place, so estimates never look more precise than they are.
 * toFixed(6) first drops float noise (23 × 0.35 = 8.0499… → 8.05 → 8.1).
 */
const round1 = (n: number) => Math.round(Number(n.toFixed(6)) * 10) / 10;

export interface ImpactEstimate {
  /** Counted by the host. */
  meals: number;
  /** Estimate: meals × KG_PER_SERVING. */
  kgFood: number;
  /** Estimate: kgFood × CO2E_PER_KG_FOOD. */
  kgCo2e: number;
}

export function estimateImpact(meals: number): ImpactEstimate {
  const safe = Math.max(0, Math.floor(meals));
  const kg = safe * KG_PER_SERVING;
  return { meals: safe, kgFood: round1(kg), kgCo2e: round1(kg * CO2E_PER_KG_FOOD) };
}

/** Add up served meals, then estimate once (so rounding never drifts). */
export function totalImpact(mealCounts: number[]): ImpactEstimate {
  return estimateImpact(mealCounts.reduce((sum, m) => sum + Math.max(0, Math.floor(m)), 0));
}

export interface DatedMeals {
  /** Sri Lanka date "YYYY-MM-DD". */
  date: string;
  meals: number;
}

export interface WeekMeals {
  /** Monday "YYYY-MM-DD". */
  week: string;
  meals: number;
}

/**
 * Meals per Sri Lanka week (Monday start), for the `count` weeks ending with
 * the week of `now`, oldest first. Weeks with no rescues show 0.
 */
export function mealsPerWeek(entries: DatedMeals[], now: Date | string, count: number): WeekMeals[] {
  const last = new Date(`${weekStart(now)}T00:00:00Z`);
  const weeks = Array.from({ length: count }, (_, i) => {
    const d = new Date(last);
    d.setUTCDate(d.getUTCDate() - 7 * (count - 1 - i));
    return d.toISOString().slice(0, 10);
  });
  const totals = new Map(weeks.map((w) => [w, 0]));
  for (const e of entries) {
    const w = weekStart(`${e.date}T12:00:00+05:30`);
    if (totals.has(w)) totals.set(w, (totals.get(w) ?? 0) + Math.max(0, e.meals));
  }
  return weeks.map((week) => ({ week, meals: totals.get(week) ?? 0 }));
}

/** "YYYY-MM" of a Sri Lanka date. */
export const monthOf = (date: string) => date.slice(0, 7);

/** Preset, anonymous thank-you lines a host can send (no names, never who ate). */
export const THANKS_NOTES = ["warm", "everyone", "inTime", "again"] as const;
export type ThanksNote = (typeof THANKS_NOTES)[number];
export const DEFAULT_THANKS: ThanksNote = "everyone";

export const isThanksNote = (v: unknown): v is ThanksNote =>
  typeof v === "string" && (THANKS_NOTES as readonly string[]).includes(v);
