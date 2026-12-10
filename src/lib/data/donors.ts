// Synthetic data for prototype — not real people
import { generateSurplusHistory } from "./surplus-history";
import type { Donor } from "./types";

export const DONORS: Donor[] = [
  {
    id: "d-sunrise",
    name: "Sunrise Bakery",
    address: "12 Station Lane, Moratuwa",
    owner: "Ruwan Fernando",
    type: "bakery",
    area: "Moratuwa",
    location: { x: 22, y: 84 },
    hours: { days: [1, 2, 3, 4, 5, 6], start: "06:30", end: "20:30" },
    surplusHistory: generateSurplusHistory([0, 18, 16, 17, 19, 26, 22], 11),
    history: { completedRescues: 24, averagePortions: 20, averageHandoverMinutes: 6 },
  },
  {
    id: "d-lagoon",
    name: "Lagoon View Rice & Curry",
    address: "48 Lagoon Road, Moratuwa",
    owner: "Nirmala Jayasuriya",
    type: "restaurant",
    area: "Katubedda",
    location: { x: 38, y: 70 },
    hours: { days: [0, 1, 2, 3, 4, 5, 6], start: "11:00", end: "22:00" },
    surplusHistory: generateSurplusHistory([34, 22, 20, 21, 24, 32, 38], 23),
    history: { completedRescues: 15, averagePortions: 28, averageHandoverMinutes: 9 },
  },
  {
    id: "d-galle-road",
    name: "Galle Road Kottu Corner",
    address: "301 Galle Road, Ratmalana",
    owner: "Mohamed Rizwan",
    type: "restaurant",
    area: "Ratmalana",
    location: { x: 46, y: 52 },
    hours: { days: [0, 1, 2, 3, 4, 5, 6], start: "16:00", end: "23:30" },
    surplusHistory: generateSurplusHistory([16, 10, 9, 10, 12, 18, 20], 37),
    history: { completedRescues: 9, averagePortions: 14, averageHandoverMinutes: 14 },
  },
  {
    id: "d-seabreeze",
    name: "Seabreeze Hotel Kitchen",
    address: "7 Beach Walk, Mount Lavinia",
    owner: "Dilani Wickramasinghe",
    type: "hotel",
    area: "Mount Lavinia",
    location: { x: 30, y: 30 },
    hours: { days: [0, 1, 2, 3, 4, 5, 6], start: "06:00", end: "23:00" },
    surplusHistory: generateSurplusHistory([70, 45, 42, 44, 48, 62, 75], 41),
    history: { completedRescues: 31, averagePortions: 55, averageHandoverMinutes: 18 },
  },
  {
    id: "d-campus",
    name: "Campus Canteen Katubedda",
    address: "Campus Road, Katubedda",
    owner: "Sunil Rathnayake",
    type: "canteen",
    area: "Katubedda",
    location: { x: 52, y: 74 },
    hours: { days: [1, 2, 3, 4, 5], start: "07:00", end: "19:00" },
    surplusHistory: generateSurplusHistory([0, 30, 28, 29, 31, 24, 0], 53),
    history: { completedRescues: 12, averagePortions: 25, averageHandoverMinutes: 8 },
  },
  {
    id: "d-dehiwala-catering",
    name: "Dehiwala Home Catering",
    address: "22 Temple Lane, Dehiwala",
    owner: "Fathima Nazeer",
    type: "caterer",
    area: "Dehiwala",
    location: { x: 44, y: 14 },
    hours: { days: [0, 2, 4, 5, 6], start: "09:00", end: "21:00" },
    surplusHistory: generateSurplusHistory([40, 0, 18, 0, 20, 35, 45], 67),
    history: { completedRescues: 1, averagePortions: 60, averageHandoverMinutes: 10 },
  },
];

export function getDonor(id: string): Donor | undefined {
  return DONORS.find((donor) => donor.id === id);
}
