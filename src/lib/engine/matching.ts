import type { DansalPoint, DietaryTag, GridPoint, Listing, Vehicle, Volunteer } from "@/lib/data/types";
import { explain, type Explanation } from "./explain";
import { getSafeUntil, getSafetyStatus } from "./safety";
import { addMinutes, formatSlTime, isWithinWindow, minutesBetween } from "./time";

/* ───────────────────────── Constants ───────────────────────── */

export const KM_PER_GRID_UNIT = 0.3;

/** Typical evening speeds in the corridor, km/h. */
export const VEHICLE_SPEED_KMH: Record<Vehicle, number> = {
  walk: 4.5,
  bicycle: 12,
  scooter: 22,
  three_wheeler: 20,
  car: 25,
};

/** Score weights (sum 100). */
export const MATCH_WEIGHTS = {
  timeMargin: 35,
  detour: 25,
  capacity: 15,
  demand: 15,
  dietary: 10,
} as const;

export type FactorId = keyof typeof MATCH_WEIGHTS;

/** Pickup + handover time added to every trip. */
export const HANDLING_MINUTES = 10;
/** Food must reach the Point at least this long before safeUntil. */
export const SAFETY_BUFFER_MINUTES = 15;
/** A margin this big (after the buffer) earns the full time score. */
export const FULL_MARGIN_MINUTES = 90;
/** A detour this long (or longer) earns no detour score. */
export const MAX_DETOUR_MINUTES = 30;
export const FAIRNESS_OFFER_LIMIT = 3;
export const FAIRNESS_PENALTY = 10;

/* ───────────────────────── Geometry ───────────────────────── */

export function gridDistance(a: GridPoint, b: GridPoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function distanceToSegment(p: GridPoint, a: GridPoint, b: GridPoint): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lengthSq = dx * dx + dy * dy;
  if (lengthSq === 0) return gridDistance(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lengthSq));
  return gridDistance(p, { x: a.x + t * dx, y: a.y + t * dy });
}

/** Shortest distance (grid units) from a point to a route polyline. */
export function distanceToRoute(p: GridPoint, route: GridPoint[]): number {
  if (route.length === 0) return Number.POSITIVE_INFINITY;
  if (route.length === 1) return gridDistance(p, route[0]);
  let best = Number.POSITIVE_INFINITY;
  for (let i = 0; i < route.length - 1; i++) {
    best = Math.min(best, distanceToSegment(p, route[i], route[i + 1]));
  }
  return best;
}

export function travelMinutes(gridUnits: number, vehicle: Vehicle): number {
  return ((gridUnits * KM_PER_GRID_UNIT) / VEHICLE_SPEED_KMH[vehicle]) * 60;
}

/* ───────────────────────── Scoring ───────────────────────── */

export interface MatchFactor {
  id: FactorId;
  weight: number;
  /** 0–1 before weighting. */
  value: number;
  /** weight × value, rounded to 0.1. */
  points: number;
}

export interface MatchResult {
  listingId: string;
  volunteerId: string;
  pointId: string;
  /** Passed every hard filter. Ineligible matches score 0. */
  eligible: boolean;
  /** 0–100. */
  score: number;
  factors: MatchFactor[];
  /** Why it scored as it did (plain language). */
  reasons: Explanation[];
  /** Hard filters it failed. */
  exclusions: Explanation[];
  fairnessPenalty: number;
  detourMinutes: number;
  tripMinutes: number;
  /** Estimated arrival at the Point. */
  arrivesAt: Date;
}

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const round1 = (n: number) => Math.round(n * 10) / 10;

function meetsNeed(listingTags: DietaryTag[], need: DietaryTag): boolean {
  if (listingTags.includes(need)) return true;
  // Vegetarian food has no beef or pork.
  return (need === "no_beef" || need === "no_pork") && listingTags.includes("vegetarian");
}

/**
 * Scores one listing → volunteer → Point option. Hard filters first
 * (expired, available now, capacity, arrives ≥15 min before safeUntil, Point
 * open on arrival, weekly notification cap); then a weighted score:
 * time margin 35, detour 25, capacity fit 15, Point demand 15, dietary 10;
 * −10 if the volunteer was already offered 3+ rescues today.
 */
export function scoreMatch(
  listing: Listing,
  volunteer: Volunteer,
  point: DansalPoint,
  now: Date | string,
): MatchResult {
  const name = volunteer.name.split(" ")[0];
  const safeUntil = getSafeUntil(listing.cookedAt, listing.storage);
  const latestArrival = addMinutes(safeUntil, -SAFETY_BUFFER_MINUTES);

  // Trip: from the nearest point on the route to the donor, then straight to the Point.
  const toDonor = distanceToRoute(listing.pickup, volunteer.route);
  const toPoint = distanceToRoute(point.location, volunteer.route);
  const donorToPoint = gridDistance(listing.pickup, point.location);
  const tripMinutes = Math.round(travelMinutes(toDonor + donorToPoint, volunteer.vehicle) + HANDLING_MINUTES);
  // Detour: leaving the usual route to reach each stop and coming back.
  const detourMinutes = Math.round(travelMinutes(2 * (toDonor + toPoint), volunteer.vehicle));
  const arrivesAt = addMinutes(now, tripMinutes);

  const exclusions: Explanation[] = [];
  if (getSafetyStatus(now, safeUntil) === "expired") {
    exclusions.push(explain("engine.match.exclude.expired"));
  } else {
    if (!volunteer.availability.some((w) => isWithinWindow(now, w))) {
      exclusions.push(explain("engine.match.exclude.unavailable", { name }));
    }
    if (volunteer.capacity < listing.portions) {
      exclusions.push(
        explain("engine.match.exclude.capacity", { name, capacity: volunteer.capacity, portions: listing.portions }),
      );
    }
    if (arrivesAt > latestArrival) {
      exclusions.push(
        explain("engine.match.exclude.tooSlow", {
          name,
          arrival: formatSlTime(arrivesAt),
          latest: formatSlTime(latestArrival),
        }),
      );
    }
    if (!isWithinWindow(arrivesAt, point.hours)) {
      exclusions.push(explain("engine.match.exclude.pointClosed", { point: point.name, arrival: formatSlTime(arrivesAt) }));
    }
    if (volunteer.notificationsThisWeek >= volunteer.weeklyNotificationCap) {
      exclusions.push(
        explain("engine.match.exclude.notificationCap", { name, cap: volunteer.weeklyNotificationCap }),
      );
    }
  }

  // Factor values (0–1).
  const margin = minutesBetween(arrivesAt, latestArrival);
  const ratio = listing.portions / volunteer.capacity;
  const openDemand = Math.max(0, point.smsDemandTonight - point.pledgedTonight);
  const room = Math.max(0, point.capacity - point.pledgedTonight);
  const canAbsorb = Math.min(openDemand, room);
  const needs = point.dietaryNeeds;
  const met = needs.filter((need) => meetsNeed(listing.dietary, need));

  const values: Record<FactorId, number> = {
    timeMargin: clamp01(margin / FULL_MARGIN_MINUTES),
    detour: clamp01(1 - detourMinutes / MAX_DETOUR_MINUTES),
    // Using at least half the vehicle's space is a full fit; less leaves big vehicles idle.
    capacity: ratio > 1 ? 0 : ratio >= 0.5 ? 1 : 0.5 + ratio,
    demand: clamp01(canAbsorb / listing.portions),
    dietary: needs.length === 0 ? 1 : met.length / needs.length,
  };

  const factors: MatchFactor[] = (Object.keys(MATCH_WEIGHTS) as FactorId[]).map((id) => ({
    id,
    weight: MATCH_WEIGHTS[id],
    value: values[id],
    points: round1(MATCH_WEIGHTS[id] * values[id]),
  }));

  const reasons: Explanation[] = [
    margin >= 0
      ? explain("engine.match.reason.timeMargin", { minutes: margin + SAFETY_BUFFER_MINUTES })
      : explain("engine.match.reason.timeLate"),
    detourMinutes <= 1
      ? explain("engine.match.reason.onRoute", { name })
      : explain("engine.match.reason.detour", { minutes: detourMinutes, name }),
    explain("engine.match.reason.capacity", { portions: listing.portions, capacity: volunteer.capacity }),
    canAbsorb >= listing.portions
      ? explain("engine.match.reason.demandAll", { point: point.name, meals: canAbsorb })
      : explain("engine.match.reason.demandPart", { point: point.name, meals: canAbsorb }),
    needs.length === 0
      ? explain("engine.match.reason.dietaryNone", { point: point.name })
      : met.length === needs.length
        ? explain("engine.match.reason.dietaryMet", { point: point.name })
        : explain("engine.match.reason.dietaryMissed", { point: point.name }),
  ];

  const fairnessPenalty = volunteer.offersToday >= FAIRNESS_OFFER_LIMIT ? FAIRNESS_PENALTY : 0;
  if (fairnessPenalty) {
    reasons.push(explain("engine.match.reason.fairness", { name, offers: volunteer.offersToday, penalty: fairnessPenalty }));
  }

  const eligible = exclusions.length === 0;
  const raw = factors.reduce((sum, f) => sum + f.points, 0) - fairnessPenalty;

  return {
    listingId: listing.id,
    volunteerId: volunteer.id,
    pointId: point.id,
    eligible,
    score: eligible ? Math.max(0, Math.min(100, Math.round(raw))) : 0,
    factors,
    reasons,
    exclusions,
    fairnessPenalty,
    detourMinutes,
    tripMinutes,
    arrivesAt,
  };
}

/**
 * Every volunteer × Point option for a listing: eligible ones first, best
 * score first (ties: shorter detour), then the excluded ones with why.
 */
export function rankMatches(
  listing: Listing,
  volunteers: Volunteer[],
  points: DansalPoint[],
  now: Date | string,
): MatchResult[] {
  const results = volunteers.flatMap((v) => points.map((p) => scoreMatch(listing, v, p, now)));
  return results.sort(
    (a, b) =>
      Number(b.eligible) - Number(a.eligible) ||
      b.score - a.score ||
      a.detourMinutes - b.detourMinutes ||
      a.volunteerId.localeCompare(b.volunteerId) ||
      a.pointId.localeCompare(b.pointId),
  );
}
