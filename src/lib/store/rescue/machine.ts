import type { EventLogEntry, RescueData, RescueStatus } from "./types";

/**
 * The rescue state machine. Only these moves are allowed:
 *
 *   draft → listed → matched → picked_up → delivered → confirmed
 *   listed → flagged → listed (after the donor fixes or confirms it) | cancelled
 *   listed → no_volunteer → escalated → matched | expired
 *   listed → escalated (under 45 minutes on the Safety Clock with no taker)
 *   listed | no_volunteer | escalated → cancelled (the donor withdraws it)
 *   any pre-delivery state → expired (the Safety Clock ran out)
 *   delivered → rejected_at_hub
 *
 * confirmed, rejected_at_hub, expired and cancelled are final.
 */
export const ALLOWED_TRANSITIONS: Record<RescueStatus, readonly RescueStatus[]> = {
  draft: ["listed", "expired"],
  listed: ["matched", "flagged", "no_volunteer", "escalated", "cancelled", "expired"],
  flagged: ["listed", "cancelled", "expired"],
  no_volunteer: ["escalated", "cancelled", "expired"],
  escalated: ["matched", "cancelled", "expired"],
  // → escalated: the volunteer said "Can't make it" before the deadline.
  matched: ["picked_up", "escalated", "expired"],
  picked_up: ["delivered", "escalated", "expired"],
  delivered: ["confirmed", "rejected_at_hub"],
  confirmed: [],
  rejected_at_hub: [],
  expired: [],
  cancelled: [],
};

/** States before the food reaches the hub: the Safety Clock can expire them. */
export const PRE_DELIVERY_STATES: readonly RescueStatus[] = [
  "draft",
  "listed",
  "flagged",
  "no_volunteer",
  "escalated",
  "matched",
  "picked_up",
];

export const FINAL_STATES: readonly RescueStatus[] = ["confirmed", "rejected_at_hub", "expired", "cancelled"];

export function canTransition(from: RescueStatus, to: RescueStatus): boolean {
  return ALLOWED_TRANSITIONS[from].includes(to);
}

export function isFinal(status: RescueStatus): boolean {
  return FINAL_STATES.includes(status);
}

export function nextId(data: RescueData, prefix: string): string {
  data.seq += 1;
  return `${prefix}-${data.seq}`;
}

/** Appends to the event log (mutates the draft). */
export function logEvent(data: RescueData, entry: Omit<EventLogEntry, "id">): void {
  data.eventLog.push({ id: nextId(data, "e"), ...entry });
}

/**
 * Moves a rescue to `to` if the machine allows it, and logs the attempt
 * either way. Mutates the draft; returns whether the move happened.
 */
export function transition(
  data: RescueData,
  rescueId: string,
  to: RescueStatus,
  at: string,
  action: string,
): boolean {
  const rescue = data.rescues[rescueId];
  if (!rescue) {
    logEvent(data, { at, action, rescueId, to, ok: false, note: "unknown rescue" });
    return false;
  }
  const from = rescue.status;
  if (!canTransition(from, to)) {
    logEvent(data, { at, action, rescueId, from, to, ok: false, note: `${from} → ${to} is not allowed` });
    return false;
  }
  rescue.status = to;
  rescue.updatedAt = at;
  logEvent(data, { at, action, rescueId, from, to, ok: true });
  return true;
}
