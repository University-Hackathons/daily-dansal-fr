import { describe, expect, it } from "vitest";
import { volunteerSetupSchema, type VolunteerSetupValues } from "./volunteer";

const valid: VolunteerSetupValues = {
  vehicle: "scooter",
  capacity: 30,
  routeStart: "Katubedda",
  routeEnd: "Dehiwala",
  days: [1, 2, 3, 4, 5],
  start: "17:30",
  end: "22:00",
  weeklyCap: 3,
  quietStart: "23:00",
  quietEnd: "07:00",
};

const issues = (values: Partial<VolunteerSetupValues>) => {
  const result = volunteerSetupSchema.safeParse({ ...valid, ...values });
  return result.success
    ? {}
    : Object.fromEntries(
        result.error.issues.map((i) => [i.path.join("."), i.message]),
      );
};

describe("volunteerSetupSchema", () => {
  it("accepts Hashini's defaults", () => {
    expect(volunteerSetupSchema.safeParse(valid).success).toBe(true);
  });

  it("returns i18n keys for each rule", () => {
    expect(issues({ capacity: "" })).toEqual({
      capacity: "volunteer.setup.errors.capacity",
    });
    expect(issues({ capacity: 0 })).toEqual({
      capacity: "volunteer.setup.errors.capacity",
    });
    expect(issues({ routeEnd: "Katubedda" })).toEqual({
      routeEnd: "volunteer.setup.errors.sameArea",
    });
    expect(issues({ days: [] })).toEqual({
      days: "volunteer.setup.errors.days",
    });
    expect(issues({ start: "25:00" })).toEqual({
      start: "volunteer.setup.errors.time",
    });
    expect(issues({ quietEnd: "23:00" })).toEqual({
      quietEnd: "volunteer.setup.errors.sameTime",
    });
  });

  it("keeps the weekly cap between 1 and 10", () => {
    expect(issues({ weeklyCap: 0 })).toEqual({
      weeklyCap: "volunteer.setup.errors.cap",
    });
    expect(issues({ weeklyCap: 11 })).toEqual({
      weeklyCap: "volunteer.setup.errors.cap",
    });
    expect(issues({ weeklyCap: 10 })).toEqual({});
  });
});
