import { DEMO_PERSONAS } from "@/lib/data";
import { addMinutes, toDate } from "@/lib/engine/time";
import {
  acceptOffer,
  confirmDelivery,
  confirmPickup,
  donorConfirmHandover,
  expireOverdue,
  followUpSearches,
  handoverFor,
  hostConfirm,
  iso,
  volunteerCheckIn,
  type Now,
} from "./actions";
import type { RescueData } from "./types";

/**
 * The reviewer plays one person per role (DEMO_PERSONAS). Everyone else in
 * the corridor follows fixed timing rules, so a donation keeps moving even
 * when the engine picks another volunteer or Point:
 * - another volunteer accepts an offer 3 minutes after getting it, checks
 *   in at the donor at the pickup ETA, and arrives at the Point ETA;
 * - another donor confirms the handover as soon as the volunteer checks in;
 *   the reviewer's donor (Ruwan) confirms it in the handover panel, and the
 *   simulated volunteer scans the QR 1 minute later;
 * - another Point's host confirms 5 minutes after delivery, counting every
 *   portion as served.
 * A step only happens if its time is before the Safety Clock runs out.
 */
export const SIM_ACCEPT_MINUTES = 3;
export const SIM_HOST_CONFIRM_MINUTES = 5;
export const SIM_SCAN_MINUTES = 1;

/** Every box ticked: what a simulated donor confirms. */
export const FULL_CHECKLIST = { sealed: true, withinSafeTime: true, allergenLabel: true, photo: false };

const ms = (value: Now) => toDate(value).getTime();

export function simulateOthers(data: RescueData, now: Now): void {
  const nowMs = ms(now);
  const due = (at: Now, safeUntil?: string) =>
    ms(at) <= nowMs && (safeUntil === undefined || ms(at) < ms(safeUntil));

  for (const rescue of Object.values(data.rescues)) {
    // Simulated volunteers say yes 3 minutes after an offer (escalation group offers too; first yes wins).
    const offers = [rescue.offer, ...(rescue.groupOffers ?? [])]
      .filter((o) => o && o.volunteerId !== DEMO_PERSONAS.volunteer)
      .sort((a, b) => ms(a!.offeredAt) - ms(b!.offeredAt));
    for (const offer of offers) {
      const at = addMinutes(offer!.offeredAt, SIM_ACCEPT_MINUTES);
      if (due(at, rescue.safeUntil) && acceptOffer(data, rescue.id, offer!.volunteerId, at)) break;
    }
    const others = rescue.volunteerId && rescue.volunteerId !== DEMO_PERSONAS.volunteer;
    if (others && rescue.status === "matched" && rescue.pickupEta && due(rescue.pickupEta, rescue.safeUntil)) {
      const logs = handoverFor(data, rescue.id);
      if (!logs.some((h) => h.kind === "checkin")) volunteerCheckIn(data, rescue.id, rescue.pickupEta);
      const personaDonor = rescue.donorId === DEMO_PERSONAS.donor;
      if (!personaDonor && !logs.some((h) => h.kind === "donor_handover")) {
        donorConfirmHandover(data, rescue.id, FULL_CHECKLIST, rescue.pickupEta);
      }
      const handover = handoverFor(data, rescue.id).find((h) => h.kind === "donor_handover");
      if (handover) {
        const scanAt = personaDonor ? addMinutes(handover.at, SIM_SCAN_MINUTES) : toDate(handover.at);
        if (due(scanAt, rescue.safeUntil)) confirmPickup(data, rescue.id, scanAt);
      }
    }
    if (others && rescue.status === "picked_up" && rescue.arrivesAt && due(rescue.arrivesAt, rescue.safeUntil)) {
      confirmDelivery(data, rescue.id, rescue.arrivesAt);
    }
    if (rescue.status === "delivered" && rescue.pointId !== DEMO_PERSONAS.host && rescue.deliveredAt) {
      const at = addMinutes(rescue.deliveredAt, SIM_HOST_CONFIRM_MINUTES);
      if (due(at)) hostConfirm(data, rescue.id, data.listings[rescue.listingId].portions, at);
    }
  }
}

/**
 * What the app runs on every demo-clock change: simulated people act first
 * (their steps are in the past), then unanswered offers lapse and short
 * clocks escalate, then overdue rescues expire.
 */
export function tick(data: RescueData, now: Now): number {
  simulateOthers(data, now);
  followUpSearches(data, now);
  // Escalation may have asked simulated volunteers who already had time to answer.
  simulateOthers(data, now);
  return expireOverdue(data, iso(now));
}
