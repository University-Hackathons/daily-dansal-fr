import { beforeEach, describe, expect, it } from "vitest";
import { SAFETY_QUIZ } from "@/lib/engine/gamification";
import {
  badgesFor,
  freezesLeft,
  leagueTable,
  neighbourhoodProgress,
  pendingPointsFor,
  pointsSummary,
  useRescueStore,
  volunteerStreak,
} from "./rescue-store";

const at = (hhmm: string, date = "2026-12-11") => `${date}T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const ME = "v-hashini";
const DONOR = "d-sunrise";
const badge = (person: string, role: "donor" | "volunteer", id: string) =>
  badgesFor(store(), person, role, at("20:00")).find((b) => b.badge.id === id)!;

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("tonight");
});

describe("streak in the store", () => {
  it("starts from Hashini's seed streak of 4", () => {
    expect(volunteerStreak(store())).toBe(4);
  });

  it("freezes: 2 a month, this week or later", () => {
    expect(store().freezeWeek("2026-12-07", at("20:00"))).toBe(true);
    expect(store().freezeWeek("2026-12-14", at("20:00"))).toBe(true);
    expect(store().freezeWeek("2026-12-21", at("20:00"))).toBe(false);
    expect(store().freezeWeek("2026-11-30", at("20:00"))).toBe(false);
    expect(freezesLeft(store(), at("20:00"))).toBe(0);
    expect(store().unfreezeWeek("2026-12-14", at("20:00"))).toBe(true);
    expect(freezesLeft(store(), at("20:00"))).toBe(1);
  });

  it("is private by default", () => {
    expect(store().streakPublic).toBe(false);
    store().setStreakPublic(true, at("20:00"));
    expect(store().streakPublic).toBe(true);
  });
});

describe("badges in the store", () => {
  it("starts with seed progress: Hashini 4/5 Cold-Chain Keeper, Sunrise 4/5 Zero-Waste days", () => {
    expect(badge(ME, "volunteer", "cold-chain-keeper")).toMatchObject({ current: 4, target: 5, unlocked: false });
    expect(badge(DONOR, "donor", "zero-waste-week")).toMatchObject({ current: 4, unlocked: false });
    expect(badgesFor(store(), DONOR, "donor", at("20:00")).map((b) => b.badge.id)).not.toContain("clock-beater");
  });

  it("Safe Starter unlocks only after all five answers are right", () => {
    const right = Object.fromEntries(SAFETY_QUIZ.map((q) => [q.id, q.answer]));
    expect(store().submitQuiz(ME, { ...right, hands: 0 }, at("20:00"))).toEqual(["hands"]);
    expect(badge(ME, "volunteer", "safe-starter").unlocked).toBe(false);
    expect(store().submitQuiz(ME, right, at("20:01"))).toEqual([]);
    expect(badge(ME, "volunteer", "safe-starter").unlocked).toBe(true);
  });

  it("Sunrise's tonight confirmation is the 5th rescue day: Zero-Waste Week", () => {
    const delivered = Object.values(store().rescues).find((r) => r.donorId === DONOR && r.status === "delivered")!;
    expect(store().hostConfirm(delivered.id, 18, at("20:05"))).toBe(true);
    expect(badge(DONOR, "donor", "zero-waste-week")).toMatchObject({ current: 5, unlocked: true });
  });
});

describe("points", () => {
  it("only host confirmation writes the ledger; pending shows what's waiting", () => {
    const delivered = Object.values(store().rescues).find((r) => r.donorId === DONOR && r.status === "delivered")!;
    expect(pendingPointsFor(store(), DONOR, "donor").map((p) => p.rescue.id)).toContain(delivered.id);
    const before = pointsSummary(store(), DONOR, at("20:05")).total;
    store().hostConfirm(delivered.id, 18, at("20:05"));
    const after = pointsSummary(store(), DONOR, at("20:05"));
    expect(after.total).toBeGreaterThan(before);
    expect(after.entries[0].rescueId).toBe(delivered.id);
    expect(pendingPointsFor(store(), DONOR, "donor").map((p) => p.rescue.id)).not.toContain(delivered.id);
  });

  it("explains the daily cap once it's reached", () => {
    const s = store();
    useRescueStore.setState({
      pointsLedger: [
        ...s.pointsLedger,
        { id: "p-x", rescueId: "r-x", role: "donor", personId: DONOR, points: 100, capped: false, reasons: [], at: at("19:00") },
      ],
    });
    expect(pointsSummary(store(), DONOR, at("20:00")).capReached).toBe(true);
  });
});

describe("community", () => {
  it("neighbourhood goals count host-confirmed meals only", () => {
    const katubedda = neighbourhoodProgress(store()).find((g) => g.area === "Katubedda")!;
    expect(katubedda).toMatchObject({ targetMeals: 1000 });
    expect(katubedda.meals).toBeGreaterThanOrEqual(732);
  });

  it("league ranks teams only, never individuals", () => {
    const rows = leagueTable(store());
    expect(rows).toHaveLength(3);
    expect(JSON.stringify(rows)).not.toMatch(/Hashini|Nuwan|Kasun/);
    expect(rows.filter((r) => r.rank !== null).map((r) => r.rank)).toEqual([1, 2, 3]);
  });
});
