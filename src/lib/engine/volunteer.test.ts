import { describe, expect, it } from "vitest";
import { DANSAL_POINTS, DONORS, VOLUNTEERS } from "@/lib/data";
import {
  AREA_LOCATIONS,
  DEFAULT_QUIET_HOURS,
  buildRoute,
  inDailyWindow,
  nearestPoint,
  routeLengthKm,
  suggestAdoption,
} from "./volunteer";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const hashini = VOLUNTEERS.find((v) => v.id === "v-hashini")!;

describe("buildRoute", () => {
  it("runs through every stop in between, in travel order", () => {
    expect(buildRoute("Katubedda", "Dehiwala")).toEqual([
      AREA_LOCATIONS.Katubedda,
      AREA_LOCATIONS.Ratmalana,
      AREA_LOCATIONS["Mount Lavinia"],
      AREA_LOCATIONS.Dehiwala,
    ]);
    expect(buildRoute("Dehiwala", "Katubedda")).toEqual(
      [...buildRoute("Katubedda", "Dehiwala")].reverse(),
    );
  });

  it("measures the route in km on the 0.3 km grid", () => {
    // (52,74) → (42,46): √(100+784) ≈ 29.73 units ≈ 8.9 km
    expect(routeLengthKm(buildRoute("Katubedda", "Ratmalana"))).toBe(8.9);
    expect(routeLengthKm([AREA_LOCATIONS.Moratuwa])).toBe(0);
  });
});

describe("inDailyWindow (quiet hours)", () => {
  it("wraps past midnight for 11 PM–7 AM", () => {
    const { start, end } = DEFAULT_QUIET_HOURS;
    expect(inDailyWindow(at("22:59"), start, end)).toBe(false);
    expect(inDailyWindow(at("23:00"), start, end)).toBe(true);
    expect(inDailyWindow("2026-12-12T06:59:00+05:30", start, end)).toBe(true);
    expect(inDailyWindow("2026-12-12T07:00:00+05:30", start, end)).toBe(false);
  });

  it("handles same-day windows and treats an empty window as never", () => {
    expect(inDailyWindow(at("13:00"), "12:00", "14:00")).toBe(true);
    expect(inDailyWindow(at("14:00"), "12:00", "14:00")).toBe(false);
    expect(inDailyWindow(at("13:00"), "13:00", "13:00")).toBe(false);
  });
});

describe("suggestAdoption", () => {
  it("prefers today's weekday at a donor near the route, at its closing time", () => {
    const fromMoratuwa = {
      ...hashini,
      route: buildRoute("Moratuwa", "Dehiwala"),
    };
    const s = suggestAdoption(fromMoratuwa, DONORS, { preferWeekday: 5 })!;
    expect(s).toMatchObject({
      donorId: "d-sunrise",
      weekday: 5,
      time: "20:30",
      averagePortions: 27,
    });
    expect(s.reasons.map((r) => r.key)).toEqual([
      "engine.adopt.reason.surplus",
      "engine.adopt.reason.onRoute",
      "engine.adopt.reason.history",
    ]);
  });

  it("follows the route: from Katubedda, Sunrise is too far and the campus canteen is on the way", () => {
    const s = suggestAdoption(hashini, DONORS, { preferWeekday: 5 })!;
    expect(s.donorId).toBe("d-campus");
    expect(s.time).toBe("19:00");
  });

  it("never suggests a donor with fewer than 3 handovers, a slot outside free time, or one already taken", () => {
    const route = buildRoute("Moratuwa", "Dehiwala");
    const all = DONORS.map((d) =>
      suggestAdoption({ route, availability: hashini.availability }, [d]),
    );
    expect(all.some((s) => s?.donorId === "d-dehiwala-catering")).toBe(false);
    // Seabreeze closes at 23:00, after Hashini's 22:00.
    expect(all.some((s) => s?.donorId === "d-seabreeze")).toBe(false);

    const taken = suggestAdoption({ ...hashini, route }, DONORS, {
      preferWeekday: 5,
      taken: [{ donorId: "d-sunrise", weekday: 5 }],
    });
    expect(taken && taken.donorId === "d-sunrise" && taken.weekday === 5).toBe(
      false,
    );
  });

  it("returns null when the volunteer has no free time", () => {
    expect(
      suggestAdoption({ ...hashini, availability: [] }, DONORS),
    ).toBeNull();
  });
});

it("nearestPoint picks the closest Dansal Point", () => {
  const sunrise = DONORS.find((d) => d.id === "d-sunrise")!;
  expect(nearestPoint(sunrise, DANSAL_POINTS)?.id).toBe("p-st-annes");
});
