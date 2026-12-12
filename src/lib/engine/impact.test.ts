import { describe, expect, it } from "vitest";
import { BADGE_SEED, DONOR_PAST_RESCUES } from "@/lib/data";
import {
  CO2E_PER_KG_FOOD,
  DEFAULT_THANKS,
  KG_PER_SERVING,
  THANKS_NOTES,
  estimateImpact,
  isThanksNote,
  mealsPerWeek,
  totalImpact,
} from "./impact";
import { weekStart } from "./gamification";

const NOW = "2026-12-11T20:00:00+05:30";

describe("impact estimates", () => {
  it("uses the labelled assumptions: 0.35 kg a meal, 2.5 kg CO2e per kg", () => {
    expect(KG_PER_SERVING).toBe(0.35);
    expect(CO2E_PER_KG_FOOD).toBe(2.5);
  });

  it("23 meals ≈ 8.1 kg of food and 20.1 kg CO2e, one decimal", () => {
    expect(estimateImpact(23)).toEqual({ meals: 23, kgFood: 8.1, kgCo2e: 20.1 });
  });

  it("never goes negative or fractional on meals", () => {
    expect(estimateImpact(-4)).toEqual({ meals: 0, kgFood: 0, kgCo2e: 0 });
    expect(estimateImpact(2.9).meals).toBe(2);
  });

  it("totals add meals first, then estimate once", () => {
    expect(totalImpact([1, 1, 1])).toEqual(estimateImpact(3));
    expect(totalImpact([])).toEqual({ meals: 0, kgFood: 0, kgCo2e: 0 });
  });
});

describe("meals per week", () => {
  it("buckets by Sri Lanka week (Monday start), oldest first, empty weeks as 0", () => {
    const weeks = mealsPerWeek(
      [
        { date: "2026-12-07", meals: 10 }, // Monday, this week
        { date: "2026-12-11", meals: 5 }, // Friday, this week
        { date: "2026-12-06", meals: 7 }, // Sunday, last week
        { date: "2026-10-01", meals: 99 }, // too old
      ],
      NOW,
      3,
    );
    expect(weeks).toEqual([
      { week: "2026-11-23", meals: 0 },
      { week: "2026-11-30", meals: 7 },
      { week: "2026-12-07", meals: 15 },
    ]);
  });
});

describe("thank-you notes", () => {
  it("are preset ids only, with a default", () => {
    expect(THANKS_NOTES).toContain(DEFAULT_THANKS);
    expect(isThanksNote("warm")).toBe(true);
    expect(isThanksNote("Thanks, Kamala!")).toBe(false);
  });
});

describe("seed history", () => {
  it("Sunrise's demo-week rescue days match the Zero-Waste Week badge seed", () => {
    const thisWeek = DONOR_PAST_RESCUES["d-sunrise"]
      .map((r) => r.date)
      .filter((d) => weekStart(`${d}T12:00:00+05:30`) === weekStart(NOW));
    expect(thisWeek).toEqual(BADGE_SEED["d-sunrise"].rescueDates);
  });
});
