// Synthetic data for prototype — not real people
import type { TranslationKey } from "@/lib/i18n/types";

/** A point on the 0–100 × 0–100 corridor grid. 1 grid unit = 0.3 km. */
export interface GridPoint {
  x: number;
  y: number;
}

export type Area = "Moratuwa" | "Katubedda" | "Dehiwala" | "Ratmalana" | "Mount Lavinia";

/** 0 = Sunday … 6 = Saturday (Sri Lanka time). */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** "HH:mm", 24-hour, Sri Lanka time. An end before the start wraps past midnight. */
export type ClockTime = `${number}:${number}`;

export interface TimeWindow {
  days: Weekday[];
  start: ClockTime;
  end: ClockTime;
}

/** How cooked food is kept until pickup. Decides the Safety Clock window. */
export type Storage = "room_temp" | "hot_held" | "refrigerated";

/** What a dish is (on listings) or what a Point needs (on Dansal Points). */
export type DietaryTag = "vegetarian" | "halal" | "no_beef" | "no_pork";

export interface SurplusDay {
  /** "YYYY-MM-DD" (Sri Lanka date). */
  date: string;
  weekday: Weekday;
  portions: number;
  isPoya: boolean;
  isRainy: boolean;
}

export type DonorType = "bakery" | "restaurant" | "hotel" | "caterer" | "canteen";

export interface Donor {
  id: string;
  name: string;
  /** Fictional street address. */
  address: string;
  owner: string;
  type: DonorType;
  area: Area;
  location: GridPoint;
  hours: TimeWindow;
  /** 8 weeks of end-of-day surplus, oldest first. */
  surplusHistory: SurplusDay[];
  /** Past rescues and handover behaviour, used by the difficulty predictor. */
  history: DonorHistory;
}

export interface DonorHistory {
  completedRescues: number;
  averagePortions: number;
  /** Average minutes a volunteer waits at handover. */
  averageHandoverMinutes: number;
}

export type Vehicle = "walk" | "bicycle" | "scooter" | "three_wheeler" | "car";

export interface Volunteer {
  id: string;
  name: string;
  area: Area;
  vehicle: Vehicle;
  /** Portions they can carry safely in one trip. */
  capacity: number;
  /** Saved commute as a polyline of grid points. */
  route: GridPoint[];
  availability: TimeWindow[];
  weeklyNotificationCap: number;
  notificationsThisWeek: number;
  /** Times this volunteer was offered a rescue today (fairness rule). */
  offersToday: number;
  reliability: {
    completed: number;
    cancelled: number;
    /** 0–1 share of pickups that were on time. */
    onTimeRate: number;
  };
  teamId: string;
  /** Rescues in a row delivered on time and confirmed safe (before this session). */
  onTimeStreak?: number;
}

export type PointKind = "church" | "temple" | "mosque";

export interface DansalPoint {
  id: string;
  name: string;
  /** Fictional street address. */
  address: string;
  /** Fictional number (calls are simulated in the prototype). */
  phone: string;
  kind: PointKind;
  area: Area;
  location: GridPoint;
  hours: TimeWindow;
  /** Portions it can store and serve in one evening. */
  capacity: number;
  /** Portions already promised for tonight. */
  pledgedTonight: number;
  dietaryNeeds: DietaryTag[];
  /** Anonymous SMS requests for tonight (counts only, never who sent them). */
  smsDemandTonight: number;
  /** Basic phones subscribed to this Point's SMS (a count only, no numbers kept here). */
  smsSubscribers: number;
}

export interface Team {
  id: string;
  name: string;
  memberIds: string[];
}

export interface Mission {
  id: string;
  title: TranslationKey;
  description: TranslationKey;
  area: Area;
  /** Safe, host-confirmed rescues needed (never kg). */
  targetRescues: number;
  completedRescues: number;
  teamIds: string[];
}

export type BadgeId = "safe-starter" | "cold-chain-keeper" | "clock-beater" | "zero-waste-week";

export interface BadgeDefinition {
  id: BadgeId;
  name: TranslationKey;
  description: TranslationKey;
  /** Who can earn it. Recipients never can. */
  roles: ("donor" | "volunteer")[];
  /** What earns it: reliability and safety only, never volume. */
  criterion:
    | { type: "quiz"; questions: number }
    | { type: "full_checklist_handovers"; count: number }
    | { type: "early_deliveries"; count: number; minutesLeft: number }
    | { type: "rescue_days_in_week"; days: number };
}

/** A surplus food listing as the engine sees it. */
export interface Listing {
  id: string;
  donorId: string;
  /** i18n key for the dish name (sample listings). */
  title: TranslationKey;
  portions: number;
  storage: Storage;
  /** When it was cooked or taken off heat (ISO with +05:30). */
  cookedAt: string;
  /** Pickup point (the donor's location). */
  pickup: GridPoint;
  dietary: DietaryTag[];
  containsRawMeatOrFish: boolean;
  containsDairyOrEgg: boolean;
  /** Donor confirmed the allergen list. */
  allergensConfirmed: boolean;
}
