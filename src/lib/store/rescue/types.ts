import type { ThanksNote } from "@/lib/engine/impact";
import type { Area, ClockTime, Listing, Vehicle, Weekday } from "@/lib/data/types";
import type { Allergen, DietTag, FoodItem } from "@/lib/engine/draft";
import type { Explanation } from "@/lib/engine/explain";
import type { MatchFactor } from "@/lib/engine/matching";
import type { ScreeningLevel } from "@/lib/engine/screening";
import type { TranslateVars } from "@/lib/i18n/translate";
import type { Locale, TranslationKey } from "@/lib/i18n/types";
import type { Role } from "@/lib/navigation";

/** Every state a rescue can be in. See machine.ts for the allowed moves. */
export type RescueStatus =
  | "draft"
  | "listed"
  | "flagged"
  | "matched"
  | "picked_up"
  | "delivered"
  | "confirmed"
  | "no_volunteer"
  | "escalated"
  | "expired"
  | "rejected_at_hub"
  | "cancelled";

/** A listing as stored: the engine's Listing plus an optional typed dish name. */
export interface StoredListing extends Listing {
  /** Dish name typed by the donor (user content, not translated). */
  name?: string;
  /** Quick-list form: checked food items, diet tags, possible allergens. */
  items?: FoodItem[];
  dietTags?: DietTag[];
  allergens?: Allergen[];
  /** Pickup notes for the volunteer. */
  notes?: string;
  /** How the donor captured it (the photo itself never leaves the device). */
  capture?: { photo: boolean; voice: boolean; description: string };
  createdAt: string;
}

/** "Hold a volunteer for tonight": a standing request made before closing. */
export interface StandingHold {
  id: string;
  donorId: string;
  /** Sri Lanka date it is for. */
  date: string;
  /** Expected portions (tonight's forecast) when it was made. */
  expectedPortions: number;
  /** Around when the food will be ready ("HH:mm"). */
  readyAround: string;
  createdAt: string;
}

/** A pending offer to one volunteer (before they accept). */
export interface RescueOffer {
  volunteerId: string;
  pointId: string;
  score: number;
  offeredAt: string;
  /** When they'd reach the donor if they accept now. */
  pickupEta: string;
  /** When they'd reach the Point. */
  arrivesAt: string;
  reasons: Explanation[];
  factors?: MatchFactor[];
  /** Extra minutes off the volunteer's usual route. */
  detourMinutes?: number;
}

export interface Rescue {
  id: string;
  listingId: string;
  donorId: string;
  status: RescueStatus;
  createdAt: string;
  updatedAt: string;
  /** cookedAt + storage window. Fixed when the listing is created or fixed. */
  safeUntil: string;
  screening?: { level: ScreeningLevel; reasons: Explanation[] };
  offer: RescueOffer | null;
  /** Volunteers who said no to this rescue (not offered it again). */
  declinedBy: string[];
  /** Volunteers who accepted, then said "Can't make it" (never offered it again, even escalated). */
  withdrawnBy?: string[];
  volunteerId?: string;
  pointId?: string;
  pickupEta?: string;
  arrivesAt?: string;
  matchScore?: number;
  matchReasons?: Explanation[];
  /** Weighted factors behind matchScore (engine.rankMatches), for "Why this match?". */
  matchFactors?: MatchFactor[];
  detourMinutes?: number;
  /** Taken by a volunteer from the open list rather than by offer. */
  adopted?: boolean;
  matchedAt?: string;
  pickedUpAt?: string;
  deliveredAt?: string;
  confirmedAt?: string;
  rejectedAt?: string;
  expiredAt?: string;
  escalatedAt?: string;
  /** Meals served at the Point (host count; never who ate them). */
  servings?: number;
  rejectReason?: RejectReason;
  /** Rejected at the hub: the team reviews what happened (no blame, no points). */
  needsReview?: boolean;
  /** The host's preset, anonymous thank-you line (set on confirm). */
  thanks?: ThanksNote;
  /** When it last went live (draft → listed, or listed again after a fix). */
  listedAt?: string;
  /** Volunteers whose offer lapsed unanswered (not asked again until it escalates). */
  timedOutBy?: string[];
  /** Escalation: offered to several volunteers at once; the first yes wins. */
  groupOffers?: RescueOffer[];
  /** Escalation: the nearest Dansal Point is asked "Can you collect?". */
  hostAsk?: { pointId: string; at: string; declined?: boolean };
  /** "host": the Point's own team is collecting it (no volunteer). */
  collector?: "host";
  /** Items the donor confirmed on a "check" listing: the host checks them on arrival. */
  checkOnArrival?: Explanation[];
}

/** "time" = expired (past the Safety Clock). */
export type RejectReason = "temperature" | "packaging" | "time" | "not_as_listed" | "other";

/** Points are only ever written here by hostConfirm. */
export interface LedgerEntry {
  id: string;
  rescueId: string;
  role: "donor" | "volunteer";
  personId: string;
  points: number;
  capped: boolean;
  reasons: Explanation[];
  at: string;
}

export type NotificationKind =
  | "offer"
  | "noVolunteer"
  | "escalated"
  | "matched"
  | "incoming"
  | "checkedIn"
  | "pickedUp"
  | "delivered"
  | "confirmed"
  | "pointsEarned"
  | "rejected"
  | "expired"
  | "flagged"
  | "collectRequest";

export interface DemoNotification {
  id: string;
  role: Role;
  recipientId: string;
  kind: NotificationKind;
  title: TranslationKey;
  body: TranslationKey;
  /** The UI adds {dish} from the listing, in the reader's language. */
  vars: TranslateVars;
  rescueId?: string;
  listingId?: string;
  createdAt: string;
  read: boolean;
}

/** The donor's handover checklist. Photo at pickup is optional. */
export interface HandoverChecklist {
  sealed: boolean;
  withinSafeTime: boolean;
  allergenLabel: boolean;
  photo: boolean;
}

/**
 * Handover trail (the Assurance Record):
 * - checkin: the volunteer arrived at the donor;
 * - donor_handover: the donor confirmed the checklist and handed over;
 * - pickup: the volunteer confirmed (scanned the donor's QR);
 * - delivery, host_confirm, host_reject: at the Point.
 */
export type HandoverKind =
  | "checkin"
  | "donor_handover"
  | "pickup"
  | "point_checkin"
  | "delivery"
  | "host_confirm"
  | "host_reject";

export interface HandoverLog {
  id: string;
  rescueId: string;
  kind: HandoverKind;
  at: string;
  by: Role;
  personId: string;
  servings?: number;
  reason?: RejectReason;
  checklist?: HandoverChecklist;
  /** The host's arrival check at the Point. */
  hostChecks?: HostChecks;
}

export interface HostChecks {
  withinSafeTime: boolean;
  packagingIntact: boolean;
  looksNormal: boolean;
  matchesListing: boolean;
}

export type SmsTemplate = "mealsReady" | "openTonight" | "broadcast";

/** What the shared basic phone receives. No names, no numbers of recipients. */
export interface SmsMessage {
  id: string;
  pointId: string;
  template: SmsTemplate;
  body: TranslationKey;
  vars: TranslateVars;
  sentAt: string;
  /** How many subscribed phones it went to (a count only). */
  sentTo?: number;
}

/** A reply typed on the shared basic phone, or Daily Dansal's automatic answer. */
export interface PhoneEntry {
  id: string;
  at: string;
  /** "sent" = typed on the phone; "received" = automatic answer. */
  direction: "sent" | "received";
  /** What was typed (sent only). */
  text?: string;
  body?: TranslationKey;
  vars?: TranslateVars;
  /** The phone's language when this was written. */
  locale: Locale;
}

/** A language or subscription change, so each SMS shows as it arrived. */
export interface PhoneChange {
  at: string;
  locale?: Locale;
  subscribed?: boolean;
}

/**
 * The shared basic phone shown at /sms (Kamala's). Never a name or a number:
 * only its language, whether it is subscribed and the plates asked for tonight.
 */
export interface SmsPhone {
  pointId: string;
  locale: Locale;
  subscribed: boolean;
  /** Plates asked for tonight with BATH <n> (the latest reply counts, once). */
  plates: number;
  changes: PhoneChange[];
  entries: PhoneEntry[];
}

export interface EventLogEntry {
  id: string;
  at: string;
  action: string;
  rescueId?: string;
  from?: RescueStatus;
  to?: RescueStatus;
  /** False when the move was refused (invalid transition or bad input). */
  ok: boolean;
  note?: string;
}

/** Per-volunteer counters that change during the evening (fairness, caps). */
export interface VolunteerActivity {
  offersToday: number;
  notificationsThisWeek: number;
}

/**
 * "tonight" is the default seeded evening. The five usability-test scenarios
 * start from it (except where noted) and add one exception path each.
 */
export type ScenarioName =
  | "tonight"
  | "empty"
  | "happy_path"
  | "unsafe_listing"
  | "no_volunteer"
  | "offline_volunteer"
  | "rejected_at_hub";

/**
 * Hashini's own setup (/volunteer/setup). When saved it replaces her seed
 * profile in matching: vehicle, capacity, route, free times, weekly cap and
 * quiet hours (no offers while quiet).
 */
export interface VolunteerProfile {
  vehicle: Vehicle;
  capacity: number;
  routeStart: Area;
  routeEnd: Area;
  days: Weekday[];
  start: ClockTime;
  end: ClockTime;
  weeklyCap: number;
  quietStart: ClockTime;
  quietEnd: ClockTime;
  savedAt: string;
}

/** Where the volunteer is in an active mission (persisted, so a refresh returns to the same step). */
export interface MissionProgress {
  arrivedAtDonor?: string;
  arrivedAtPoint?: string;
}

/** Adopt-a-Rescue: a volunteer's standing weekly slot at one donor. */
export interface AdoptionSlot {
  id: string;
  volunteerId: string;
  donorId: string;
  weekday: Weekday;
  /** Pickup time ("HH:mm"). */
  time: ClockTime;
  createdAt: string;
}

/** Everything the rescue store persists. */
export interface RescueData {
  scenario: ScenarioName;
  /** Bumped on reset / loadScenario, so toasts aren't replayed. */
  generation: number;
  seq: number;
  listings: Record<string, StoredListing>;
  rescues: Record<string, Rescue>;
  pointsLedger: LedgerEntry[];
  notifications: DemoNotification[];
  handoverLogs: HandoverLog[];
  smsMessages: SmsMessage[];
  smsPhone: SmsPhone;
  /** Hashini's frozen weeks (Mondays, "YYYY-MM-DD"): exam or holiday weeks. */
  streakFreezes: string[];
  /** Show Hashini's streak on the team page (private by default). */
  streakPublic: boolean;
  /** Safe Starter quiz passed, by person id → when. */
  quizPassed: Record<string, string>;
  /** Badges a person has already been told about (for the unlock toast). */
  badgesSeen: Record<string, string[]>;
  /** Donors who chose to appear on the Zero-Waste Wall (off by default). */
  wallOptIn: Record<string, boolean>;
  eventLog: EventLogEntry[];
  volunteerActivity: Record<string, VolunteerActivity>;
  holds: StandingHold[];
  volunteerProfile: VolunteerProfile | null;
  /** Hashini chose "Skip for now" on the first-visit setup. */
  volunteerSetupSkipped: boolean;
  adoptions: AdoptionSlot[];
  missionProgress: Record<string, MissionProgress>;
}
