import { beforeEach, describe, expect, it } from "vitest";
import { servingsHistory } from "@/lib/data";
import {
  hostAwaitingCheck,
  hostBroadcasts,
  hostStats,
  hostTonight,
  notificationsFor,
  servingsByNight,
  useRescueStore,
} from "./rescue-store";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const ALL = { withinSafeTime: true, packagingIntact: true, looksNormal: true, matchesListing: true };

/** Tonight: Sunrise buns delivered to St. Anne's by Tharindu, waiting for the host. Safe until 21:10. */
function delivered(): string {
  store().loadScenario("tonight");
  const [r] = hostAwaitingCheck(store());
  expect(r).toBeDefined();
  return r.id;
}

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("empty");
});

describe("Tonight at St. Anne's", () => {
  it("lists arrivals first and sums counts only", () => {
    const id = delivered();
    expect(hostTonight(store())[0].id).toBe(id);
    const stats = hostStats(store());
    expect(stats.arrivals).toBe(hostTonight(store()).length);
    expect(stats.peopleExpected).toBe(45);
    expect(Object.keys(stats).sort()).toEqual(["arrivals", "peopleExpected", "portions", "servedTonight"]);
  });
});

describe("arrival check", () => {
  it("Accept & serve releases points to donor and volunteer and records the checks", () => {
    const id = delivered();
    expect(store().hostConfirm(id, 18, at("20:05"), ALL)).toBe(true);
    const r = store().rescues[id];
    expect(r).toMatchObject({ status: "confirmed", servings: 18 });
    expect(store().pointsLedger.filter((e) => e.rescueId === id).map((e) => e.role).sort()).toEqual(["donor", "volunteer"]);
    expect(store().handoverLogs.find((h) => h.rescueId === id && h.kind === "host_confirm")?.hostChecks).toEqual(ALL);
    expect(hostStats(store()).servedTonight).toBe(18);
  });

  it("refuses to accept with a failed check or past the Safety Clock", () => {
    const id = delivered();
    expect(store().hostConfirm(id, 18, at("20:05"), { ...ALL, looksNormal: false })).toBe(false);
    expect(store().hostConfirm(id, 18, at("23:00"), ALL)).toBe(false);
    expect(store().rescues[id].status).toBe("delivered");
  });

  it("Can't accept: 0 points for everyone, flagged for review, a gentle note for the donor", () => {
    const id = delivered();
    expect(store().hostReject(id, "not_as_listed", at("20:05"), { ...ALL, matchesListing: false })).toBe(true);
    const r = store().rescues[id];
    expect(r).toMatchObject({ status: "rejected_at_hub", rejectReason: "not_as_listed", needsReview: true });
    expect(store().pointsLedger.filter((e) => e.rescueId === id)).toHaveLength(0);
    const note = notificationsFor(store(), "donor").find((n) => n.rescueId === id && n.kind === "rejected");
    expect(note?.body).toBe("rescue.notify.rejectedDonor.not_as_listed");
  });
});

describe("broadcast SMS", () => {
  it("adds one message with the subscriber count only", () => {
    const before = store().smsMessages.length;
    const id = store().broadcastSms("p-st-annes", { from: "18:00", until: "22:30", foods: ["rice_curry", "buns"] }, at("20:00"));
    expect(id).not.toBeNull();
    expect(store().smsMessages).toHaveLength(before + 1);
    const [m] = hostBroadcasts(store());
    expect(m).toMatchObject({ template: "broadcast", sentTo: 120, vars: { foods: "rice_curry,buns" } });
    expect(JSON.stringify(m)).not.toMatch(/\+?94|07\d/);
  });

  it("refuses an empty food list or an empty time window", () => {
    expect(store().broadcastSms("p-st-annes", { from: "18:00", until: "22:30", foods: [] }, at("20:00"))).toBeNull();
    expect(store().broadcastSms("p-st-annes", { from: "18:00", until: "18:00", foods: ["buns"] }, at("20:00"))).toBeNull();
  });
});

describe("history", () => {
  it("is 14 seeded nights plus tonight's confirmed servings", () => {
    expect(servingsByNight(store())).toEqual(servingsHistory("p-st-annes"));
    const id = delivered();
    store().hostConfirm(id, 18, at("20:05"), ALL);
    const nights = servingsByNight(store());
    expect(nights.at(-1)).toEqual({ date: "2026-12-11", servings: 18 });
    expect(nights).toHaveLength(15);
  });
});
