import { describe, expect, it } from "vitest";
import { getSafeUntil, getSafetyClock, getSafetyStatus, HURRY_THRESHOLD_MINUTES } from "./safety";
import { makeListing } from "./test-fixtures";

const COOKED = "2026-12-11T18:00:00+05:30";

describe("getSafeUntil", () => {
  it("gives room temperature 2 h (WHO Five Keys)", () => {
    expect(getSafeUntil(COOKED, "room_temp").toISOString()).toBe(new Date("2026-12-11T20:00:00+05:30").toISOString());
  });
  it("gives hot-held food 4 h and refrigerated food 24 h", () => {
    expect(getSafeUntil(COOKED, "hot_held").toISOString()).toBe(new Date("2026-12-11T22:00:00+05:30").toISOString());
    expect(getSafeUntil(COOKED, "refrigerated").toISOString()).toBe(new Date("2026-12-12T18:00:00+05:30").toISOString());
  });
  it("accepts a Date as well as an ISO string", () => {
    expect(getSafeUntil(new Date(COOKED), "room_temp").getTime()).toBe(getSafeUntil(COOKED, "room_temp").getTime());
  });
});

describe("getSafetyStatus", () => {
  const safeUntil = "2026-12-11T20:00:00+05:30";
  it("is safe with 45 or more minutes left", () => {
    expect(getSafetyStatus("2026-12-11T19:15:00+05:30", safeUntil)).toBe("safe");
    expect(HURRY_THRESHOLD_MINUTES).toBe(45);
  });
  it("is hurry under 45 minutes", () => {
    expect(getSafetyStatus("2026-12-11T19:16:00+05:30", safeUntil)).toBe("hurry");
    expect(getSafetyStatus("2026-12-11T19:59:59+05:30", safeUntil)).toBe("hurry");
  });
  it("is expired at or after safeUntil", () => {
    expect(getSafetyStatus(safeUntil, safeUntil)).toBe("expired");
    expect(getSafetyStatus("2026-12-11T21:00:00+05:30", safeUntil)).toBe("expired");
  });
});

describe("getSafetyClock", () => {
  it("locks an expired listing and explains the rule", () => {
    const clock = getSafetyClock(makeListing({ cookedAt: COOKED }), "2026-12-11T20:10:00+05:30");
    expect(clock.status).toBe("expired");
    expect(clock.locked).toBe(true);
    expect(clock.minutesLeft).toBe(-10);
    expect(clock.explanation.text).toContain("WHO Five Keys");
    expect(clock.explanation.text).toContain("20:00");
  });
});
