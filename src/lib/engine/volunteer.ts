import type {
  Area,
  ClockTime,
  DansalPoint,
  Donor,
  GridPoint,
  Volunteer,
  Weekday,
} from "@/lib/data/types";
import { explain, type Explanation } from "./explain";
import { NEW_DONOR_RESCUES } from "./difficulty";
import { KM_PER_GRID_UNIT, distanceToRoute, gridDistance } from "./matching";
import { clockToMinutes, slClock } from "./time";

/* ───────────────────────── Route builder ───────────────────────── */

/** Corridor stops, south → north (Moratuwa is south, Dehiwala north). */
export const CORRIDOR_AREAS: Area[] = [
  "Moratuwa",
  "Katubedda",
  "Ratmalana",
  "Mount Lavinia",
  "Dehiwala",
];

/** Where each stop sits on the 0–100 grid. */
export const AREA_LOCATIONS: Record<Area, GridPoint> = {
  Moratuwa: { x: 24, y: 86 },
  Katubedda: { x: 52, y: 74 },
  Ratmalana: { x: 42, y: 46 },
  "Mount Lavinia": { x: 36, y: 30 },
  Dehiwala: { x: 42, y: 14 },
};

/**
 * Usual route from a start and end stop: every corridor stop in between, in
 * travel order. The same start and end gives a one-stop "route".
 */
export function buildRoute(start: Area, end: Area): GridPoint[] {
  const a = CORRIDOR_AREAS.indexOf(start);
  const b = CORRIDOR_AREAS.indexOf(end);
  const stops =
    a <= b
      ? CORRIDOR_AREAS.slice(a, b + 1)
      : CORRIDOR_AREAS.slice(b, a + 1).reverse();
  return stops.map((area) => AREA_LOCATIONS[area]);
}

export function routeLengthKm(route: GridPoint[]): number {
  let units = 0;
  for (let i = 1; i < route.length; i++)
    units += gridDistance(route[i - 1], route[i]);
  return Math.round(units * KM_PER_GRID_UNIT * 10) / 10;
}

/* ───────────────────────── Quiet hours ───────────────────────── */

/** Until a volunteer sets their own: no offers 11 PM–7 AM. */
export const DEFAULT_QUIET_HOURS: { start: ClockTime; end: ClockTime } = {
  start: "23:00",
  end: "07:00",
};

/** True when `at` (Sri Lanka time) is inside start–end; an end before the start wraps past midnight. */
export function inDailyWindow(
  at: Date | string,
  start: ClockTime,
  end: ClockTime,
): boolean {
  const { minutes } = slClock(at);
  const s = clockToMinutes(start);
  const e = clockToMinutes(end);
  if (s === e) return false;
  return s < e ? minutes >= s && minutes < e : minutes >= s || minutes < e;
}

/* ───────────────────────── Adopt-a-Rescue ───────────────────────── */

/** A donor counts as "on your way" within this many grid units (~1.8 km) of the route. */
export const ADOPT_MAX_DISTANCE = 6;
/** Only suggest an evening that usually has at least this many portions. */
export const ADOPT_MIN_PORTIONS = 10;

export interface AdoptionSuggestion {
  donorId: string;
  weekday: Weekday;
  /** When the donor usually closes: the pickup time for the slot. */
  time: ClockTime;
  averagePortions: number;
  reasons: Explanation[];
}

/**
 * Suggests a weekly slot to adopt: a donor near the volunteer's route with a
 * handover track record, at its closing time on a weekday the volunteer is
 * free then. Today's weekday first ("you're out tonight anyway"), then the
 * most usual surplus over the last 8 weeks (poya and rainy days left out).
 * Rules only; the volunteer decides.
 */
export function suggestAdoption(
  volunteer: Pick<Volunteer, "route" | "availability">,
  donors: Donor[],
  opts: {
    taken?: { donorId: string; weekday: Weekday }[];
    preferWeekday?: Weekday;
  } = {},
): AdoptionSuggestion | null {
  const { taken = [], preferWeekday } = opts;
  // Free at the donor's closing time on that weekday (same-day windows only).
  const freeAt = (weekday: Weekday, time: ClockTime) =>
    volunteer.availability.some((w) => {
      const m = clockToMinutes(time);
      const s = clockToMinutes(w.start);
      const e = clockToMinutes(w.end);
      return (
        w.days.includes(weekday) &&
        (s < e ? m >= s && m <= e : m >= s || m <= e)
      );
    });
  const rank = (s: AdoptionSuggestion) =>
    (s.weekday === preferWeekday ? 1000 : 0) + s.averagePortions;
  let best: AdoptionSuggestion | null = null;

  for (const donor of donors) {
    if (donor.history.completedRescues < NEW_DONOR_RESCUES) continue;
    const distance = distanceToRoute(donor.location, volunteer.route);
    if (distance > ADOPT_MAX_DISTANCE) continue;

    const byDay = new Map<Weekday, number[]>();
    for (const day of donor.surplusHistory) {
      if (day.isPoya || day.isRainy || !donor.hours.days.includes(day.weekday))
        continue;
      byDay.set(day.weekday, [...(byDay.get(day.weekday) ?? []), day.portions]);
    }
    for (const [weekday, portions] of byDay) {
      if (!freeAt(weekday, donor.hours.end)) continue;
      if (taken.some((s) => s.donorId === donor.id && s.weekday === weekday))
        continue;
      const average = Math.round(
        portions.reduce((a, b) => a + b, 0) / portions.length,
      );
      if (average < ADOPT_MIN_PORTIONS) continue;
      const candidate: AdoptionSuggestion = {
        donorId: donor.id,
        weekday,
        time: donor.hours.end,
        averagePortions: average,
        reasons: [
          explain("engine.adopt.reason.surplus", {
            portions: average,
            weeks: portions.length,
          }),
          explain("engine.adopt.reason.onRoute", {
            km: (distance * KM_PER_GRID_UNIT).toFixed(1),
          }),
          explain("engine.adopt.reason.history", {
            count: donor.history.completedRescues,
          }),
        ],
      };
      if (!best || rank(candidate) > rank(best)) best = candidate;
    }
  }
  return best;
}

/** The nearest Point to a donor (where an adopted slot usually delivers). */
export function nearestPoint<P extends Pick<DansalPoint, "location">>(
  donor: Pick<Donor, "location">,
  points: P[],
): P | undefined {
  return [...points].sort(
    (a, b) =>
      gridDistance(donor.location, a.location) -
      gridDistance(donor.location, b.location),
  )[0];
}
