import { explain, type Explanation } from "./explain";

/**
 * Points reward reliability and safety, never volume (CLAUDE.md rule 5).
 * Recipients are never part of this: only donors and volunteers earn points.
 */
export const POINTS_RULES = {
  volunteerBase: 20,
  donorBase: 10,
  volunteerOnTimeBonus: 10,
  donorOnTimeBonus: 5,
  dailyCap: 100,
} as const;

export type RescueOutcome = "pending" | "confirmed_safe" | "rejected" | "cancelled";

export interface RescueEvent {
  role: "donor" | "volunteer";
  outcome: RescueOutcome;
  /** Volunteer arrived before the safety limit / donor had food ready on time. */
  onTime: boolean;
  /** Points this person already earned today (for the daily cap). */
  earnedToday: number;
  /** Accepted only to show it is ignored: weight never earns points. */
  kg?: number;
}

export interface PointsAward {
  points: number;
  capped: boolean;
  reasons: Explanation[];
}

export function pointsFor(event: RescueEvent): PointsAward {
  if (event.outcome === "rejected") {
    return { points: 0, capped: false, reasons: [explain("engine.points.rejected")] };
  }
  if (event.outcome === "cancelled") {
    return { points: 0, capped: false, reasons: [explain("engine.points.cancelled")] };
  }
  if (event.outcome === "pending") {
    return { points: 0, capped: false, reasons: [explain("engine.points.pending")] };
  }

  const volunteer = event.role === "volunteer";
  const base = volunteer ? POINTS_RULES.volunteerBase : POINTS_RULES.donorBase;
  const bonus = event.onTime ? (volunteer ? POINTS_RULES.volunteerOnTimeBonus : POINTS_RULES.donorOnTimeBonus) : 0;
  const reasons: Explanation[] = [explain("engine.points.confirmed", { points: base })];
  if (bonus) reasons.push(explain("engine.points.onTime", { points: bonus }));

  const room = Math.max(0, POINTS_RULES.dailyCap - event.earnedToday);
  const points = Math.min(base + bonus, room);
  const capped = points < base + bonus;
  if (capped) reasons.push(explain("engine.points.capped", { cap: POINTS_RULES.dailyCap }));
  return { points, capped, reasons };
}
