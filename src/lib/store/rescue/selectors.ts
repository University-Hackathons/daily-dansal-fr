import { DEMO_PERSONAS } from "@/lib/data";
import type { Role } from "@/lib/navigation";
import { slClock } from "@/lib/engine/time";
import { effectiveVolunteers } from "./actions";
import { isFinal } from "./machine";
import type { DemoNotification, HandoverLog, Rescue, RescueData, RescueStatus, StoredListing } from "./types";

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
  rescues(data).filter((r) => r.offer?.volunteerId === volunteerId).sort(byNewest);

/** Matched or on the way with this volunteer. */
export const volunteerActive = (data: RescueData, volunteerId: string = DEMO_PERSONAS.volunteer) =>
  rescues(data)
    .filter((r) => r.volunteerId === volunteerId && (r.status === "matched" || r.status === "picked_up"))
    .sort(byNewest);

/** Escalated rescues anyone nearby can adopt. */
export const openForAdoption = (data: RescueData) =>
  rescues(data).filter((r) => r.status === "escalated" && !r.offer).sort(byNewest);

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
