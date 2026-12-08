import type { Listing, Storage } from "@/lib/data/types";
import { explain, type Explanation } from "./explain";
import { addMinutes, formatSlTime, minutesBetween, toDate } from "./time";

/**
 * The Safety Clock. Food safety is decided by these fixed rules, never by
 * AI or points (CLAUDE.md rule 4).
 *
 * Based on the WHO "Five Keys to Safer Food", key 4 "Keep food at safe
 * temperatures": do not leave cooked food at room temperature for more than
 * 2 hours; keep cooked food piping hot (above 60 °C); refrigerate promptly
 * (below 5 °C). The 4 h hot-held and 24 h refrigerated limits are this
 * prototype's conservative rules for those two cases.
 */
export const SAFETY_WINDOW_HOURS: Record<Storage, number> = {
  room_temp: 2,
  hot_held: 4,
  refrigerated: 24,
};

/** Under this many minutes left, the listing shows "hurry". */
export const HURRY_THRESHOLD_MINUTES = 45;

export type SafetyStatus = "safe" | "hurry" | "expired";

/** safeUntil = cookedOrOffHeatAt + window(storage). */
export function getSafeUntil(cookedAt: Date | string, storage: Storage): Date {
  return addMinutes(cookedAt, SAFETY_WINDOW_HOURS[storage] * 60);
}

export function getSafetyStatus(now: Date | string, safeUntil: Date | string): SafetyStatus {
  const left = toDate(safeUntil).getTime() - toDate(now).getTime();
  if (left <= 0) return "expired";
  if (left < HURRY_THRESHOLD_MINUTES * 60_000) return "hurry";
  return "safe";
}

export interface SafetyClock {
  safeUntil: Date;
  status: SafetyStatus;
  /** Whole minutes left (negative once expired). */
  minutesLeft: number;
  /** Expired listings are locked and cannot be matched. */
  locked: boolean;
  explanation: Explanation;
}

export function getSafetyClock(
  listing: Pick<Listing, "cookedAt" | "storage">,
  now: Date | string,
): SafetyClock {
  const safeUntil = getSafeUntil(listing.cookedAt, listing.storage);
  const status = getSafetyStatus(now, safeUntil);
  return {
    safeUntil,
    status,
    minutesLeft: minutesBetween(now, safeUntil),
    locked: status === "expired",
    explanation: explain(`engine.safety.explain.${listing.storage}`, {
      hours: SAFETY_WINDOW_HOURS[listing.storage],
      cookedAt: formatSlTime(listing.cookedAt),
      safeUntil: formatSlTime(safeUntil),
    }),
  };
}
