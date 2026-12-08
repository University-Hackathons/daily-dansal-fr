import { describe, expect, it } from "vitest";
import { DEMO_DATE, DONORS } from "@/lib/data";
import type { SurplusDay, Weekday } from "@/lib/data/types";
import { forecastSurplus } from "./forecast";

/** Fridays before 11 Dec 2026 with the given portions (newest last). */
function fridays(portions: number[], flags: Partial<SurplusDay>[] = []): SurplusDay[] {
  const end = new Date("2026-12-11T12:00:00Z").getTime();
  return portions.map((p, i) => ({
    date: new Date(end - (portions.length - i) * 7 * 86_400_000).toISOString().slice(0, 10),
    weekday: 5 as Weekday,
    portions: p,
    isPoya: false,
    isRainy: false,
    ...flags[i],
  }));
}

describe("forecastSurplus", () => {
  const normal = { isPoya: false, isRainy: false };

  it("uses the same-weekday mean ± 1 standard deviation", () => {
    const r = forecastSurplus(fridays([10, 20, 10, 20, 10, 20, 10, 20]), DEMO_DATE, normal);
    expect(r.expected).toBe(15);
    expect([r.low, r.high]).toEqual([10, 20]);
    expect(r.sampleSize).toBe(8);
    expect(r.method.text).toContain("8 same-weekday evenings");
  });

  it("multiplies by 1.3 on poya days and 0.8 when rainy", () => {
    const history = fridays([20, 20, 20, 20]);
    expect(forecastSurplus(history, DEMO_DATE, { isPoya: true, isRainy: false }).expected).toBe(26);
    expect(forecastSurplus(history, DEMO_DATE, { isPoya: false, isRainy: true }).expected).toBe(16);
    const both = forecastSurplus(history, DEMO_DATE, { isPoya: true, isRainy: true });
    expect(both.expected).toBe(21);
    expect(both.method.key).toBe("engine.forecast.methodPoyaRain");
  });

  it("leaves poya and rainy days out of the baseline", () => {
    const r = forecastSurplus(fridays([20, 20, 90, 5], [{}, {}, { isPoya: true }, { isRainy: true }]), DEMO_DATE, normal);
    expect(r.sampleSize).toBe(2);
    expect(r.expected).toBe(20);
  });

  it("ignores other weekdays and anything older than 8 weeks", () => {
    const old = fridays([100, 10, 10, 10, 10, 10, 10, 10, 10]); // first is 9 weeks back
    expect(forecastSurplus(old, DEMO_DATE, normal).expected).toBe(10);
    const monday: SurplusDay = { date: "2026-12-07", weekday: 1, portions: 500, isPoya: false, isRainy: false };
    expect(forecastSurplus([...fridays([10]), monday], DEMO_DATE, normal).expected).toBe(10);
  });

  it("says so when there is no history", () => {
    const r = forecastSurplus([], DEMO_DATE, normal);
    expect([r.low, r.high, r.sampleSize]).toEqual([0, 0, 0]);
    expect(r.method.key).toBe("engine.forecast.methodNoData");
  });

  it("gives a sensible range for Sunrise Bakery on the demo Friday", () => {
    const sunrise = DONORS.find((d) => d.name === "Sunrise Bakery");
    const r = forecastSurplus(sunrise?.surplusHistory ?? [], DEMO_DATE, normal);
    expect(r.sampleSize).toBeGreaterThan(4);
    expect(r.low).toBeLessThanOrEqual(r.expected);
    expect(r.high).toBeGreaterThanOrEqual(r.expected);
  });
});
