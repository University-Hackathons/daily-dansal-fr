// Synthetic data for prototype — not real people
import { DONORS } from "./donors";
import type { GridPoint, Listing } from "./types";

function pickup(donorId: string): GridPoint {
  const donor = DONORS.find((d) => d.id === donorId);
  if (!donor) throw new Error(`Unknown donor: ${donorId}`);
  return donor.location;
}

/**
 * Sample listings for the demo evening (Fri 11 Dec 2026, 20:00). Each shows
 * a different rule: buns (room temp, short clock), rice (hot-held, many
 * matches), kottu (detour trade-offs), biryani (too big for any vehicle,
 * allergens unconfirmed), raw fish (blocked), string hoppers (new donor).
 * Used by /lab and tests.
 */
export const SAMPLE_LISTINGS: Listing[] = [
  {
    id: "l-buns",
    donorId: "d-sunrise",
    title: "data.listings.buns",
    portions: 20,
    storage: "room_temp",
    cookedAt: "2026-12-11T19:15:00+05:30",
    pickup: pickup("d-sunrise"),
    dietary: ["no_beef", "no_pork"],
    containsRawMeatOrFish: false,
    containsDairyOrEgg: true,
    allergensConfirmed: true,
  },
  {
    id: "l-rice",
    donorId: "d-lagoon",
    title: "data.listings.rice",
    portions: 30,
    storage: "hot_held",
    cookedAt: "2026-12-11T19:00:00+05:30",
    pickup: pickup("d-lagoon"),
    dietary: ["vegetarian", "halal", "no_beef", "no_pork"],
    containsRawMeatOrFish: false,
    containsDairyOrEgg: false,
    allergensConfirmed: true,
  },
  {
    id: "l-kottu",
    donorId: "d-galle-road",
    title: "data.listings.kottu",
    portions: 15,
    storage: "room_temp",
    cookedAt: "2026-12-11T19:15:00+05:30",
    pickup: pickup("d-galle-road"),
    dietary: ["halal", "no_beef", "no_pork"],
    containsRawMeatOrFish: false,
    containsDairyOrEgg: true,
    allergensConfirmed: true,
  },
  {
    id: "l-biryani",
    donorId: "d-seabreeze",
    title: "data.listings.biryani",
    portions: 120,
    storage: "hot_held",
    cookedAt: "2026-12-11T19:30:00+05:30",
    pickup: pickup("d-seabreeze"),
    dietary: ["halal", "no_beef", "no_pork"],
    containsRawMeatOrFish: false,
    containsDairyOrEgg: true,
    allergensConfirmed: false,
  },
  {
    id: "l-raw-fish",
    donorId: "d-seabreeze",
    title: "data.listings.rawFish",
    portions: 10,
    storage: "room_temp",
    cookedAt: "2026-12-11T19:40:00+05:30",
    pickup: pickup("d-seabreeze"),
    dietary: ["no_beef", "no_pork"],
    containsRawMeatOrFish: true,
    containsDairyOrEgg: false,
    allergensConfirmed: true,
  },
  {
    id: "l-string-hoppers",
    donorId: "d-dehiwala-catering",
    title: "data.listings.stringHoppers",
    portions: 40,
    storage: "room_temp",
    cookedAt: "2026-12-11T18:50:00+05:30",
    pickup: pickup("d-dehiwala-catering"),
    dietary: ["vegetarian", "halal", "no_beef", "no_pork"],
    containsRawMeatOrFish: false,
    containsDairyOrEgg: false,
    allergensConfirmed: true,
  },
];
