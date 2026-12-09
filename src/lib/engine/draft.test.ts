import { describe, expect, it } from "vitest";
import { draftListing, type DraftInput } from "./draft";

const base: DraftInput = {
  hasPhoto: false,
  hasVoice: false,
  description: "",
  donorType: "bakery",
  forecastPortions: 18,
};

const keys = (draft: ReturnType<typeof draftListing>) => draft.reasons.map((r) => r.key);

describe("draftListing (simulated AI draft)", () => {
  it("uses a bakery's usual items and tonight's forecast for a voice note", () => {
    const draft = draftListing({ ...base, hasVoice: true });
    expect(draft.items).toEqual(["rice_curry", "buns"]);
    expect(draft.portions).toBe(18);
    expect(draft.allergens).toEqual(["gluten", "egg"]);
    expect(draft.diet).toEqual(["no_beef", "contains_egg"]);
    expect(keys(draft)).toContain("engine.draft.reason.typicalItemsVoice");
    expect(keys(draft)).toContain("engine.draft.reason.portionsFromForecast");
  });

  it("reads items, a portion count and allergens from the description", () => {
    const draft = draftListing({ ...base, description: "12 string hoppers and dhal, some with cashew sambol" });
    expect(draft.items).toEqual(["string_hoppers", "dhal"]);
    expect(draft.portions).toBe(12);
    expect(draft.allergens).toEqual(["nuts"]);
    expect(draft.diet).toContain("vegetarian");
    expect(keys(draft)).toContain("engine.draft.reason.itemsFromText");
    expect(keys(draft)).toContain("engine.draft.reason.portionsFromText");
  });

  it("is deterministic", () => {
    const input = { ...base, hasPhoto: true, description: "fish buns" };
    expect(draftListing(input)).toEqual(draftListing(input));
  });

  it("never marks seafood as vegetarian and never guesses halal", () => {
    const draft = draftListing({ ...base, description: "veg rolls and fish cutlets" });
    expect(draft.allergens).toContain("seafood");
    expect(draft.diet).not.toContain("vegetarian");
    expect(draft.diet).not.toContain("halal");
    expect(keys(draft)).toContain("engine.draft.reason.halal");
  });

  it("only ticks halal when the donor says so", () => {
    expect(draftListing({ ...base, description: "halal chicken kottu" }).diet).toContain("halal");
  });

  it("ignores numbers outside 1–200 and falls back to a default without a forecast", () => {
    const draft = draftListing({ ...base, description: "500 buns", forecastPortions: 0 });
    expect(draft.portions).toBe(10);
    expect(keys(draft)).toContain("engine.draft.reason.portionsDefault");
  });

  it("drops no-beef when beef is mentioned", () => {
    expect(draftListing({ ...base, description: "beef curry and rice packets" }).diet).not.toContain("no_beef");
  });
});
