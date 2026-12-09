import { DEMO_PERSONAS } from "@/lib/data";
import type { Role } from "@/lib/navigation";
import { slClock } from "@/lib/engine/time";
import { isFinal } from "./machine";
import type { DemoNotification, Rescue, RescueData } from "./types";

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
