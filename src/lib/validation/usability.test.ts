import { describe, expect, it } from "vitest";
import { feedbackSchema, sessionSetupSchema } from "./usability";

const ok = { participant: "P01", role: "donor", device: "phone", exception: "no_volunteer", consent: true };

describe("usability test setup", () => {
  it("accepts a participant code, never a name", () => {
    expect(sessionSetupSchema.safeParse(ok).success).toBe(true);
    expect(sessionSetupSchema.safeParse({ ...ok, participant: " p7 " }).success).toBe(true);
    expect(sessionSetupSchema.safeParse({ ...ok, participant: "Kamala" }).success).toBe(false);
    expect(sessionSetupSchema.safeParse({ ...ok, participant: "P1234" }).success).toBe(false);
  });

  it("needs consent and a known scenario", () => {
    expect(sessionSetupSchema.safeParse({ ...ok, consent: false }).success).toBe(false);
    expect(sessionSetupSchema.safeParse({ ...ok, exception: "rejected_at_hub" }).success).toBe(false);
  });

  it("feedback needs an ease rating from 1 to 5", () => {
    expect(feedbackSchema.safeParse({ ease: 4, confusing: "", liked: "" }).success).toBe(true);
    expect(feedbackSchema.safeParse({ ease: 0, confusing: "", liked: "" }).success).toBe(false);
    expect(feedbackSchema.safeParse({ ease: 6, confusing: "", liked: "" }).success).toBe(false);
  });
});
