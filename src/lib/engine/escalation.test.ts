import { describe, expect, it } from "vitest";
import {
  ESCALATE_BELOW_MINUTES,
  ESCALATION_VOLUNTEERS,
  OFFER_TIMEOUT_MINUTES,
  minutesLeft,
  offerTimedOut,
  searchStage,
} from "./escalation";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const stage = (now: string, opts: { listedAt?: string; safeUntil?: string; noneEligible?: boolean } = {}) =>
  searchStage({
    listedAt: opts.listedAt ?? at("20:00"),
    safeUntil: opts.safeUntil ?? at("21:30"),
    noneEligible: opts.noneEligible ?? false,
    now,
  });

describe("escalation rules", () => {
  it("uses the brief's numbers: 10-minute offers, escalate under 45 minutes, 3 volunteers at once", () => {
    expect(OFFER_TIMEOUT_MINUTES).toBe(10);
    expect(ESCALATE_BELOW_MINUTES).toBe(45);
    expect(ESCALATION_VOLUNTEERS).toBe(3);
  });

  it("an offer lapses after exactly 10 minutes", () => {
    expect(offerTimedOut(at("20:00"), at("20:09"))).toBe(false);
    expect(offerTimedOut(at("20:00"), at("20:10"))).toBe(true);
  });

  it("searching → still looking after 10 minutes with no taker", () => {
    expect(stage(at("20:09"))).toBe("searching");
    expect(stage(at("20:10"))).toBe("stillLooking");
  });

  it("still looking at once when nobody is eligible", () => {
    expect(stage(at("20:01"), { noneEligible: true })).toBe("stillLooking");
  });

  it("escalates under 45 minutes on the clock, whatever else is going on", () => {
    expect(stage(at("20:45"))).toBe("stillLooking"); // exactly 45 left
    expect(stage(at("20:46"))).toBe("escalate");
    expect(stage(at("20:01"), { safeUntil: at("20:30") })).toBe("escalate");
  });

  it("expired once the Safety Clock runs out: nobody is asked any more", () => {
    expect(stage(at("21:30"))).toBe("expired");
    expect(stage(at("22:00"))).toBe("expired");
    expect(minutesLeft(at("21:30"), at("22:00"))).toBe(0);
    expect(minutesLeft(at("21:30"), at("20:45"))).toBe(45);
  });
});
