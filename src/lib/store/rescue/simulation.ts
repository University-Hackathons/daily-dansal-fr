import { DEMO_PERSONAS } from "@/lib/data";
import { addMinutes, toDate } from "@/lib/engine/time";
import {
  acceptOffer,
  confirmDelivery,
  confirmPickup,
  expireOverdue,
  hostConfirm,
  iso,
  type Now,
} from "./actions";
import type { RescueData } from "./types";

/**
 * The reviewer plays one person per role (DEMO_PERSONAS). Everyone else in
 * the corridor follows fixed timing rules, so a donation keeps moving even
 * when the engine picks another volunteer or Point:
 * - another volunteer accepts an offer 3 minutes after getting it,
 *   collects at the pickup ETA and arrives at the Point ETA;
 * - another Point's host confirms 5 minutes after delivery, counting every
 *   portion as served.
 * A step only happens if its time is before the Safety Clock runs out.
 */
export const SIM_ACCEPT_MINUTES = 3;
export const SIM_HOST_CONFIRM_MINUTES = 5;

const ms = (value: Now) => toDate(value).getTime();

export function simulateOthers(data: RescueData, now: Now): void {
  const nowMs = ms(now);
  const due = (at: Now, safeUntil?: string) =>
    ms(at) <= nowMs && (safeUntil === undefined || ms(at) < ms(safeUntil));

  for (const rescue of Object.values(data.rescues)) {
    const offer = rescue.offer;
    if (offer && offer.volunteerId !== DEMO_PERSONAS.volunteer) {
      const at = addMinutes(offer.offeredAt, SIM_ACCEPT_MINUTES);
      if (due(at, rescue.safeUntil)) acceptOffer(data, rescue.id, offer.volunteerId, at);
    }
    const others = rescue.volunteerId && rescue.volunteerId !== DEMO_PERSONAS.volunteer;
    if (others && rescue.status === "matched" && rescue.pickupEta && due(rescue.pickupEta, rescue.safeUntil)) {
      confirmPickup(data, rescue.id, rescue.pickupEta);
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
 * (their steps are in the past), then overdue rescues expire.
 */
export function tick(data: RescueData, now: Now): number {
  simulateOthers(data, now);
  return expireOverdue(data, iso(now));
}
