// Synthetic data for prototype — not real people
import type { DansalPoint } from "./types";

/** Open-to-all community hubs. Demand is anonymous SMS counts, never names. */
export const DANSAL_POINTS: DansalPoint[] = [
  {
    id: "p-st-annes",
    name: "St. Anne's Hall",
    address: "5 Church Street, Moratuwa",
    phone: "070 000 0101",
    kind: "church",
    area: "Moratuwa",
    location: { x: 26, y: 78 },
    hours: { days: [0, 1, 2, 3, 4, 5, 6], start: "18:00", end: "22:30" },
    capacity: 80,
    pledgedTonight: 20,
    dietaryNeeds: [],
    smsDemandTonight: 45,
  },
  {
    id: "p-sri-bodhi",
    name: "Sri Bodhi Vihara",
    address: "19 Vihara Mawatha, Ratmalana",
    phone: "070 000 0102",
    kind: "temple",
    area: "Ratmalana",
    location: { x: 40, y: 48 },
    hours: { days: [0, 1, 2, 3, 4, 5, 6], start: "17:30", end: "21:30" },
    capacity: 60,
    pledgedTonight: 10,
    dietaryNeeds: ["vegetarian"],
    smsDemandTonight: 30,
  },
  {
    id: "p-masjid-kitchen",
    name: "Masjid Al-Noor Community Kitchen",
    address: "88 Mosque Lane, Dehiwala",
    phone: "070 000 0103",
    kind: "mosque",
    area: "Dehiwala",
    location: { x: 40, y: 18 },
    hours: { days: [0, 1, 2, 3, 4, 5, 6], start: "18:30", end: "23:00" },
    capacity: 70,
    pledgedTonight: 35,
    dietaryNeeds: ["halal"],
    smsDemandTonight: 50,
  },
];
