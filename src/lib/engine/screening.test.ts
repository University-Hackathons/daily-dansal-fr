import { describe, expect, it } from "vitest";
import { screenListing } from "./screening";
import { FRIDAY_8PM, makeListing } from "./test-fixtures";

const levels = (overrides: Parameters<typeof makeListing>[0], now = FRIDAY_8PM) =>
  screenListing(makeListing(overrides), now);

describe("screenListing", () => {
  it("never approves: a clean listing is just 'ok' with a reminder the host still checks", () => {
    const r = levels({});
    expect(r.level).toBe("ok");
    expect(r.reasons[0].text).toContain("host still checks");
  });
  it("blocks an expired listing", () => {
    expect(levels({ cookedAt: "2026-12-11T17:00:00+05:30" }).level).toBe("block");
  });
  it("blocks raw meat or fish at room temperature, but not when refrigerated", () => {
    expect(levels({ containsRawMeatOrFish: true }).level).toBe("block");
    expect(levels({ containsRawMeatOrFish: true, storage: "refrigerated" }).level).toBe("ok");
  });
  it("flags dairy or egg dishes left at room temperature for over an hour", () => {
    expect(levels({ containsDairyOrEgg: true, cookedAt: "2026-12-11T19:30:00+05:30" }).level).toBe("ok");
    expect(levels({ containsDairyOrEgg: true, cookedAt: "2026-12-11T18:50:00+05:30" }).level).toBe("check");
  });
  it("flags very large listings and unconfirmed allergens", () => {
    expect(levels({ portions: 101 }).level).toBe("check");
    expect(levels({ portions: 100 }).level).toBe("ok");
    const r = levels({ allergensConfirmed: false, portions: 150 });
    expect(r.level).toBe("check");
    expect(r.reasons).toHaveLength(2);
  });
  it("keeps the check reasons when it blocks", () => {
    const r = levels({ containsRawMeatOrFish: true, allergensConfirmed: false });
    expect(r.level).toBe("block");
    expect(r.reasons.map((x) => x.key)).toEqual([
      "engine.screening.block.rawAtRoomTemp",
      "engine.screening.check.allergens",
    ]);
  });
});
