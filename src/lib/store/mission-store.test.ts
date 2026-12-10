import { beforeEach, describe, expect, it } from "vitest";
import { POINTS_RULES } from "@/lib/engine/points";
import {
  canTransition,
  handoverFor,
  handoverPin,
  missionState,
  pendingVolunteerPoints,
  useRescueStore,
  volunteerActive,
  volunteerOffers,
  volunteerStreak,
} from "./rescue-store";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const ME = "v-hashini";
const FULL = {
  sealed: true,
  withinSafeTime: true,
  allergenLabel: true,
  photo: false,
};
const step = (id: string) => missionState(store(), id, ME);
const kinds = (id: string) => handoverFor(store(), id).map((h) => h.kind);

/** Tonight's Galle Road kottu, accepted by Hashini at 20:00. Safe until 21:15. */
function accepted(): string {
  store().loadScenario("tonight");
  const [offer] = volunteerOffers(store());
  expect(store().acceptOffer(offer.id, ME, at("20:00"))).toBe(true);
  return offer.id;
}

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("empty");
});

describe("active mission: listing → match → collection → delivery", () => {
  it("walks the four steps, each derived from the persisted store", () => {
    const id = accepted();
    expect(step(id)).toMatchObject({ step: "toDonor", index: 0 });

    expect(store().volunteerArrive(id, ME, "donor", at("20:05"))).toBe(true);
    expect(step(id)).toMatchObject({ step: "handover", checkedIn: false });

    expect(store().volunteerScan(id, ME, "donor", "0000", at("20:06"))).toBe(
      false,
    );
    expect(
      store().volunteerScan(
        id,
        ME,
        "donor",
        handoverPin(id, "donor"),
        at("20:06"),
      ),
    ).toBe(true);
    // Galle Road is simulated: it confirms its side as soon as Hashini checks in.
    expect(step(id)).toMatchObject({
      step: "handover",
      checkedIn: true,
      donorConfirmed: true,
    });

    expect(
      store().volunteerConfirmPickup(
        id,
        ME,
        { ...FULL, allergenLabel: false },
        at("20:08"),
      ),
    ).toBe(false);
    expect(store().volunteerConfirmPickup(id, ME, FULL, at("20:08"))).toBe(
      true,
    );
    expect(store().rescues[id].status).toBe("picked_up");
    expect(
      handoverFor(store(), id).find((h) => h.kind === "pickup")?.checklist,
    ).toEqual(FULL);
    expect(step(id)).toMatchObject({ step: "toPoint", pointPhase: "travel" });

    expect(store().volunteerHandToHost(id, ME, at("20:20"))).toBe(false);
    expect(store().volunteerArrive(id, ME, "point", at("20:20"))).toBe(true);
    expect(step(id)?.pointPhase).toBe("checkin");
    expect(
      store().volunteerScan(
        id,
        ME,
        "point",
        handoverPin(id, "point"),
        at("20:21"),
      ),
    ).toBe(true);
    expect(step(id)?.pointPhase).toBe("handover");
    expect(store().volunteerHandToHost(id, ME, at("20:22"))).toBe(true);

    expect(store().rescues[id].status).toBe("delivered");
    expect(step(id)).toMatchObject({ step: "done", index: 3 });
    expect(kinds(id)).toEqual([
      "checkin",
      "donor_handover",
      "pickup",
      "point_checkin",
      "delivery",
    ]);
  });

  it("keeps the step across a reload (persisted in localStorage)", async () => {
    const id = accepted();
    store().volunteerArrive(id, ME, "donor", at("20:05"));
    await useRescueStore.persist.rehydrate();
    expect(step(id)?.step).toBe("handover");
  });

  it("shows points as pending until the host confirms, and only releases them then", () => {
    const id = accepted();
    store().volunteerArrive(id, ME, "donor", at("20:05"));
    store().volunteerScan(
      id,
      ME,
      "donor",
      handoverPin(id, "donor"),
      at("20:06"),
    );
    store().volunteerConfirmPickup(id, ME, FULL, at("20:08"));
    store().volunteerArrive(id, ME, "point", at("20:20"));
    store().volunteerScan(
      id,
      ME,
      "point",
      handoverPin(id, "point"),
      at("20:21"),
    );
    store().volunteerHandToHost(id, ME, at("20:22"));

    const pending = pendingVolunteerPoints(store(), id);
    expect(pending).toBe(
      POINTS_RULES.volunteerBase + POINTS_RULES.volunteerOnTimeBonus,
    );
    expect(store().pointsLedger.filter((e) => e.personId === ME)).toHaveLength(
      0,
    );
    expect(volunteerStreak(store())).toBe(4);
  });

  it("the safe-time item is decided by the Safety Clock, not by a tick", () => {
    const id = accepted();
    store().volunteerArrive(id, ME, "donor", at("20:05"));
    store().volunteerScan(
      id,
      ME,
      "donor",
      handoverPin(id, "donor"),
      at("20:06"),
    );
    // 21:15 is the end of the 2-hour window: pickup is refused even with every box ticked.
    expect(store().volunteerConfirmPickup(id, ME, FULL, at("21:15"))).toBe(
      false,
    );
  });
});

describe("Can't make it", () => {
  it("returns the rescue to escalation and never offers it to Hashini again", () => {
    const id = accepted();
    expect(canTransition("matched", "escalated")).toBe(true);
    expect(store().volunteerWithdraw(id, ME, at("20:35"))).toBe(true);
    const r = store().rescues[id];
    expect(r.withdrawnBy).toEqual([ME]);
    expect(r.volunteerId).not.toBe(ME);
    expect(r.offer?.volunteerId ?? r.volunteerId).not.toBe(ME);
    expect(volunteerActive(store())).toHaveLength(0);
    expect(missionState(store(), id, ME)).toBeNull();
    expect(volunteerStreak(store())).toBe(4);
  });

  it("is refused after the Safety Clock runs out", () => {
    const id = accepted();
    expect(store().volunteerWithdraw(id, ME, at("21:15"))).toBe(false);
  });
});

it("handoverPin is a stable 4-digit code, different for donor and Point", () => {
  expect(handoverPin("r-40", "donor")).toMatch(/^\d{4}$/);
  expect(handoverPin("r-40", "donor")).toBe(handoverPin("r-40", "donor"));
  expect(handoverPin("r-40", "donor")).not.toBe(handoverPin("r-40", "point"));
});
