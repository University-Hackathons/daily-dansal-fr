import { describe, expect, it } from "vitest";
import { DANSAL_POINTS, DEMO_NOW, SAMPLE_LISTINGS, VOLUNTEERS } from "@/lib/data";
import {
  distanceToRoute,
  FAIRNESS_PENALTY,
  MATCH_WEIGHTS,
  rankMatches,
  scoreMatch,
  travelMinutes,
} from "./matching";
import { FRIDAY_8PM, makeListing, makePoint, makeVolunteer } from "./test-fixtures";

const keys = (r: ReturnType<typeof scoreMatch>) => r.exclusions.map((e) => e.key);

describe("geometry", () => {
  it("measures the distance to the nearest route segment", () => {
    const route = [
      { x: 0, y: 0 },
      { x: 10, y: 0 },
    ];
    expect(distanceToRoute({ x: 5, y: 3 }, route)).toBe(3);
    expect(distanceToRoute({ x: 13, y: 4 }, route)).toBe(5);
  });
  it("converts grid units to minutes by vehicle (1 unit = 0.3 km)", () => {
    // 10 units = 3 km; a car at 25 km/h takes 7.2 min.
    expect(travelMinutes(10, "car")).toBeCloseTo(7.2);
    expect(travelMinutes(10, "walk")).toBeGreaterThan(travelMinutes(10, "bicycle"));
  });
});

describe("scoreMatch", () => {
  it("scores an on-route, roomy, wanted match highly with weights summing to 100", () => {
    const r = scoreMatch(makeListing(), makeVolunteer(), makePoint(), FRIDAY_8PM);
    expect(r.eligible).toBe(true);
    expect(r.detourMinutes).toBe(0);
    expect(Object.values(MATCH_WEIGHTS).reduce((a, b) => a + b, 0)).toBe(100);
    expect(r.factors.find((f) => f.id === "detour")?.points).toBe(25);
    expect(r.score).toBeGreaterThan(70);
    expect(r.score).toBeLessThanOrEqual(100);
    expect(r.reasons.map((x) => x.text).join(" ")).toContain("usual route");
  });

  it("excludes everything once the listing has expired", () => {
    const r = scoreMatch(makeListing({ cookedAt: "2026-12-11T17:00:00+05:30" }), makeVolunteer(), makePoint(), FRIDAY_8PM);
    expect(r.eligible).toBe(false);
    expect(r.score).toBe(0);
    expect(keys(r)).toEqual(["engine.match.exclude.expired"]);
  });

  it("excludes a volunteer who is not available now", () => {
    const r = scoreMatch(makeListing(), makeVolunteer({ availability: [{ days: [6], start: "17:00", end: "23:00" }] }), makePoint(), FRIDAY_8PM);
    expect(keys(r)).toContain("engine.match.exclude.unavailable");
  });

  it("handles availability windows that wrap past midnight", () => {
    const late = makeVolunteer({ availability: [{ days: [5], start: "22:00", end: "02:00" }] });
    const at1am = "2026-12-12T01:00:00+05:30";
    const listing = makeListing({ storage: "refrigerated", cookedAt: "2026-12-11T23:00:00+05:30" });
    const point = makePoint({ hours: { days: [5], start: "22:00", end: "03:00" } });
    expect(keys(scoreMatch(listing, late, point, at1am))).not.toContain("engine.match.exclude.unavailable");
  });

  it("excludes a vehicle that is too small", () => {
    const r = scoreMatch(makeListing({ portions: 30 }), makeVolunteer({ capacity: 20 }), makePoint(), FRIDAY_8PM);
    expect(keys(r)).toContain("engine.match.exclude.capacity");
    expect(r.exclusions[0].text).toContain("20 portions");
  });

  it("excludes a trip that would end inside the 15-minute safety buffer", () => {
    // Walking 30 grid units (9 km) takes 2 h.
    const r = scoreMatch(makeListing(), makeVolunteer({ vehicle: "walk" }), makePoint(), FRIDAY_8PM);
    expect(keys(r)).toContain("engine.match.exclude.tooSlow");
  });

  it("excludes a volunteer at the weekly notification cap", () => {
    const r = scoreMatch(makeListing(), makeVolunteer({ notificationsThisWeek: 5 }), makePoint(), FRIDAY_8PM);
    expect(keys(r)).toContain("engine.match.exclude.notificationCap");
  });

  it("excludes a Point that is closed when the food arrives", () => {
    const r = scoreMatch(makeListing(), makeVolunteer(), makePoint({ hours: { days: [5], start: "17:00", end: "20:15" } }), FRIDAY_8PM);
    expect(keys(r)).toContain("engine.match.exclude.pointClosed");
  });

  it("takes 10 points off a volunteer already offered 3+ rescues today", () => {
    const fresh = scoreMatch(makeListing(), makeVolunteer(), makePoint(), FRIDAY_8PM);
    const busy = scoreMatch(makeListing(), makeVolunteer({ offersToday: 3 }), makePoint(), FRIDAY_8PM);
    expect(busy.fairnessPenalty).toBe(FAIRNESS_PENALTY);
    expect(fresh.score - busy.score).toBe(10);
    expect(busy.reasons.at(-1)?.key).toBe("engine.match.reason.fairness");
  });

  it("scores dietary fit, treating vegetarian food as beef- and pork-free", () => {
    const halalPoint = makePoint({ dietaryNeeds: ["halal"] });
    const noBeef = makePoint({ dietaryNeeds: ["no_beef"] });
    const dietary = (r: ReturnType<typeof scoreMatch>) => r.factors.find((f) => f.id === "dietary")?.value;
    expect(dietary(scoreMatch(makeListing(), makeVolunteer(), halalPoint, FRIDAY_8PM))).toBe(0);
    expect(dietary(scoreMatch(makeListing(), makeVolunteer(), noBeef, FRIDAY_8PM))).toBe(1);
  });

  it("lowers the demand score when the Point cannot absorb all portions", () => {
    const r = scoreMatch(makeListing({ portions: 20 }), makeVolunteer(), makePoint({ smsDemandTonight: 5 }), FRIDAY_8PM);
    expect(r.factors.find((f) => f.id === "demand")?.value).toBe(0.25);
  });

  it("penalises detours from the saved route", () => {
    const offRoute = makeVolunteer({ route: [{ x: 30, y: 0 }, { x: 30, y: 50 }] });
    const r = scoreMatch(makeListing(), offRoute, makePoint(), FRIDAY_8PM);
    expect(r.detourMinutes).toBeGreaterThan(0);
    expect(r.factors.find((f) => f.id === "detour")?.value).toBeLessThan(1);
  });
});

describe("rankMatches", () => {
  it("lists eligible options first, best score first", () => {
    const volunteers = [makeVolunteer({ id: "v-a" }), makeVolunteer({ id: "v-b", offersToday: 4 }), makeVolunteer({ id: "v-c", capacity: 2 })];
    const ranked = rankMatches(makeListing(), volunteers, [makePoint()], FRIDAY_8PM);
    expect(ranked.map((r) => r.volunteerId)).toEqual(["v-a", "v-b", "v-c"]);
    expect(ranked[2].eligible).toBe(false);
  });

  it("returns no eligible option when nobody can carry the food", () => {
    const ranked = rankMatches(makeListing({ portions: 500 }), [makeVolunteer(), makeVolunteer({ id: "v-2" })], [makePoint()], FRIDAY_8PM);
    expect(ranked.every((r) => !r.eligible && r.score === 0)).toBe(true);
  });

  it("works on the seed data: kottu finds matches, Nuwan is never notified past his cap", () => {
    const kottu = SAMPLE_LISTINGS.find((l) => l.id === "l-kottu");
    if (!kottu) throw new Error("missing sample");
    const ranked = rankMatches(kottu, VOLUNTEERS, DANSAL_POINTS, DEMO_NOW);
    expect(ranked.length).toBe(VOLUNTEERS.length * DANSAL_POINTS.length);
    expect(ranked[0].eligible).toBe(true);
    expect(ranked.filter((r) => r.volunteerId === "v-nuwan").every((r) => !r.eligible)).toBe(true);
  });

  it("is deterministic", () => {
    const listing = SAMPLE_LISTINGS[1];
    const a = rankMatches(listing, VOLUNTEERS, DANSAL_POINTS, DEMO_NOW);
    const b = rankMatches(listing, VOLUNTEERS, DANSAL_POINTS, DEMO_NOW);
    expect(a.map((r) => [r.volunteerId, r.pointId, r.score])).toEqual(b.map((r) => [r.volunteerId, r.pointId, r.score]));
  });
});
