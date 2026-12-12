import {
  BADGES,
  BADGE_SEED,
  COMMUNITY_MONTH_SEED,
  DONOR_PAST_RESCUES,
  ZERO_WASTE_WALL_SEED,
  DANSAL_POINTS,
  DEMO_PERSONAS,
  NEIGHBOURHOOD_GOALS,
  SEASON,
  SEASON_RECORDS,
  TEAMS,
  VOLUNTEERS,
  getDonor,
  servingsHistory,
  type ServingsNight,
} from "@/lib/data";
import {
  FREEZES_PER_MONTH,
  badgeProgress,
  computeStreak,
  deliveredEarly,
  freezesInMonth,
  teamLeague,
  weekStart,
  type BadgeProgress,
  type StreakEvent,
} from "@/lib/engine/gamification";
import { searchStage, type SearchStage } from "@/lib/engine/escalation";
import { DEFAULT_THANKS, estimateImpact, mealsPerWeek, monthOf, totalImpact, type DatedMeals } from "@/lib/engine/impact";
import { POINTS_RULES, pointsFor } from "@/lib/engine/points";
import type { Role } from "@/lib/navigation";
import { smsSegments, smsText, type SmsSegments } from "@/lib/engine/sms";
import { slClock } from "@/lib/engine/time";
import type { Locale } from "@/lib/i18n/types";
import { REQUIRED_CHECKLIST, effectiveVolunteers, phoneStateAt, pointsEarnedOnDay, withinGrace } from "./actions";
import { isFinal } from "./machine";
import type { DemoNotification, HandoverLog, Rescue, RescueData, RescueStatus, StoredListing } from "./types";
import { FOOD_ITEM_KEYS, type FoodItemKey } from "@/lib/engine/draft";
import { FOODS_SEPARATOR } from "@/lib/engine/sms";

/** Newest first. */
const byNewest = (a: Rescue, b: Rescue) => b.updatedAt.localeCompare(a.updatedAt) || b.id.localeCompare(a.id);
const rescues = (data: RescueData) => Object.values(data.rescues);

/* Donor */

/** Not finished yet (draft through delivered). */
export const donorActiveRescues = (data: RescueData, donorId: string = DEMO_PERSONAS.donor) =>
  rescues(data).filter((r) => r.donorId === donorId && !isFinal(r.status)).sort(byNewest);

export const donorRecords = (data: RescueData, donorId: string = DEMO_PERSONAS.donor) =>
  rescues(data).filter((r) => r.donorId === donorId).sort(byNewest);

/** Tonight's standing hold for this donor, if any. */
export const tonightHold = (data: RescueData, now: Date | string, donorId: string = DEMO_PERSONAS.donor) =>
  data.holds.find((h) => h.donorId === donorId && h.date === slClock(now).date);

/** Meals served from this donor's food (host counts, never who). */
export const donorMealsServed = (data: RescueData, donorId: string = DEMO_PERSONAS.donor) =>
  rescues(data)
    .filter((r) => r.donorId === donorId && r.status === "confirmed")
    .reduce((sum, r) => sum + (r.servings ?? 0), 0);

/* Volunteer */

/** Offers waiting for this volunteer's answer. */
export const volunteerOffers = (data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  rescues(data)
    .filter((r) => r.offer?.volunteerId === volunteerId || r.groupOffers?.some((o) => o.volunteerId === volunteerId))
    .sort(byNewest);

/** Matched or on the way with this volunteer. */
export const volunteerActive = (data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  rescues(data)
    .filter((r) => r.volunteerId === volunteerId && (r.status === "matched" || r.status === "picked_up"))
    .sort(byNewest);

/** Escalated rescues anyone nearby can adopt. */
export const openForAdoption = (data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  rescues(data)
    .filter((r) => r.status === "escalated" && !r.offer && !r.groupOffers?.some((o) => o.volunteerId === volunteerId))
    .sort(byNewest);

export const volunteerAdopted = (data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  rescues(data).filter((r) => r.volunteerId === volunteerId && r.adopted).sort(byNewest);

/* Host */

/** Matched or picked up, heading to this Point. */
export const hostIncoming = (data: RescueData, pointId: string = DEMO_PERSONAS.host) =>
  rescues(data)
    .filter((r) => r.pointId === pointId && (r.status === "matched" || r.status === "picked_up"))
    .sort(byNewest);

/** Arrived and waiting for the host's safety check (shown in Tonight). */
export const hostAwaitingCheck = (data: RescueData, pointId: string = DEMO_PERSONAS.host) =>
  rescues(data).filter((r) => r.pointId === pointId && r.status === "delivered").sort(byNewest);

export const hostHistory = (data: RescueData, pointId: string = DEMO_PERSONAS.host) =>
  rescues(data)
    .filter((r) => r.pointId === pointId && (r.status === "confirmed" || r.status === "rejected_at_hub"))
    .sort(byNewest);

/** Meals served at the Point (counts only, never who). */
export const mealsServedAt = (data: RescueData, pointId: string = DEMO_PERSONAS.host) =>
  rescues(data)
    .filter((r) => r.pointId === pointId && r.status === "confirmed")
    .reduce((sum, r) => sum + (r.servings ?? 0), 0);

/* Points */

export const ledgerFor = (data: RescueData, personId: string) =>
  data.pointsLedger.filter((e) => e.personId === personId);

export const pointsBalance = (data: RescueData, personId: string) =>
  ledgerFor(data, personId).reduce((sum, e) => sum + e.points, 0);

/* Notifications */

export const notificationsFor = (data: RescueData, role: Role): DemoNotification[] =>
  data.notifications
    .filter((n) => n.role === role && n.recipientId === DEMO_PERSONAS[role])
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt) || b.id.localeCompare(a.id));

export const unreadCount = (data: RescueData, role: Role) =>
  notificationsFor(data, role).filter((n) => !n.read).length;

/* ───────────────────────── Rescue timeline ───────────────────────── */

/** The happy path every rescue follows. */
export const TIMELINE_STEPS = ["listed", "matched", "picked_up", "delivered", "confirmed"] as const;
export type TimelineStepStatus = (typeof TIMELINE_STEPS)[number];

/** Where the rescue ended instead of reaching "confirmed". */
const OFF_PATH: RescueStatus[] = ["flagged", "no_volunteer", "escalated", "expired", "rejected_at_hub", "cancelled"];

export interface TimelineStep {
  status: RescueStatus;
  /** When it got there, from the event log (refused moves are ignored). */
  at?: string;
  state: "done" | "current" | "upcoming" | "stopped";
}

/**
 * listed → matched → picked up → delivered → confirmed, with timestamps from
 * eventLog. If the rescue left the path (expired, rejected, …) that state is
 * added after the last step it reached, marked "stopped".
 */
export function rescueTimeline(data: Pick<RescueData, "rescues" | "eventLog">, rescueId: string): TimelineStep[] {
  const rescue = data.rescues[rescueId];
  if (!rescue) return [];
  const reachedAt = new Map<RescueStatus, string>();
  for (const e of data.eventLog) {
    if (e.rescueId === rescueId && e.ok && e.to) reachedAt.set(e.to, e.at);
  }
  if (!reachedAt.has("listed") && rescue.status !== "draft") reachedAt.set("listed", rescue.createdAt);

  const current = TIMELINE_STEPS.indexOf(rescue.status as TimelineStepStatus);
  const lastReached = TIMELINE_STEPS.reduce((last, s, i) => (reachedAt.has(s) ? i : last), -1);
  const reached = current >= 0 ? current : lastReached;
  const offPath = OFF_PATH.includes(rescue.status);

  const steps: TimelineStep[] = TIMELINE_STEPS.map((status, i) => ({
    status,
    at: i <= reached ? reachedAt.get(status) : undefined,
    state: i < reached || (i === reached && (status === "confirmed" || offPath)) ? "done" : i === reached ? "current" : "upcoming",
  }));
  if (offPath) {
    // Escalated is still on its way (another try at matching), not stopped.
    const state = rescue.status === "escalated" ? "current" : "stopped";
    steps.splice(reached + 1, 0, { status: rescue.status, at: reachedAt.get(rescue.status), state });
    if (state === "stopped") return steps.slice(0, reached + 2);
  }
  return steps;
}

/* ───────────────────────── Assurance Record ───────────────────────── */

export interface AssuranceRecord {
  rescue: Rescue;
  listing: StoredListing;
  /** Volunteer arrived at the donor. */
  checkin?: HandoverLog;
  /** Donor's confirmation, with the checklist. */
  donorHandover?: HandoverLog;
  /** Volunteer's confirmation (scanned the QR). */
  volunteerPickup?: HandoverLog;
  delivery?: HandoverLog;
  /** Host's check at the Point: confirmed safe, or rejected with a reason. */
  hostCheck?: HandoverLog;
}

/** Everything the Assurance Record shows for one rescue. */
export function assuranceRecord(
  data: Pick<RescueData, "rescues" | "listings" | "handoverLogs">,
  rescueId: string,
): AssuranceRecord | undefined {
  const rescue = data.rescues[rescueId];
  const listing = rescue && data.listings[rescue.listingId];
  if (!rescue || !listing) return undefined;
  const logs = data.handoverLogs.filter((h) => h.rescueId === rescueId);
  const find = (kind: HandoverLog["kind"]) => logs.find((h) => h.kind === kind);
  return {
    rescue,
    listing,
    checkin: find("checkin"),
    donorHandover: find("donor_handover"),
    volunteerPickup: find("pickup"),
    delivery: find("delivery"),
    hostCheck: find("host_confirm") ?? find("host_reject"),
  };
}

/** The donor's Assurance Records, newest first (drafts are left out). */
export const donorAssuranceRecords = (data: RescueData, donorId: string = DEMO_PERSONAS.donor) =>
  donorRecords(data, donorId)
    .filter((r) => r.status !== "draft")
    .map((r) => assuranceRecord(data, r.id))
    .filter((r): r is AssuranceRecord => r !== undefined);

/* ───────────────────────── Volunteer: setup, weekly cap, adoptions ───────────────────────── */

/** Hashini as matching sees her now (seed data + saved setup + this week's offers). */
export function personaVolunteer(data: RescueData) {
  return effectiveVolunteers(data).find((v) => v.id === DEMO_PERSONAS.volunteer)!;
}

/** "2 of 3 weekly offers used". */
export function weeklyOffers(data: RescueData) {
  const v = personaVolunteer(data);
  return { used: Math.min(v.notificationsThisWeek, v.weeklyNotificationCap), cap: v.weeklyNotificationCap };
}

export const adoptionsFor = (data: Pick<RescueData, "adoptions">, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  data.adoptions
    .filter((a) => a.volunteerId === volunteerId)
    .sort((a, b) => a.weekday - b.weekday || a.time.localeCompare(b.time));

/** First visit: no saved setup and not skipped. */
export const needsVolunteerSetup = (data: Pick<RescueData, "volunteerProfile" | "volunteerSetupSkipped">) =>
  data.volunteerProfile === null && !data.volunteerSetupSkipped;

/* ───────────────────────── Volunteer: active mission ───────────────────────── */

/** The four steps of an active mission. */
export const MISSION_STEPS = ["toDonor", "handover", "toPoint", "done"] as const;
export type MissionStepId = (typeof MISSION_STEPS)[number];
/** Inside "toPoint": travelling, checking in at the Point, handing over. */
export type PointPhase = "travel" | "checkin" | "handover";

export interface MissionState {
  step: MissionStepId;
  index: number;
  pointPhase: PointPhase;
  checkedIn: boolean;
  donorConfirmed: boolean;
}

/**
 * Where the volunteer is in a mission, derived from the persisted store
 * (status, handover logs, arrivals), so a refresh lands on the same step.
 * Null when the rescue isn't an active or finished mission of this volunteer.
 */
export function missionState(
  data: Pick<RescueData, "rescues" | "handoverLogs" | "missionProgress">,
  rescueId: string,
  volunteerId: string = DEMO_PERSONAS.volunteer,
): MissionState | null {
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.volunteerId !== volunteerId) return null;
  const logs = data.handoverLogs.filter((h) => h.rescueId === rescueId);
  const progress = data.missionProgress[rescueId] ?? {};
  const checkedIn = logs.some((h) => h.kind === "checkin");
  const donorConfirmed = logs.some((h) => h.kind === "donor_handover");
  const pointCheckedIn = logs.some((h) => h.kind === "point_checkin");
  const pointPhase: PointPhase = pointCheckedIn ? "handover" : progress.arrivedAtPoint ? "checkin" : "travel";
  const at = (step: MissionStepId): MissionState => ({
    step,
    index: MISSION_STEPS.indexOf(step),
    pointPhase,
    checkedIn,
    donorConfirmed,
  });
  switch (rescue.status) {
    case "matched":
      return at(progress.arrivedAtDonor || checkedIn ? "handover" : "toDonor");
    case "picked_up":
      return at("toPoint");
    case "delivered":
    case "confirmed":
    case "rejected_at_hub":
      return at("done");
    default:
      return null;
  }
}

/** Points the volunteer will get when the host confirms (shown as pending; 0 until then). */
export function pendingVolunteerPoints(data: RescueData, rescueId: string): number {
  const rescue = data.rescues[rescueId];
  if (!rescue?.volunteerId || rescue.status !== "delivered") return 0;
  return pointsFor({
    role: "volunteer",
    outcome: "confirmed_safe",
    onTime: withinGrace(rescue.deliveredAt, rescue.arrivesAt),
    earnedToday: pointsEarnedOnDay(data, rescue.volunteerId, rescue.deliveredAt ?? rescue.updatedAt),
  }).points;
}

/**
 * What happened to each mission this volunteer accepted, for the streak:
 * confirmed on time / late, rejected at the Point, or a no-show (accepted,
 * never withdrew, and the food expired). Declines never appear here.
 */
export function streakEvents(data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer): StreakEvent[] {
  const out: StreakEvent[] = [];
  for (const r of rescues(data)) {
    if (r.volunteerId !== volunteerId) continue;
    if (r.status === "confirmed")
      out.push({ at: r.confirmedAt ?? r.updatedAt, kind: withinGrace(r.deliveredAt, r.arrivesAt) ? "on_time" : "late" });
    else if (r.status === "rejected_at_hub") out.push({ at: r.updatedAt, kind: "rejected" });
    else if (r.status === "expired") out.push({ at: r.updatedAt, kind: "no_show" });
  }
  return out;
}

/** Kept-promise streak (seed + this session), with frozen weeks applied. */
export function volunteerStreakInfo(data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) {
  const seed = VOLUNTEERS.find((v) => v.id === volunteerId)?.onTimeStreak ?? 0;
  const freezes = volunteerId === DEMO_PERSONAS.volunteer ? (data.streakFreezes ?? []) : [];
  return computeStreak(seed, streakEvents(data, volunteerId), freezes);
}

/**
 * Kept-promise streak: +1 per on-time mission the host confirmed. A no-show
 * breaks it (unless the week was frozen); declining or withdrawing before
 * the deadline ("Can't make it") never does.
 */
export const volunteerStreak = (data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  volunteerStreakInfo(data, volunteerId).streak;

/** Freezes left in the month of `now` (2 per month). */
export const freezesLeft = (data: Pick<RescueData, "streakFreezes">, now: Date | string) =>
  Math.max(0, FREEZES_PER_MONTH - freezesInMonth(data.streakFreezes ?? [], weekStart(now)));

/** Delivered by this volunteer, waiting for the host to check. */
export const volunteerAwaitingHost = (data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  rescues(data)
    .filter((r) => r.volunteerId === volunteerId && r.status === "delivered")
    .sort(byNewest);

/* ───────────────────────── Host: tonight, broadcasts, history ───────────────────────── */

/**
 * Everything coming to the Point tonight: arrived and waiting for the check
 * first, then on the way by expected arrival.
 */
export function hostTonight(data: RescueData, pointId: string = DEMO_PERSONAS.host): Rescue[] {
  const arrived = hostAwaitingCheck(data, pointId);
  const coming = hostIncoming(data, pointId).sort((a, b) =>
    (a.arrivesAt ?? a.updatedAt).localeCompare(b.arrivesAt ?? b.updatedAt),
  );
  return [...arrived, ...coming];
}

/** Summary tiles: counts only. People expected = anonymous SMS replies, never who. */
export function hostStats(data: RescueData, pointId: string = DEMO_PERSONAS.host) {
  const tonight = hostTonight(data, pointId);
  const point = DANSAL_POINTS.find((p) => p.id === pointId);
  return {
    arrivals: tonight.length,
    portions: tonight.reduce((sum, r) => sum + (data.listings[r.listingId]?.portions ?? 0), 0),
    peopleExpected: (point?.smsDemandTonight ?? 0) + (data.smsPhone?.pointId === pointId ? data.smsPhone.plates : 0),
    servedTonight: mealsServedAt(data, pointId),
  };
}

export const hostBroadcasts = (data: Pick<RescueData, "smsMessages">, pointId: string = DEMO_PERSONAS.host) =>
  data.smsMessages
    .filter((m) => m.pointId === pointId && m.template === "broadcast")
    .sort((a, b) => b.sentAt.localeCompare(a.sentAt));

/**
 * Servings per night at the Point: 14 seeded nights plus tonight from the
 * store. Counts only, no recipient data of any kind.
 */
export function servingsByNight(
  data: Pick<RescueData, "rescues">,
  pointId: string = DEMO_PERSONAS.host,
): ServingsNight[] {
  const nights = new Map(servingsHistory(pointId).map((n) => [n.date, n.servings]));
  for (const r of Object.values(data.rescues)) {
    if (r.pointId !== pointId || r.status !== "confirmed" || !r.confirmedAt) continue;
    const date = slClock(r.confirmedAt).date;
    nights.set(date, (nights.get(date) ?? 0) + (r.servings ?? 0));
  }
  return [...nights].map(([date, servings]) => ({ date, servings })).sort((a, b) => a.date.localeCompare(b.date));
}

/* Recipient (the shared basic phone) */

export interface PhoneThreadItem {
  id: string;
  at: string;
  direction: "sent" | "received";
  /** Exactly what the phone shows. */
  text: string;
  locale: Locale;
  segments: SmsSegments;
}

/**
 * The phone's thread, oldest first: the Point's SMS it was subscribed for
 * (each in the language the phone had then), its replies and the automatic
 * answers. No names or numbers anywhere.
 */
export function phoneThread(data: Pick<RescueData, "smsMessages" | "smsPhone">): PhoneThreadItem[] {
  const phone = data.smsPhone;
  const items: PhoneThreadItem[] = [];
  for (const m of data.smsMessages) {
    if (m.pointId !== phone.pointId) continue;
    const state = phoneStateAt(phone, m.sentAt);
    if (!state?.subscribed) continue;
    const text = smsText(m, state.locale);
    items.push({ id: m.id, at: m.sentAt, direction: "received", text, locale: state.locale, segments: smsSegments(text) });
  }
  for (const e of phone.entries) {
    const text = e.direction === "sent" ? (e.text ?? "") : e.body ? smsText({ body: e.body, vars: e.vars ?? {} }, e.locale) : "";
    items.push({ id: e.id, at: e.at, direction: e.direction, text, locale: e.locale, segments: smsSegments(text) });
  }
  // Same minute: keep the order things happened (a reply before its answer).
  const order = new Map(items.map((item, i) => [item.id, i]));
  return items.sort((a, b) => a.at.localeCompare(b.at) || seqOf(a.id) - seqOf(b.id) || order.get(a.id)! - order.get(b.id)!);
}

const seqOf = (id: string) => Number(id.split("-").at(-1)) || 0;

/* Public Points page */

/** Rescues that will (or did) feed people tonight. */
const FEEDING: RescueStatus[] = ["matched", "picked_up", "delivered", "confirmed"];

/**
 * Food types per Point for tonight's public list: dishes on their way or
 * served, plus food types the host broadcast by SMS. No people, only food.
 */
export function pointFoodTonight(
  data: Pick<RescueData, "rescues" | "listings" | "smsMessages">,
  now: Date | string,
): Record<string, { listings: StoredListing[]; keys: FoodItemKey[] }> {
  const today = slClock(now).date;
  const out: Record<string, { listings: StoredListing[]; keys: FoodItemKey[] }> = {};
  const entry = (pointId: string) => (out[pointId] ??= { listings: [], keys: [] });
  for (const r of Object.values(data.rescues)) {
    if (!r.pointId || !FEEDING.includes(r.status) || slClock(r.updatedAt).date !== today) continue;
    const listing = data.listings[r.listingId];
    if (listing) entry(r.pointId).listings.push(listing);
  }
  for (const m of data.smsMessages) {
    if (m.template !== "broadcast" || slClock(m.sentAt).date !== today || typeof m.vars.foods !== "string") continue;
    for (const k of m.vars.foods.split(FOODS_SEPARATOR)) {
      const key = k as FoodItemKey;
      if (FOOD_ITEM_KEYS.includes(key) && !entry(m.pointId).keys.includes(key)) entry(m.pointId).keys.push(key);
    }
  }
  return out;
}

/* ───────────────────────── Gamification ───────────────────────── */

/** Badge progress for a person: seed history plus this session, never kg. */
export function badgesFor(
  data: RescueData,
  personId: string,
  role: "donor" | "volunteer",
  now: Date | string,
): BadgeProgress[] {
  const seed = BADGE_SEED[personId] ?? { fullChecklistHandovers: 0, earlyDeliveries: 0, rescueDates: [] };
  const handoverKind = role === "volunteer" ? "pickup" : "donor_handover";
  const fullChecklist = data.handoverLogs.filter(
    (h) => h.kind === handoverKind && h.personId === personId && !!h.checklist && REQUIRED_CHECKLIST.every((k) => h.checklist![k]),
  ).length;
  const mine = rescues(data).filter((r) => (role === "volunteer" ? r.volunteerId : r.donorId) === personId);
  const confirmed = mine.filter((r) => r.status === "confirmed");
  const early = confirmed.filter((r) => r.deliveredAt && deliveredEarly(r.deliveredAt, r.safeUntil, 30)).length;
  const week = weekStart(now);
  const days = new Set(
    [...seed.rescueDates, ...confirmed.map((r) => slClock(r.confirmedAt ?? r.updatedAt).date)].filter(
      (d) => weekStart(`${d}T12:00:00+05:30`) === week,
    ),
  );
  const stats = {
    quizPassed: !!data.quizPassed?.[personId],
    fullChecklistHandovers: seed.fullChecklistHandovers + fullChecklist,
    earlyDeliveries: seed.earlyDeliveries + early,
    rescueDaysThisWeek: days.size,
  };
  return BADGES.filter((b) => b.roles.includes(role)).map((b) => badgeProgress(b, stats));
}

/** Rescues whose points are still waiting for the host's confirmation. */
export function pendingPointsFor(data: RescueData, personId: string, role: "donor" | "volunteer") {
  const waiting: RescueStatus[] = ["matched", "picked_up", "delivered"];
  return rescues(data)
    .filter((r) => (role === "volunteer" ? r.volunteerId : r.donorId) === personId && waiting.includes(r.status))
    .sort(byNewest)
    .map((r) => ({
      rescue: r,
      /** Most this rescue can earn once the host confirms (on time, before the cap). */
      upTo: pointsFor({ role, outcome: "confirmed_safe", onTime: true, earnedToday: 0 }).points,
    }));
}

/** Points summary for a profile: total, today against the cap, ledger newest first. */
export function pointsSummary(data: RescueData, personId: string, now: Date | string) {
  const entries = ledgerFor(data, personId).sort((a, b) => b.at.localeCompare(a.at) || b.id.localeCompare(a.id));
  const today = pointsEarnedOnDay(data, personId, now);
  const day = slClock(now).date;
  return {
    total: entries.reduce((s, e) => s + e.points, 0),
    today,
    /** Today's cap is reached (or an award today was cut by it). */
    capReached: today >= POINTS_RULES.dailyCap || entries.some((e) => e.capped && slClock(e.at).date === day),
    entries,
  };
}

/** Neighbourhood goals: seed + tonight's host-confirmed meals by the donor's area. */
export function neighbourhoodProgress(data: RescueData) {
  return NEIGHBOURHOOD_GOALS.map((goal) => {
    const tonight = rescues(data)
      .filter((r) => r.status === "confirmed" && getDonor(r.donorId)?.area === goal.area && (r.confirmedAt ?? "").startsWith(SEASON.starts.slice(0, 7)))
      .reduce((s, r) => s + (r.servings ?? 0), 0);
    return { ...goal, meals: goal.mealsBefore + tonight };
  });
}

/** Team league: season records plus this session's host-confirmed missions. */
export function leagueTable(data: RescueData) {
  const records = Object.fromEntries(Object.entries(SEASON_RECORDS).map(([id, r]) => [id, { ...r }]));
  for (const r of rescues(data)) {
    if (r.status !== "confirmed" || !r.volunteerId) continue;
    const rec = (records[r.volunteerId] ??= { missions: 0, onTime: 0 });
    rec.missions += 1;
    if (withinGrace(r.deliveredAt, r.arrivesAt)) rec.onTime += 1;
  }
  return teamLeague(TEAMS, records);
}

/* ───────────────────────── Impact feedback ───────────────────────── */

/** Sri Lanka date a rescue was host-confirmed. */
const confirmedDate = (r: Rescue) => slClock(r.confirmedAt ?? r.updatedAt).date;

/** The donor's Impact card for one rescue: only once the host has confirmed it. */
export function rescueImpact(data: Pick<RescueData, "rescues" | "listings">, rescueId: string) {
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.status !== "confirmed") return null;
  return {
    rescue,
    listing: data.listings[rescue.listingId],
    point: DANSAL_POINTS.find((p) => p.id === rescue.pointId),
    thanks: rescue.thanks ?? DEFAULT_THANKS,
    ...estimateImpact(rescue.servings ?? 0),
  };
}

/** Host-confirmed rescues of one donor: seed history plus this session. */
function donorRescueMeals(data: RescueData, donorId: string): (DatedMeals & { rescueId?: string })[] {
  const past = (DONOR_PAST_RESCUES[donorId] ?? []).map((p) => ({ date: p.date, meals: p.meals }));
  const session = rescues(data)
    .filter((r) => r.donorId === donorId && r.status === "confirmed")
    .map((r) => ({ date: confirmedDate(r), meals: r.servings ?? 0, rescueId: r.id }));
  return [...past, ...session];
}

/** WEEKS shown in the donor's "meals per week" chart. */
export const IMPACT_CHART_WEEKS = 6;

/** /donor/impact: this month's totals, meals per week and recent Impact cards. */
export function donorMonthImpact(data: RescueData, donorId: string, now: Date | string) {
  const month = monthOf(slClock(now).date);
  const all = donorRescueMeals(data, donorId);
  const thisMonth = all.filter((e) => monthOf(e.date) === month);
  return {
    month,
    rescues: thisMonth.length,
    ...totalImpact(thisMonth.map((e) => e.meals)),
    weeks: mealsPerWeek(all, now, IMPACT_CHART_WEEKS),
    cards: rescues(data)
      .filter((r) => r.donorId === donorId && r.status === "confirmed")
      .sort((a, b) => (b.confirmedAt ?? "").localeCompare(a.confirmedAt ?? "")),
    onWall: data.wallOptIn[donorId] === true,
  };
}

/** The Zero-Waste Wall: only donors who opted in, with meals this month. */
export function zeroWasteWall(data: RescueData, now: Date | string) {
  const month = monthOf(slClock(now).date);
  const sessionMeals = (donorId: string) =>
    rescues(data)
      .filter((r) => r.donorId === donorId && r.status === "confirmed" && monthOf(confirmedDate(r)) === month)
      .reduce((s, r) => s + (r.servings ?? 0), 0);
  const seeded = ZERO_WASTE_WALL_SEED.map((w) => ({ donorId: w.donorId, meals: w.mealsThisMonth + sessionMeals(w.donorId) }));
  const optedIn = Object.entries(data.wallOptIn)
    .filter(([id, on]) => on && !seeded.some((s) => s.donorId === id))
    .map(([id]) => ({
      donorId: id,
      meals: donorRescueMeals(data, id).filter((e) => monthOf(e.date) === month).reduce((s, e) => s + e.meals, 0),
    }));
  return [...seeded.filter((s) => data.wallOptIn[s.donorId] !== false), ...optedIn]
    .map((w) => ({ ...w, donor: getDonor(w.donorId) }))
    .filter((w) => w.donor)
    .sort((a, b) => a.donor!.name.localeCompare(b.donor!.name));
}

/** /community "This month here": the whole corridor, seed plus this session. */
export function communityMonth(data: RescueData, now: Date | string) {
  const month = monthOf(slClock(now).date);
  const session = rescues(data).filter((r) => r.status === "confirmed" && monthOf(confirmedDate(r)) === month);
  const points = new Set<string>(COMMUNITY_MONTH_SEED.activePointIds);
  for (const r of session) if (r.pointId) points.add(r.pointId);
  return {
    month,
    pointsActive: points.size,
    rescues: COMMUNITY_MONTH_SEED.rescues + session.length,
    ...totalImpact([COMMUNITY_MONTH_SEED.meals, ...session.map((r) => r.servings ?? 0)]),
  };
}

/* ───────────────────────── Exception paths ───────────────────────── */

/**
 * Where a donor's rescue stands while nobody has taken it yet
 * (engine.searchStage), or null once it is matched, final or flagged.
 */
export function donorSearchStage(rescue: Rescue, now: Date | string): SearchStage | "escalated" | null {
  if (rescue.status === "escalated") return "escalated";
  if (rescue.status !== "listed" && rescue.status !== "no_volunteer") return null;
  return searchStage({
    listedAt: rescue.listedAt ?? rescue.createdAt,
    safeUntil: rescue.safeUntil,
    noneEligible: rescue.status === "no_volunteer",
    now,
  });
}

/** "Can you collect?" requests waiting for this Point's answer. */
export const hostCollectRequests = (data: RescueData, pointId: string = DEMO_PERSONAS.host) =>
  rescues(data)
    .filter((r) => r.status === "escalated" && r.hostAsk?.pointId === pointId && !r.hostAsk.declined)
    .sort(byNewest);

/** Rescues this Point's own team said it will collect, not back yet. */
export const hostCollecting = (data: RescueData, pointId: string = DEMO_PERSONAS.host) =>
  rescues(data)
    .filter((r) => r.collector === "host" && r.pointId === pointId && r.status === "matched")
    .sort(byNewest);
