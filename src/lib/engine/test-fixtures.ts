import type { DansalPoint, Listing, Volunteer } from "@/lib/data/types";

/** Small, hand-checkable fixtures for engine tests (Friday 11 Dec 2026, Sri Lanka time). */
export const FRIDAY_8PM = "2026-12-11T20:00:00+05:30";

export function makeListing(overrides: Partial<Listing> = {}): Listing {
  return {
    id: "l-test",
    donorId: "d-test",
    title: "data.listings.rice",
    portions: 10,
    storage: "room_temp",
    cookedAt: "2026-12-11T19:30:00+05:30",
    pickup: { x: 10, y: 10 },
    dietary: ["vegetarian"],
    containsRawMeatOrFish: false,
    containsDairyOrEgg: false,
    allergensConfirmed: true,
    ...overrides,
  };
}

export function makeVolunteer(overrides: Partial<Volunteer> = {}): Volunteer {
  return {
    id: "v-test",
    name: "Test Volunteer",
    area: "Moratuwa",
    vehicle: "scooter",
    capacity: 20,
    // Straight route that passes through the pickup (10,10) and the Point (10,40).
    route: [
      { x: 10, y: 0 },
      { x: 10, y: 50 },
    ],
    availability: [{ days: [5], start: "17:00", end: "23:00" }],
    weeklyNotificationCap: 5,
    notificationsThisWeek: 0,
    offersToday: 0,
    reliability: { completed: 10, cancelled: 0, onTimeRate: 1 },
    teamId: "t-test",
    ...overrides,
  };
}

export function makePoint(overrides: Partial<DansalPoint> = {}): DansalPoint {
  return {
    id: "p-test",
    name: "Test Hall",
    address: "1 Test Street, Moratuwa",
    phone: "070 000 0000",
    kind: "church",
    area: "Moratuwa",
    location: { x: 10, y: 40 },
    hours: { days: [0, 1, 2, 3, 4, 5, 6], start: "17:00", end: "23:00" },
    capacity: 100,
    pledgedTonight: 0,
    dietaryNeeds: [],
    smsDemandTonight: 50,
    smsSubscribers: 50,
    ...overrides,
  };
}
