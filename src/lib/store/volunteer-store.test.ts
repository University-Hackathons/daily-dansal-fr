import { beforeEach, describe, expect, it } from "vitest";
import { SAMPLE_LISTINGS } from "@/lib/data";
import { buildRoute } from "@/lib/engine/volunteer";
import { listingInput } from "./rescue/actions";
import {
  adoptionsFor,
  inQuietHours,
  needsVolunteerSetup,
  personaVolunteer,
  useRescueStore,
  volunteerOffers,
  weeklyOffers,
  type VolunteerProfile,
} from "./rescue-store";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const kottu = () =>
  listingInput(SAMPLE_LISTINGS.find((l) => l.id === "l-kottu")!);

const profile: Omit<VolunteerProfile, "savedAt"> = {
  vehicle: "bicycle",
  capacity: 12,
  routeStart: "Moratuwa",
  routeEnd: "Ratmalana",
  days: [5, 1, 3],
  start: "17:00",
  end: "22:00",
  weeklyCap: 4,
  quietStart: "23:00",
  quietEnd: "07:00",
};

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("empty");
});

describe("volunteer setup", () => {
  it("is needed on first visit until saved or skipped", () => {
    expect(needsVolunteerSetup(store())).toBe(true);
    store().skipVolunteerSetup(at("20:00"));
    expect(needsVolunteerSetup(store())).toBe(false);
  });

  it("replaces Hashini's seed profile in matching", () => {
    store().saveVolunteerProfile(profile, at("20:00"));
    const me = personaVolunteer(store());
    expect(me).toMatchObject({
      vehicle: "bicycle",
      capacity: 12,
      weeklyNotificationCap: 4,
    });
    expect(me.route).toEqual(buildRoute("Moratuwa", "Ratmalana"));
    expect(me.availability).toEqual([
      { days: [1, 3, 5], start: "17:00", end: "22:00" },
    ]);
    expect(needsVolunteerSetup(store())).toBe(false);
  });

  it("sends no offers to Hashini during her quiet hours", () => {
    const offered = list(at("19:58"));
    expect(store().rescues[offered].offer?.volunteerId).toBe("v-hashini");

    store().loadScenario("empty");
    store().saveVolunteerProfile(
      {
        ...profile,
        vehicle: "scooter",
        capacity: 30,
        routeStart: "Katubedda",
        routeEnd: "Dehiwala",
        quietStart: "19:00",
      },
      at("19:00"),
    );
    expect(inQuietHours(store(), at("19:58"))).toBe(true);
    const quiet = list(at("19:58"));
    expect(store().rescues[quiet].offer?.volunteerId).not.toBe("v-hashini");
  });

  it("uses 11 PM–7 AM quiet hours before setup", () => {
    expect(inQuietHours(store(), at("23:30"))).toBe(true);
    expect(inQuietHours(store(), at("20:00"))).toBe(false);
  });
});

function list(now: string) {
  const id = store().createListing(kottu(), now)!;
  store().confirmListing(id, now);
  return id;
}

describe("missions on your way", () => {
  it("tonight: one offer for Hashini, 2 of 3 weekly offers used", () => {
    store().loadScenario("tonight");
    expect(volunteerOffers(store())).toHaveLength(1);
    expect(weeklyOffers(store())).toEqual({ used: 2, cap: 3 });
  });

  it("declining never penalises: reliability, weekly count and points stay the same", () => {
    store().loadScenario("tonight");
    const [offer] = volunteerOffers(store());
    const before = personaVolunteer(store());
    const ledger = store().pointsLedger.length;

    expect(store().declineOffer(offer.id, "v-hashini", at("20:00"))).toBe(true);
    expect(volunteerOffers(store())).toHaveLength(0);
    expect(personaVolunteer(store()).reliability).toEqual(before.reliability);
    expect(weeklyOffers(store())).toEqual({ used: 2, cap: 3 });
    expect(store().pointsLedger).toHaveLength(ledger);
  });

  it("accepting matches the rescue to Hashini", () => {
    store().loadScenario("tonight");
    const [offer] = volunteerOffers(store());
    expect(store().acceptOffer(offer.id, "v-hashini", at("20:00"))).toBe(true);
    expect(store().rescues[offer.id]).toMatchObject({
      status: "matched",
      volunteerId: "v-hashini",
    });
    expect(store().rescues[offer.id].detourMinutes).toBeGreaterThanOrEqual(0);
  });
});

describe("Adopt-a-Rescue", () => {
  it("creates one weekly slot per donor and weekday, and can release it", () => {
    const id = store().adoptSlot(
      "v-hashini",
      "d-sunrise",
      5,
      "20:30",
      at("20:00"),
    )!;
    expect(adoptionsFor(store())).toEqual([
      expect.objectContaining({
        id,
        donorId: "d-sunrise",
        weekday: 5,
        time: "20:30",
      }),
    ]);
    expect(
      store().adoptSlot("v-hashini", "d-sunrise", 5, "20:30", at("20:01")),
    ).toBeNull();
    expect(
      store().adoptSlot("v-hashini", "d-nowhere", 5, "20:30", at("20:01")),
    ).toBeNull();

    expect(store().releaseSlot(id, at("20:02"))).toBe(true);
    expect(adoptionsFor(store())).toEqual([]);
    expect(store().releaseSlot(id, at("20:03"))).toBe(false);
  });
});
