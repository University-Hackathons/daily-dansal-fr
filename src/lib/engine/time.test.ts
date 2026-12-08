import { describe, expect, it } from "vitest";
import { formatSlTime, isWithinWindow, minutesBetween, slClock } from "./time";

describe("Sri Lanka time helpers", () => {
  it("reads weekday and clock in Sri Lanka time, not the device's", () => {
    // 23:30 UTC Thursday = 05:00 Friday in Colombo.
    expect(slClock("2026-12-10T23:30:00Z")).toEqual({ weekday: 5, minutes: 300, date: "2026-12-11" });
    expect(formatSlTime("2026-12-11T14:30:00Z")).toBe("20:00");
  });
  it("counts whole minutes", () => {
    expect(minutesBetween("2026-12-11T20:00:00+05:30", "2026-12-11T19:30:00+05:30")).toBe(-30);
  });
  it("checks normal and past-midnight windows", () => {
    const evening = { days: [5 as const], start: "17:00" as const, end: "22:00" as const };
    expect(isWithinWindow("2026-12-11T21:59:00+05:30", evening)).toBe(true);
    expect(isWithinWindow("2026-12-11T22:00:00+05:30", evening)).toBe(false);
    const late = { days: [5 as const], start: "22:00" as const, end: "02:00" as const };
    expect(isWithinWindow("2026-12-12T01:30:00+05:30", late)).toBe(true);
    expect(isWithinWindow("2026-12-13T01:30:00+05:30", late)).toBe(false);
  });
});
