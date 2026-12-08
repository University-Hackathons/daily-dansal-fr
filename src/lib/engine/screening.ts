import type { Listing } from "@/lib/data/types";
import { explain, type Explanation } from "./explain";
import { getSafeUntil, getSafetyStatus } from "./safety";
import { minutesBetween } from "./time";

export type ScreeningLevel = "ok" | "check" | "block";

export interface ScreeningResult {
  level: ScreeningLevel;
  reasons: Explanation[];
}

export const LARGE_LISTING_PORTIONS = 100;
export const DAIRY_EGG_ROOM_TEMP_MINUTES = 60;

/**
 * Rule-based listing screen. It can only block or flag for a human check,
 * never approve: "ok" just means no rule fired, and the host still checks
 * the food on arrival.
 */
export function screenListing(listing: Listing, now: Date | string): ScreeningResult {
  const block: Explanation[] = [];
  const check: Explanation[] = [];
  const roomTemp = listing.storage === "room_temp";

  if (getSafetyStatus(now, getSafeUntil(listing.cookedAt, listing.storage)) === "expired") {
    block.push(explain("engine.screening.block.expired"));
  }
  if (listing.containsRawMeatOrFish && roomTemp) {
    block.push(explain("engine.screening.block.rawAtRoomTemp"));
  }
  const minutesOut = minutesBetween(listing.cookedAt, now);
  if (listing.containsDairyOrEgg && roomTemp && minutesOut > DAIRY_EGG_ROOM_TEMP_MINUTES) {
    check.push(explain("engine.screening.check.dairyEgg", { minutes: minutesOut }));
  }
  if (listing.portions > LARGE_LISTING_PORTIONS) {
    check.push(explain("engine.screening.check.large", { portions: listing.portions }));
  }
  if (!listing.allergensConfirmed) check.push(explain("engine.screening.check.allergens"));

  if (block.length) return { level: "block", reasons: [...block, ...check] };
  if (check.length) return { level: "check", reasons: check };
  return { level: "ok", reasons: [explain("engine.screening.ok")] };
}
