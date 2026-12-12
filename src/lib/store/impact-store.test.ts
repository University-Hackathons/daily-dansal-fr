import { beforeEach, describe, expect, it } from "vitest";
import { COMMUNITY_MONTH_SEED, DONOR_PAST_RESCUES, ZERO_WASTE_WALL_SEED } from "@/lib/data";
import { estimateImpact } from "@/lib/engine/impact";
import { communityMonth, donorMonthImpact, rescueImpact, useRescueStore, zeroWasteWall } from "./rescue-store";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const DONOR = "d-sunrise";
const sunriseDelivered = () =>
  Object.values(store().rescues).find((r) => r.donorId === DONOR && r.status === "delivered")!;

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("tonight");
});

describe("Impact card", () => {
  it("only exists once the host confirms", () => {
    const rescue = sunriseDelivered();
    expect(rescueImpact(store(), rescue.id)).toBeNull();
    expect(store().hostConfirm(rescue.id, 18, at("20:05"), undefined, "warm")).toBe(true);
    expect(rescueImpact(store(), rescue.id)).toMatchObject({ ...estimateImpact(18), thanks: "warm" });
  });

  it("falls back to the default thank-you line", () => {
    const rescue = sunriseDelivered();
    store().hostConfirm(rescue.id, 18, at("20:05"));
    expect(rescueImpact(store(), rescue.id)?.thanks).toBe("everyone");
  });

  it("a rejected rescue never gets one", () => {
    const rescue = sunriseDelivered();
    store().hostReject(rescue.id, "packaging", at("20:05"));
    expect(rescueImpact(store(), rescue.id)).toBeNull();
  });
});

describe("donor month", () => {
  const decemberSeed = DONOR_PAST_RESCUES[DONOR].filter((r) => r.date.startsWith("2026-12"));
  const seedMeals = decemberSeed.reduce((s, r) => s + r.meals, 0);

  it("counts this month's seed rescues before tonight", () => {
    const month = donorMonthImpact(store(), DONOR, at("20:00"));
    expect(month).toMatchObject({ month: "2026-12", rescues: decemberSeed.length, meals: seedMeals, cards: [] });
    expect(month.weeks).toHaveLength(6);
  });

  it("adds tonight's host-confirmed meals and an Impact card", () => {
    const rescue = sunriseDelivered();
    store().hostConfirm(rescue.id, 18, at("20:05"));
    const month = donorMonthImpact(store(), DONOR, at("20:10"));
    expect(month.rescues).toBe(decemberSeed.length + 1);
    expect(month.meals).toBe(seedMeals + 18);
    expect(month.weeks.at(-1)?.meals).toBe(18 + 13 + 18 + 20 + 17);
    expect(month.cards.map((r) => r.id)).toEqual([rescue.id]);
  });
});

describe("Zero-Waste Wall", () => {
  it("is opt-in: Sunrise is off the wall until Ruwan turns it on", () => {
    const ids = () => zeroWasteWall(store(), at("20:00")).map((w) => w.donorId);
    expect(ids()).not.toContain(DONOR);
    expect(ids()).toEqual(expect.arrayContaining(ZERO_WASTE_WALL_SEED.map((w) => w.donorId)));
    store().setWallOptIn(DONOR, true);
    expect(donorMonthImpact(store(), DONOR, at("20:00")).onWall).toBe(true);
    expect(ids()).toContain(DONOR);
    store().setWallOptIn(DONOR, false);
    expect(ids()).not.toContain(DONOR);
  });
});

describe("This month here", () => {
  it("adds this session's host-confirmed rescues to the month seed", () => {
    const before = communityMonth(store(), at("20:00"));
    expect(before.pointsActive).toBe(COMMUNITY_MONTH_SEED.activePointIds.length);
    store().hostConfirm(sunriseDelivered().id, 18, at("20:05"));
    const after = communityMonth(store(), at("20:10"));
    expect(after.rescues).toBe(before.rescues + 1);
    expect(after.meals).toBe(before.meals + 18);
    expect(after.kgFood).toBe(estimateImpact(after.meals).kgFood);
  });
});
