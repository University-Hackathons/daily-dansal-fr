// Synthetic data for prototype — not real businesses, numbers or addresses

/**
 * Where food that can't go to people can still go: suggested when a listing
 * is blocked, expires, or is rejected at a Point. Never people.
 */
export interface FoodPartner {
  id: string;
  name: string;
  kind: "compost" | "animalFeed";
  area: string;
  /** Fictional number in the reserved 0110 000 range. */
  phone: string;
  /** Collection hours, 24-hour clock. */
  hours: string;
}

export const FOOD_PARTNERS: FoodPartner[] = [
  {
    id: "fp-greenloop",
    name: "GreenLoop Compost Co-op",
    kind: "compost",
    area: "Moratuwa",
    phone: "011 000 0142",
    hours: "07:00–21:00",
  },
  {
    id: "fp-lakeside",
    name: "Lakeside Farm Animal Feed",
    kind: "animalFeed",
    area: "Piliyandala",
    phone: "011 000 0177",
    hours: "06:00–19:00",
  },
];
