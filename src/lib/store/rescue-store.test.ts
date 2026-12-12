import { beforeEach, describe, expect, it } from "vitest";
import { SAMPLE_LISTINGS } from "@/lib/data";
import { listingInput, type CreateListingInput } from "./rescue/actions";
import {
  assuranceRecord,
  donorActiveRescues,
  donorAssuranceRecords,
  hostAwaitingCheck,
  hostIncoming,
  notificationsFor,
  pointsBalance,
  rescueTimeline,
  unreadCount,
  useRescueStore,
  volunteerOffers,
} from "./rescue-store";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();

function sample(id: string, overrides: Partial<CreateListingInput> = {}): CreateListingInput {
  return listingInput(SAMPLE_LISTINGS.find((l) => l.id === id)!, overrides);
}

/** Creates and publishes a listing; returns the rescue id. */
function list(input: CreateListingInput, now: string): string {
  const id = store().createListing(input, now)!;
  store().confirmListing(id, now);
  return id;
}

const rescue = (id: string) => store().rescues[id];
const lastEvent = () => store().eventLog.at(-1)!;

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("empty");
});

describe("listing → match → collection → impact", () => {
  it("runs one donation end to end, with points only on host confirmation", () => {
    // Sunrise buns at 20:00: the engine picks Tharindu first; he declines, Hashini is next.
    const id = list(sample("l-buns"), at("20:00"));
    expect(rescue(id).status).toBe("listed");
    expect(rescue(id).offer?.volunteerId).toBe("v-tharindu");

    expect(store().declineOffer(id, "v-tharindu", at("20:01"))).toBe(true);
    expect(rescue(id).offer?.volunteerId).toBe("v-hashini");
    expect(volunteerOffers(store())).toHaveLength(1);
    expect(notificationsFor(store(), "volunteer")[0]).toMatchObject({ kind: "offer", rescueId: id });

    expect(store().acceptOffer(id, "v-hashini", at("20:02"))).toBe(true);
    expect(rescue(id)).toMatchObject({ status: "matched", volunteerId: "v-hashini", offer: null });
    const matched = notificationsFor(store(), "donor")[0];
    expect(matched.kind).toBe("matched");
    expect(matched.vars).toMatchObject({ volunteer: "Hashini" });
    expect(matched.vars.eta).toMatch(/^\d\d:\d\d$/);
    expect(hostIncoming(store(), rescue(id).pointId)).toHaveLength(1);

    expect(store().confirmPickup(id, at("20:10"))).toBe(true);
    expect(store().confirmDelivery(id, at("20:25"))).toBe(true);
    expect(rescue(id).status).toBe("delivered");
    expect(hostAwaitingCheck(store(), rescue(id).pointId)).toHaveLength(1);
    expect(store().pointsLedger).toHaveLength(0);

    expect(store().hostConfirm(id, 18, at("20:30"))).toBe(true);
    expect(rescue(id)).toMatchObject({ status: "confirmed", servings: 18 });
    const ledger = store().pointsLedger;
    expect(ledger.map((e) => e.personId).sort()).toEqual(["d-sunrise", "v-hashini"]);
    expect(pointsBalance(store(), "v-hashini")).toBeGreaterThanOrEqual(20);
    expect(pointsBalance(store(), "d-sunrise")).toBeGreaterThanOrEqual(10);
    expect(notificationsFor(store(), "donor")[0]).toMatchObject({ kind: "confirmed", vars: { meals: 18 } });
    expect(notificationsFor(store(), "volunteer")[0].kind).toBe("pointsEarned");
    expect(store().smsMessages.at(-1)).toMatchObject({ template: "mealsReady", vars: { meals: 18 } });
    expect(donorActiveRescues(store())).toHaveLength(0);
  });

  it("writes every transition to the event log with a timestamp", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    const moves = store().eventLog.filter((e) => e.rescueId === id && e.to);
    expect(moves.map((e) => e.to)).toEqual(["draft", "listed"]);
    for (const e of moves) expect(Date.parse(e.at)).not.toBeNaN();
  });
});

describe("invalid transitions are refused and logged", () => {
  it("can't pick up a rescue nobody accepted", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    expect(store().confirmPickup(id, at("20:05"))).toBe(false);
    expect(rescue(id).status).toBe("listed");
    expect(lastEvent()).toMatchObject({ action: "confirmPickup", ok: false, from: "listed", to: "picked_up" });
  });

  it("can't accept someone else's offer", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    expect(rescue(id).offer?.volunteerId).toBe("v-hashini");
    expect(store().acceptOffer(id, "v-kasun", at("20:01"))).toBe(false);
    expect(lastEvent()).toMatchObject({ action: "acceptOffer", ok: false });
  });

  it("refuses servings outside 1–portions", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    store().acceptOffer(id, "v-hashini", at("20:01"));
    store().confirmPickup(id, at("20:05"));
    store().confirmDelivery(id, at("20:20"));
    expect(store().hostConfirm(id, 0, at("20:25"))).toBe(false);
    expect(store().hostConfirm(id, 99, at("20:25"))).toBe(false);
    expect(rescue(id).status).toBe("delivered");
    expect(store().pointsLedger).toHaveLength(0);
  });
});

describe("points are written only by hostConfirm", () => {
  it("gives nobody points when the hub rejects the food", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    store().acceptOffer(id, "v-hashini", at("20:01"));
    store().confirmPickup(id, at("20:05"));
    store().confirmDelivery(id, at("20:20"));
    expect(store().hostReject(id, "temperature", at("20:22"))).toBe(true);
    expect(rescue(id).status).toBe("rejected_at_hub");
    expect(store().pointsLedger).toHaveLength(0);
    expect(notificationsFor(store(), "volunteer")[0]).toMatchObject({
      kind: "rejected",
      body: "rescue.notify.rejected.temperature",
    });
    // And it can't be confirmed afterwards.
    expect(store().hostConfirm(id, 10, at("20:25"))).toBe(false);
    expect(store().pointsLedger).toHaveLength(0);
  });

  it("can't confirm before delivery", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    store().acceptOffer(id, "v-hashini", at("20:01"));
    expect(store().hostConfirm(id, 10, at("20:05"))).toBe(false);
    expect(store().pointsLedger).toHaveLength(0);
  });
});

describe("Safety Clock expiry", () => {
  it("expires overdue pre-delivery rescues and tells the donor", () => {
    // Buns cooked 19:15 at room temperature: safe until 21:15.
    const id = list(sample("l-buns"), at("20:00"));
    expect(store().expireOverdue(at("21:14"))).toBe(0);
    expect(store().expireOverdue(at("21:15"))).toBe(1);
    expect(rescue(id)).toMatchObject({ status: "expired", offer: null });
    expect(notificationsFor(store(), "donor")[0]).toMatchObject({ kind: "expired", vars: { time: "21:15" } });
    // Locked: it can't be matched or accepted any more.
    expect(store().runMatching(id, at("21:16"))).toBeNull();
    expect(store().acceptOffer(id, "v-tharindu", at("21:16"))).toBe(false);
  });

  it("never expires food that already reached the hub", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    store().acceptOffer(id, "v-hashini", at("20:01"));
    store().confirmPickup(id, at("20:05"));
    store().confirmDelivery(id, at("20:20"));
    expect(store().expireOverdue(at("23:00"))).toBe(0);
    expect(rescue(id).status).toBe("delivered");
  });

  it("sends an already-expired draft straight to expired", () => {
    const id = store().createListing(sample("l-buns"), at("21:30"))!;
    expect(store().confirmListing(id, at("21:30"))).toBe("expired");
  });
});

describe("flagged, no volunteer, escalation and adoption", () => {
  it("flags raw fish at room temperature, then lists it once the donor fixes storage", () => {
    const id = list(sample("l-raw-fish"), at("20:00"));
    expect(rescue(id).status).toBe("flagged");
    expect(notificationsFor(store(), "donor")).toHaveLength(0); // not Ruwan's listing
    expect(store().fixListing(id, { containsRawMeatOrFish: true }, at("20:01"))).toBe(false);
    expect(store().fixListing(id, { storage: "refrigerated" }, at("20:02"))).toBe(true);
    expect(rescue(id).status).toBe("listed");
    expect(rescue(id).offer).not.toBeNull();
  });

  it("lets the donor cancel a flagged listing", () => {
    const id = list(sample("l-raw-fish"), at("20:00"));
    expect(store().cancelRescue(id, at("20:01"))).toBe(true);
    expect(rescue(id).status).toBe("cancelled");
  });

  it("goes listed → no_volunteer → escalated → matched", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    // Everyone eligible says no.
    for (let i = 0; i < 20 && rescue(id).offer; i++) {
      store().declineOffer(id, rescue(id).offer!.volunteerId, at("20:01"));
    }
    expect(rescue(id).status).toBe("no_volunteer");
    expect(store().escalate(id, at("20:02"))).toBe(true);
    expect(rescue(id).status).toBe("escalated");
    // Offered to several volunteers at once; the first yes wins.
    const offer = rescue(id).groupOffers![0];
    expect(offer).toBeDefined();
    expect(store().acceptOffer(id, offer.volunteerId, at("20:03"))).toBe(true);
    expect(rescue(id).status).toBe("matched");
  });

  it("can't escalate a rescue that still has volunteers", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    expect(store().escalate(id, at("20:01"))).toBe(false);
  });

  it("lets a volunteer adopt an open rescue", () => {
    const id = list(sample("l-buns"), at("20:00"));
    expect(store().adoptRescue(id, "v-hashini", at("20:01"))).toBe(true);
    expect(rescue(id)).toMatchObject({ status: "matched", volunteerId: "v-hashini", adopted: true });
  });
});

describe("simulated volunteers and notifications", () => {
  it("moves another volunteer's rescue along on clock ticks", () => {
    const id = list(sample("l-buns"), at("20:00"));
    expect(rescue(id).offer?.volunteerId).toBe("v-tharindu");
    store().tick(at("20:02"));
    expect(rescue(id).status).toBe("listed");
    store().tick(at("20:03"));
    expect(rescue(id).status).toBe("matched");
    // Tharindu checks in at the pickup ETA; Ruwan (the reviewer's donor) must hand over.
    const eta = rescue(id).pickupEta!;
    store().tick(eta);
    expect(rescue(id).status).toBe("matched");
    expect(store().handoverLogs.map((h) => h.kind)).toEqual(["checkin"]);
    expect(unreadCount(store(), "donor")).toBeGreaterThan(0);
    const full = { sealed: true, withinSafeTime: true, allergenLabel: true, photo: false };
    expect(store().donorConfirmHandover(id, full, eta)).toBe(true);
    // The simulated volunteer scans the QR a minute later.
    store().tick(new Date(new Date(eta).getTime() + 60_000));
    expect(rescue(id).status).toBe("picked_up");
    expect(store().handoverLogs.map((h) => h.kind)).toEqual(["checkin", "donor_handover", "pickup"]);
    store().tick(at("20:50"));
    // Delivered to St. Anne's, the reviewer's Point: waits for the host.
    expect(rescue(id).status).toBe("delivered");
    expect(hostAwaitingCheck(store())).toHaveLength(1);
  });

  it("counts unread per role and marks them read", () => {
    list(sample("l-kottu"), at("20:00"));
    expect(unreadCount(store(), "volunteer")).toBe(1);
    expect(unreadCount(store(), "donor")).toBe(0);
    store().markAllRead("volunteer");
    expect(unreadCount(store(), "volunteer")).toBe(0);
  });
});

describe("scenarios", () => {
  it("resets to the seeded evening and bumps the generation", () => {
    const before = store().generation;
    store().resetDemo();
    expect(store().generation).toBe(before + 1);
    const statuses = Object.values(store().rescues).map((r) => r.status).sort();
    expect(statuses).toEqual(["confirmed", "delivered", "listed"]);
    expect(volunteerOffers(store())).toHaveLength(1);
    expect(hostAwaitingCheck(store())).toHaveLength(1);
    expect(unreadCount(store(), "host")).toBe(0);
  });

  it("loads the no-volunteer scenario", () => {
    store().loadScenario("no_volunteer");
    const big = Object.values(store().rescues).find((r) => store().listings[r.listingId].portions === 90)!;
    expect(big.status).toBe("no_volunteer");
    expect(notificationsFor(store(), "donor")[0].kind).toBe("noVolunteer");
  });
});

describe("standing hold and quick-list extras", () => {
  it("holds a volunteer once per evening", () => {
    expect(store().holdVolunteer("d-sunrise", 18, at("18:00"))).not.toBeNull();
    expect(store().holds[0]).toMatchObject({ donorId: "d-sunrise", date: "2026-12-11", expectedPortions: 18, readyAround: "20:30" });
    expect(store().holdVolunteer("d-sunrise", 18, at("19:00"))).toBeNull();
    expect(lastEvent()).toMatchObject({ action: "holdVolunteer", ok: false });
  });

  it("keeps quick-list items, allergens and notes on the listing", () => {
    const id = list(
      {
        ...sample("l-buns"),
        items: [{ kind: "key", key: "buns" }, { kind: "text", text: "Fish buns" }],
        allergens: ["gluten", "egg"],
        dietTags: ["no_beef", "contains_egg"],
        notes: "Back door",
      },
      at("20:00"),
    );
    const listing = store().listings[rescue(id).listingId];
    expect(listing.items).toHaveLength(2);
    expect(listing.notes).toBe("Back door");
    expect(rescue(id).status).toBe("listed");
  });
});

describe("handover at the donor", () => {
  const full = { sealed: true, withinSafeTime: true, allergenLabel: true, photo: false };

  it("refuses a handover before check-in, an incomplete checklist, or twice", () => {
    const id = list(sample("l-buns"), at("20:00"));
    store().tick(at("20:03"));
    expect(store().donorConfirmHandover(id, full, at("20:04"))).toBe(false);
    expect(store().volunteerCheckIn(id, at("20:10"))).toBe(true);
    expect(store().volunteerCheckIn(id, at("20:11"))).toBe(false);
    expect(store().donorConfirmHandover(id, { ...full, allergenLabel: false }, at("20:11"))).toBe(false);
    expect(store().donorConfirmHandover(id, full, at("20:11"))).toBe(true);
    expect(store().donorConfirmHandover(id, full, at("20:12"))).toBe(false);
    const log = store().handoverLogs.find((h) => h.kind === "donor_handover");
    expect(log).toMatchObject({ by: "donor", personId: "d-sunrise", checklist: full });
  });

  it("refuses a handover past the Safety Clock", () => {
    const id = list(sample("l-buns"), at("20:00"));
    store().tick(at("20:03"));
    store().volunteerCheckIn(id, at("20:10"));
    const late = new Date(new Date(rescue(id).safeUntil).getTime() + 60_000);
    expect(store().donorConfirmHandover(id, full, late)).toBe(false);
    expect(lastEvent()).toMatchObject({ action: "donorConfirmHandover", ok: false, note: "past the Safety Clock" });
  });

  it("keeps the match factors for \"Why this match?\"", () => {
    const id = list(sample("l-buns"), at("20:00"));
    expect(rescue(id).offer?.factors?.map((f) => f.id)).toContain("timeMargin");
    store().tick(at("20:03"));
    expect(rescue(id).matchFactors?.length).toBeGreaterThan(0);
  });

  it("other donors hand over by themselves", () => {
    const id = list(sample("l-kottu"), at("20:00"));
    store().declineOffer(id, "v-hashini", at("20:01"));
    store().tick(at("21:30"));
    const kinds = store().handoverLogs.filter((h) => h.rescueId === id).map((h) => h.kind);
    expect(kinds.slice(0, 3)).toEqual(["checkin", "donor_handover", "pickup"]);
  });
});

describe("timeline and Assurance Record", () => {
  const full = { sealed: true, withinSafeTime: true, allergenLabel: true, photo: true };

  it("builds the timeline from the event log", () => {
    const id = list(sample("l-buns"), at("20:00"));
    store().tick(at("20:03"));
    const steps = rescueTimeline(store(), id);
    expect(steps.map((s) => s.status)).toEqual(["listed", "matched", "picked_up", "delivered", "confirmed"]);
    expect(steps.map((s) => s.state)).toEqual(["done", "current", "upcoming", "upcoming", "upcoming"]);
    expect(steps[1].at).toBe(new Date(at("20:03")).toISOString());
    expect(steps[2].at).toBeUndefined();
  });

  it("ends the timeline where a rescue stopped", () => {
    const id = list(sample("l-buns", { portions: 90, cookedAt: at("19:45") }), at("20:00"));
    const steps = rescueTimeline(store(), id);
    expect(steps.map((s) => [s.status, s.state])).toEqual([
      ["listed", "done"],
      ["no_volunteer", "stopped"],
    ]);
  });

  it("collects both confirmations and the host check", () => {
    const id = list(sample("l-buns"), at("20:00"));
    store().tick(at("20:03"));
    const eta = rescue(id).pickupEta!;
    store().tick(eta);
    store().donorConfirmHandover(id, full, eta);
    store().tick(at("20:50"));
    store().hostConfirm(id, 20, at("20:55"));
    const record = assuranceRecord(store(), id)!;
    expect(record.donorHandover?.checklist).toEqual(full);
    expect(record.volunteerPickup?.by).toBe("volunteer");
    expect(record.hostCheck).toMatchObject({ kind: "host_confirm", servings: 20 });
    expect(donorAssuranceRecords(store()).map((r) => r.rescue.id)).toContain(id);
  });
});
