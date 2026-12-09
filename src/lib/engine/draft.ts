import type { DonorType } from "@/lib/data/types";
import { explain, type Explanation } from "./explain";

/**
 * Simulated "AI draft" for a quick listing. No model and no photo analysis:
 * fixed keyword and recipe rules, so the same input always gives the same
 * draft, and every guess comes with a plain reason. The donor must check it.
 */

export const FOOD_ITEM_KEYS = [
  "rice_curry",
  "buns",
  "kottu",
  "string_hoppers",
  "dhal",
  "bread",
  "short_eats",
  "cake",
  "fried_rice",
  "chicken_curry",
] as const;
export type FoodItemKey = (typeof FOOD_ITEM_KEYS)[number];

export const DIET_TAGS = ["vegetarian", "halal", "no_beef", "contains_egg"] as const;
export type DietTag = (typeof DIET_TAGS)[number];

export const ALLERGENS = ["gluten", "nuts", "dairy", "egg", "seafood"] as const;
export type Allergen = (typeof ALLERGENS)[number];

/** A food item: one the draft suggested (translated), or one the donor typed. */
export type FoodItem = { kind: "key"; key: FoodItemKey } | { kind: "text"; text: string };

interface Recipe {
  /** true = always vegetarian, false = usually has meat or fish, null = depends. */
  vegetarian: boolean | null;
  allergens: Allergen[];
}

/** What each item usually contains in a Sri Lankan kitchen. */
export const RECIPES: Record<FoodItemKey, Recipe> = {
  rice_curry: { vegetarian: null, allergens: [] },
  buns: { vegetarian: null, allergens: ["gluten", "egg"] },
  kottu: { vegetarian: false, allergens: ["gluten", "egg"] },
  string_hoppers: { vegetarian: true, allergens: [] },
  dhal: { vegetarian: true, allergens: [] },
  bread: { vegetarian: true, allergens: ["gluten"] },
  short_eats: { vegetarian: false, allergens: ["gluten", "egg", "seafood"] },
  cake: { vegetarian: true, allergens: ["gluten", "egg", "dairy"] },
  fried_rice: { vegetarian: false, allergens: ["egg"] },
  chicken_curry: { vegetarian: false, allergens: [] },
};

/** Words (English and common romanised Sinhala/Tamil) that name each item. */
const ITEM_WORDS: Record<FoodItemKey, RegExp> = {
  rice_curry: /\b(rice\s*(and|&)?\s*curry|rice packets?|bath( packets?)?|lunch packets?)\b/i,
  buns: /\b(buns?|kimbula|seeni sambol buns?)\b/i,
  kottu: /\bkottu\b/i,
  string_hoppers: /\b(string\s*hoppers?|idiyappam|indiappa)\b/i,
  dhal: /\b(dh?al|parippu|paruppu)\b/i,
  bread: /\b(bread|paan|roti)\b/i,
  short_eats: /\b(short\s*eats?|patt(y|ies)|rolls?|cutlets?|vadai?)\b/i,
  cake: /\b(cakes?|muffins?)\b/i,
  fried_rice: /\bfried\s*rice\b/i,
  chicken_curry: /\bchicken\b/i,
};

const ALLERGEN_WORDS: Record<Allergen, RegExp> = {
  gluten: /\b(wheat|flour|gluten)\b/i,
  nuts: /\b(nuts?|cashews?|peanuts?)\b/i,
  dairy: /\b(milk|cheese|butter|dairy|curd)\b/i,
  egg: /\beggs?\b/i,
  seafood: /\b(fish|prawns?|shrimp|seafood|cuttlefish)\b/i,
};

/** Usual surplus for each kind of donor, used when there's no description. */
export const TYPICAL_ITEMS: Record<DonorType, FoodItemKey[]> = {
  bakery: ["rice_curry", "buns"],
  restaurant: ["rice_curry"],
  hotel: ["fried_rice", "chicken_curry"],
  caterer: ["string_hoppers", "dhal"],
  canteen: ["rice_curry", "dhal"],
};

export const DEFAULT_DRAFT_PORTIONS = 10;
export const MAX_PORTIONS = 200;

export interface DraftInput {
  hasPhoto: boolean;
  hasVoice: boolean;
  description: string;
  donorType: DonorType;
  /** Tonight's expected surplus from forecastSurplus (0 if unknown). */
  forecastPortions: number;
}

export interface ListingDraft {
  items: FoodItemKey[];
  portions: number;
  diet: DietTag[];
  allergens: Allergen[];
  reasons: Explanation[];
}

const unique = <T,>(list: T[]) => [...new Set(list)];

export function draftListing(input: DraftInput): ListingDraft {
  const text = input.description.trim();
  const reasons: Explanation[] = [];

  // Items: named in the description, otherwise the donor's usual surplus.
  let items = FOOD_ITEM_KEYS.filter((key) => ITEM_WORDS[key].test(text));
  if (items.length > 0) {
    reasons.push(explain("engine.draft.reason.itemsFromText", { count: items.length }));
  } else {
    items = TYPICAL_ITEMS[input.donorType];
    const source = input.hasVoice ? "Voice" : input.hasPhoto ? "Photo" : "Text";
    reasons.push(explain(`engine.draft.reason.typicalItems${source}`));
  }

  // Portions: a number in the description, otherwise tonight's forecast.
  const number = text.match(/\b(\d{1,3})\b/);
  let portions: number;
  if (number && Number(number[1]) >= 1 && Number(number[1]) <= MAX_PORTIONS) {
    portions = Number(number[1]);
    reasons.push(explain("engine.draft.reason.portionsFromText", { portions }));
  } else if (input.forecastPortions > 0) {
    portions = Math.min(MAX_PORTIONS, input.forecastPortions);
    reasons.push(explain("engine.draft.reason.portionsFromForecast", { portions }));
  } else {
    portions = DEFAULT_DRAFT_PORTIONS;
    reasons.push(explain("engine.draft.reason.portionsDefault", { portions }));
  }

  // Allergens: typical recipes plus any named in the description.
  const allergens = unique([
    ...items.flatMap((key) => RECIPES[key].allergens),
    ...(Object.keys(ALLERGEN_WORDS) as Allergen[]).filter((a) => ALLERGEN_WORDS[a].test(text)),
  ]).sort((a, b) => ALLERGENS.indexOf(a) - ALLERGENS.indexOf(b));
  reasons.push(explain("engine.draft.reason.allergens"));

  // Diet: vegetarian only if every item always is; never guesses halal.
  const diet: DietTag[] = [];
  const vegetarian = items.every((key) => RECIPES[key].vegetarian === true) || /\bveg(etarian|an)?\b/i.test(text);
  if (vegetarian && !allergens.includes("seafood")) {
    diet.push("vegetarian");
    reasons.push(explain("engine.draft.reason.vegetarian"));
  }
  if (/\bhalal\b/i.test(text)) diet.push("halal");
  if (!/\bbeef\b/i.test(text)) {
    diet.push("no_beef");
    reasons.push(explain("engine.draft.reason.noBeef"));
  }
  if (allergens.includes("egg")) diet.push("contains_egg");
  if (!diet.includes("halal")) reasons.push(explain("engine.draft.reason.halal"));

  return {
    items,
    portions,
    diet: DIET_TAGS.filter((tag) => diet.includes(tag)),
    allergens,
    reasons,
  };
}
