import { minutesBetween, toDate } from "./time";

/*
 * Rules for when nobody takes a rescue. Pure and deterministic: the store
 * calls these on every demo-clock tick. Safety always wins: an expired or
 * blocked listing is never offered to anyone.
 */

/** An offer nobody answers lapses after this long, and the next volunteer is asked. */
export const OFFER_TIMEOUT_MINUTES = 10;
/** A listing with no taker for this long shows the donor "Still looking…". */
export const STILL_LOOKING_MINUTES = 10;
/** Below this many minutes on the Safety Clock, the search widens. */
export const ESCALATE_BELOW_MINUTES = 45;
/** How many volunteers an escalated rescue is offered to at once. */
export const ESCALATION_VOLUNTEERS = 3;

/** Whole minutes left on the Safety Clock (0 once it has run out). */
export function minutesLeft(safeUntil: Date | string, now: Date | string): number {
  return Math.max(0, Math.floor((toDate(safeUntil).getTime() - toDate(now).getTime()) / 60_000));
}

/** Has an unanswered offer made at `offeredAt` lapsed? */
export function offerTimedOut(offeredAt: Date | string, now: Date | string): boolean {
  return minutesBetween(offeredAt, now) >= OFFER_TIMEOUT_MINUTES;
}

export type SearchStage = "searching" | "stillLooking" | "escalate" | "expired";

export interface SearchInput {
  /** When the rescue was listed (or last fixed and listed again). */
  listedAt: Date | string;
  safeUntil: Date | string;
  /** Nobody eligible was found ("no_volunteer"). */
  noneEligible: boolean;
  now: Date | string;
}

/**
 * Where a rescue with no volunteer yet stands:
 * - expired: the Safety Clock ran out; it locks, nobody is asked;
 * - escalate: under 45 minutes left; ask the host and 3 volunteers at once;
 * - stillLooking: nobody eligible, or 10 minutes without a taker;
 * - searching: offers are going out as usual.
 */
export function searchStage({ listedAt, safeUntil, noneEligible, now }: SearchInput): SearchStage {
  const left = (toDate(safeUntil).getTime() - toDate(now).getTime()) / 60_000;
  if (left <= 0) return "expired";
  if (left < ESCALATE_BELOW_MINUTES) return "escalate";
  if (noneEligible || minutesBetween(listedAt, now) >= STILL_LOOKING_MINUTES) return "stillLooking";
  return "searching";
}
