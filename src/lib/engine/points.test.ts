import { describe, expect, it } from "vitest";
import { pointsFor, POINTS_RULES } from "./points";

describe("pointsFor", () => {
  it("pays only after the host confirms safe receipt", () => {
    expect(pointsFor({ role: "volunteer", outcome: "pending", onTime: true, earnedToday: 0 }).points).toBe(0);
    expect(pointsFor({ role: "volunteer", outcome: "confirmed_safe", onTime: false, earnedToday: 0 }).points).toBe(20);
  });
  it("adds an on-time bonus", () => {
    expect(pointsFor({ role: "volunteer", outcome: "confirmed_safe", onTime: true, earnedToday: 0 }).points).toBe(30);
    expect(pointsFor({ role: "donor", outcome: "confirmed_safe", onTime: true, earnedToday: 0 }).points).toBe(15);
  });
  it("gives 0 to everyone when food is rejected at the Point", () => {
    for (const role of ["donor", "volunteer"] as const) {
      const r = pointsFor({ role, outcome: "rejected", onTime: true, earnedToday: 0 });
      expect(r.points).toBe(0);
      expect(r.reasons[0].text).toContain("0 points for everyone");
    }
  });
  it("gives 0 for cancelled rescues", () => {
    expect(pointsFor({ role: "volunteer", outcome: "cancelled", onTime: true, earnedToday: 0 }).points).toBe(0);
  });
  it("caps points at 100 a day", () => {
    const r = pointsFor({ role: "volunteer", outcome: "confirmed_safe", onTime: true, earnedToday: 85 });
    expect(r.points).toBe(15);
    expect(r.capped).toBe(true);
    expect(pointsFor({ role: "volunteer", outcome: "confirmed_safe", onTime: true, earnedToday: POINTS_RULES.dailyCap }).points).toBe(0);
  });
  it("never depends on kg", () => {
    const light = pointsFor({ role: "volunteer", outcome: "confirmed_safe", onTime: true, earnedToday: 0, kg: 1 });
    const heavy = pointsFor({ role: "volunteer", outcome: "confirmed_safe", onTime: true, earnedToday: 0, kg: 500 });
    expect(heavy.points).toBe(light.points);
  });
});
