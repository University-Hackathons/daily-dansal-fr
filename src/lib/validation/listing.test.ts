import { describe, expect, it } from "vitest";
import { captureSchema, draftSchema, safetySchema, cookedAtFor } from "./listing";

const NOW = new Date("2026-12-11T20:00:00+05:30");
const firstMessage = (result: { success: boolean; error?: { issues: { message: string }[] } }) =>
  result.success ? undefined : result.error?.issues[0]?.message;

describe("quick-list step 1: capture", () => {
  it("needs a photo, a voice note or a description", () => {
    const empty = captureSchema.safeParse({ hasPhoto: false, hasVoice: false, description: "  " });
    expect(firstMessage(empty)).toBe("donor.new.errors.capture");
    expect(captureSchema.safeParse({ hasPhoto: true, hasVoice: false, description: "" }).success).toBe(true);
    expect(captureSchema.safeParse({ hasPhoto: false, hasVoice: true, description: "" }).success).toBe(true);
    expect(captureSchema.safeParse({ hasPhoto: false, hasVoice: false, description: "18 buns" }).success).toBe(true);
  });
});

describe("quick-list step 2: draft", () => {
  const valid = {
    items: [{ kind: "key", key: "buns" }],
    portions: 18,
    diet: ["no_beef"],
    allergens: ["gluten", "egg"],
    allergensConfirmed: true,
  };

  it("accepts a checked draft", () => {
    expect(draftSchema.safeParse(valid).success).toBe(true);
  });

  it.each([0, 201, 2.5, ""])("rejects %s portions", (portions) => {
    expect(firstMessage(draftSchema.safeParse({ ...valid, portions }))).toBe("donor.new.errors.portions");
  });

  it("needs at least one food item", () => {
    expect(firstMessage(draftSchema.safeParse({ ...valid, items: [] }))).toBe("donor.new.errors.items");
  });

  it("needs the allergens confirmed", () => {
    expect(firstMessage(draftSchema.safeParse({ ...valid, allergensConfirmed: false }))).toBe(
      "donor.new.errors.allergensConfirm",
    );
  });
});

describe("quick-list step 3: safety", () => {
  const schema = safetySchema(NOW);
  const parse = (cookedTime: string, storage = "room_temp") =>
    schema.safeParse({ cookedTime, storage, notes: "" });

  it("accepts food cooked 10 minutes ago", () => {
    expect(parse("19:50").success).toBe(true);
  });

  it("rejects a time in the future", () => {
    expect(firstMessage(parse("20:05"))).toBe("donor.new.errors.cookedFuture");
  });

  it("rejects food already past its safe time, by storage", () => {
    expect(firstMessage(parse("18:00"))).toBe("donor.new.errors.cookedExpired");
    expect(parse("18:00", "hot_held").success).toBe(true);
  });

  it("puts the time on the demo date in Sri Lanka time", () => {
    expect(cookedAtFor("19:50", NOW).toISOString()).toBe("2026-12-11T14:20:00.000Z");
  });
});
