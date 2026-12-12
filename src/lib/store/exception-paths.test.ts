import { beforeEach, describe, expect, it } from "vitest";
import { SAMPLE_LISTINGS } from "@/lib/data";
import { replayOutbox } from "./outbox";
import { listingInput, type CreateListingInput } from "./rescue/actions";
import {
  assuranceRecord,
  donorSearchStage,
  hostCollectRequests,
  notificationsFor,
  useRescueStore,
  volunteerOffers,
} from "./rescue-store";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const sample = (id: string, overrides: Partial<CreateListingInput> = {}) =>
  listingInput(SAMPLE_LISTINGS.find((l) => l.id === id)!, overrides);
const list = (input: CreateListingInput, now: string) => {
  const id = store().createListing(input, now)!;
  store().confirmListing(id, now);
  return id;
};
const rescue = (id: string) => store().rescues[id];
const donorNews = () => notificationsFor(store(), "donor");

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("empty");
});

describe("nobody accepts", () => {
  it("an unanswered offer lapses after 10 minutes and the next volunteer is asked", () => {
    // Buns at 20:00 go to Tharindu (simulated); decline so Hashini (the persona, who never auto-answers) is asked.
    const id = list(sample("l-buns", { cookedAt: at("19:50") }), at("20:00"));
    store().declineOffer(id, "v-tharindu", at("20:00"));
    expect(rescue(id).offer?.volunteerId).toBe("v-hashini");
    store().tick(at("20:09"));
    expect(rescue(id).offer?.volunteerId).toBe("v-hashini");
    store().tick(at("20:10"));
    expect(rescue(id).timedOutBy).toContain("v-hashini");
    expect(rescue(id).offer?.volunteerId).not.toBe("v-hashini");
  });

  it("nobody eligible → no_volunteer and the donor sees Still looking…", () => {
    const id = list(sample("l-buns", { portions: 90, cookedAt: at("19:30") }), at("20:00"));
    expect(rescue(id).status).toBe("no_volunteer");
    expect(donorSearchStage(rescue(id), at("20:00"))).toBe("stillLooking");
    expect(donorNews()[0].kind).toBe("noVolunteer");
  });

  it("under 45 minutes left it escalates: the nearest Point is asked and up to 3 volunteers at once", () => {
    // 40 portions at a Katubedda canteen, safe until 21:30. Everyone asked says no.
    const id = list(sample("l-string-hoppers", { cookedAt: at("19:30") }), at("20:00"));
    for (let i = 0; i < 20 && rescue(id).offer; i++) store().declineOffer(id, rescue(id).offer!.volunteerId, at("20:00"));
    expect(rescue(id).status).toBe("no_volunteer");
    store().tick(at("20:45"));
    expect(rescue(id).status).toBe("no_volunteer"); // exactly 45 minutes left
    store().tick(at("20:46"));
    const r = rescue(id);
    expect(r.status).toBe("escalated");
    const ids = r.groupOffers!.map((o) => o.volunteerId);
    expect(ids.length).toBeGreaterThan(0);
    expect(ids.length).toBeLessThanOrEqual(3);
    expect(new Set(ids).size).toBe(ids.length);
    expect(r.hostAsk?.pointId).toBeTruthy();
  });

  it("Sunrise's 90 buns: Still looking, then escalation asks St. Anne's with a toast for each role, then a gentle expiry", () => {
    const id = list(sample("l-buns", { portions: 90, cookedAt: at("18:52") }), at("19:48"));
    store().tick(at("20:00"));
    expect(rescue(id).status).toBe("no_volunteer");

    store().tick(at("20:08")); // 44 minutes left
    expect(rescue(id)).toMatchObject({ status: "escalated", hostAsk: { pointId: "p-st-annes" } });
    expect(rescue(id).groupOffers).toEqual([]); // nobody can carry 90
    expect(hostCollectRequests(store())).toHaveLength(1);
    expect(notificationsFor(store(), "host")[0].kind).toBe("collectRequest");
    expect(donorNews()[0]).toMatchObject({ kind: "escalated", body: "rescue.notify.widened.hostOnly" });
    expect(notificationsFor(store(), "volunteer")[0].kind).toBe("escalated");

    store().tick(at("20:52"));
    expect(rescue(id)).toMatchObject({ status: "expired", offer: null, groupOffers: undefined, hostAsk: undefined });
    expect(donorNews()[0]).toMatchObject({ kind: "expired", body: "rescue.notify.expiredDonor.body" });
    // Locked: nobody can take it any more.
    expect(store().hostCollect(id, "p-st-annes", at("20:53"))).toBe(false);
    expect(store().adoptRescue(id, "v-hashini", at("20:53"))).toBe(false);
  });

  it("the host can collect it themselves; points go to the donor only after the host's check", () => {
    const id = list(sample("l-buns", { portions: 90, cookedAt: at("18:52") }), at("19:48"));
    store().tick(at("20:08"));
    expect(store().hostCollect(id, "p-st-annes", at("20:09"))).toBe(true);
    expect(rescue(id)).toMatchObject({ status: "matched", collector: "host", pointId: "p-st-annes", volunteerId: undefined });
    expect(hostCollectRequests(store())).toHaveLength(0);
    expect(store().hostCollected(id, "p-st-annes", at("20:35"))).toBe(true);
    expect(rescue(id).status).toBe("delivered");
    expect(store().hostConfirm(id, 90, at("20:40"))).toBe(true);
    expect(store().pointsLedger.map((p) => p.role)).toEqual(["donor"]);
  });

  it("in a group offer the first yes wins and the others are withdrawn", () => {
    const id = list(sample("l-buns", { cookedAt: at("19:20") }), at("20:00")); // safe until 21:20
    store().declineOffer(id, rescue(id).offer!.volunteerId, at("20:00"));
    expect(store().escalate(id, at("20:36"))).toBe(true);
    const group = rescue(id).groupOffers!;
    if (group.length === 0) return;
    const first = group[0].volunteerId;
    expect(store().acceptOffer(id, first, at("20:36"))).toBe(true);
    expect(rescue(id)).toMatchObject({ status: "matched", volunteerId: first, groupOffers: undefined, hostAsk: undefined });
    for (const other of group.slice(1)) expect(store().acceptOffer(id, other.volunteerId, at("20:37"))).toBe(false);
  });

  it("Hashini sees an escalation group offer as one of her offers", () => {
    const id = list(sample("l-kottu", { cookedAt: at("19:30") }), at("20:00"));
    store().escalate(id, at("20:46"));
    const mine = rescue(id).groupOffers?.some((o) => o.volunteerId === "v-hashini");
    expect(volunteerOffers(store()).some((r) => r.id === id)).toBe(!!mine);
  });

  it("a rescue still matching as usual can't be escalated early", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    expect(store().escalate(id, at("20:01"))).toBe(false);
  });
});

describe("unsafe and flagged listings", () => {
  it("a block (raw fish at room temperature) is flagged and never offered or escalated", () => {
    const id = list(sample("l-raw-fish", { donorId: "d-sunrise", cookedAt: at("19:45") }), at("20:00"));
    expect(rescue(id)).toMatchObject({ status: "flagged", offer: null, screening: { level: "block" } });
    expect(store().resolveChecks(id, ["engine.screening.block.rawAtRoomTemp"], at("20:01"))).toBe(false);
    expect(store().escalate(id, at("20:40"))).toBe(false);
    store().tick(at("21:50"));
    expect(rescue(id).status).toBe("expired");
    expect(volunteerOffers(store())).toHaveLength(0);
  });

  it("a check stays flagged until the donor confirms every item, then the host sees them on arrival", () => {
    const id = list(sample("l-buns", { cookedAt: at("18:50"), allergensConfirmed: false }), at("20:00"));
    expect(rescue(id)).toMatchObject({ status: "flagged", screening: { level: "check" } });
    expect(donorNews()[0].title).toBe("rescue.notify.flaggedCheck.title");
    const keys = rescue(id).screening!.reasons.map((r) => r.key);
    expect(keys).toEqual(["engine.screening.check.dairyEgg", "engine.screening.check.allergens"]);

    expect(store().resolveChecks(id, [keys[0]], at("20:01"))).toBe(false);
    expect(rescue(id).status).toBe("flagged");
    expect(store().resolveChecks(id, keys, at("20:01"))).toBe(true);
    expect(rescue(id).status).toBe("listed");
    expect(rescue(id).checkOnArrival?.map((r) => r.key)).toEqual(keys);
  });

  it("fixing a check item (allergens) leaves only the rest to confirm", () => {
    const id = list(sample("l-buns", { cookedAt: at("18:50"), allergensConfirmed: false }), at("20:00"));
    expect(store().fixListing(id, { allergensConfirmed: true }, at("20:01"))).toBe(true);
    expect(rescue(id).status).toBe("flagged");
    expect(rescue(id).screening!.reasons.map((r) => r.key)).toEqual(["engine.screening.check.dairyEgg"]);
  });
});

describe("rejected at the hub", () => {
  it("both donor and volunteer get the explanation, 0 points, and the Assurance Record shows it", () => {
    store().loadScenario("rejected_at_hub");
    const r = Object.values(store().rescues).find((x) => x.status === "rejected_at_hub")!;
    expect(r).toMatchObject({ donorId: "d-sunrise", volunteerId: "v-hashini", rejectReason: "packaging" });
    expect(store().pointsLedger.filter((p) => p.rescueId === r.id)).toEqual([]);
    expect(donorNews()[0]).toMatchObject({ kind: "rejected", read: false });
    expect(notificationsFor(store(), "volunteer").find((n) => n.rescueId === r.id)?.kind).toBe("rejected");
    expect(assuranceRecord(store(), r.id)?.hostCheck).toMatchObject({ kind: "host_reject", reason: "packaging" });
  });
});

describe("test scenarios", () => {
  it.each(["happy_path", "unsafe_listing", "no_volunteer", "offline_volunteer", "rejected_at_hub"] as const)(
    "%s loads",
    (name) => {
      store().loadScenario(name);
      expect(store().scenario).toBe(name);
      expect(Object.keys(store().rescues).length).toBeGreaterThan(0);
    },
  );

  it("unsafe_listing: one blocked and one waiting for checks, both Sunrise's", () => {
    store().loadScenario("unsafe_listing");
    const flagged = Object.values(store().rescues).filter((r) => r.status === "flagged");
    expect(flagged.map((r) => [r.donorId, r.screening?.level]).sort()).toEqual([
      ["d-sunrise", "block"],
      ["d-sunrise", "check"],
    ]);
  });

  it("happy_path: a new Sunrise listing is offered to Hashini, not Tharindu (at his weekly cap)", () => {
    store().loadScenario("happy_path");
    expect(volunteerOffers(store())).toHaveLength(0);
    const id = list(sample("l-buns", { cookedAt: at("19:50") }), at("20:01"));
    expect(rescue(id).offer).toMatchObject({ volunteerId: "v-hashini", pointId: "p-st-annes" });
  });
});

describe("offline outbox", () => {
  it("replays saved actions in order, with the time they were done", () => {
    store().loadScenario("offline_volunteer");
    const kottu = volunteerOffers(store())[0];
    expect(kottu).toBeTruthy();
    const result = replayOutbox(store(), [
      { id: "1", kind: "accept", rescueId: kottu.id, at: at("20:01") },
      { id: "2", kind: "scan", rescueId: kottu.id, at: at("20:15"), place: "donor", code: "0000" },
    ]);
    expect(result).toEqual({ synced: 1, failed: 1 }); // wrong code is refused, never forced
    expect(rescue(kottu.id)).toMatchObject({ status: "matched", volunteerId: "v-hashini" });
  });

  it("refuses an accept that reaches the server after the offer lapsed", () => {
    store().loadScenario("offline_volunteer");
    const kottu = volunteerOffers(store())[0];
    store().tick(at("20:09")); // offered 19:58: lapsed at 20:08 and went to someone else
    const result = replayOutbox(store(), [{ id: "1", kind: "accept", rescueId: kottu.id, at: at("20:02") }]);
    expect(result.failed).toBe(1);
  });
});
