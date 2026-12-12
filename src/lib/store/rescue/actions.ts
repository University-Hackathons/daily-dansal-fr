import { DANSAL_POINTS, DONORS, DEMO_PERSONAS, VOLUNTEERS } from "@/lib/data";
import type { ClockTime, DansalPoint, Listing, Volunteer, Weekday } from "@/lib/data/types";
import {
  distanceToRoute,
  gridDistance,
  rankMatches,
  scoreMatch,
  travelMinutes,
  type MatchResult,
} from "@/lib/engine/matching";
import { ESCALATE_BELOW_MINUTES, ESCALATION_VOLUNTEERS, OFFER_TIMEOUT_MINUTES, searchStage } from "@/lib/engine/escalation";
import { pointsFor } from "@/lib/engine/points";
import { DEFAULT_THANKS, isThanksNote, type ThanksNote } from "@/lib/engine/impact";
import { getSafeUntil, getSafetyStatus } from "@/lib/engine/safety";
import { screenListing } from "@/lib/engine/screening";
import { DEFAULT_QUIET_HOURS, buildRoute, inDailyWindow } from "@/lib/engine/volunteer";
import { addMinutes, formatSlTime, slClock, toDate } from "@/lib/engine/time";
import type { TranslateVars } from "@/lib/i18n/translate";
import type { Locale, TranslationKey } from "@/lib/i18n/types";
import { BATH_MAX, parseReply } from "@/lib/engine/sms-reply";
import { canFreeze, gradeQuiz, weekStart, type QuizAnswers } from "@/lib/engine/gamification";
import type { Role } from "@/lib/navigation";
import { PRE_DELIVERY_STATES, logEvent, nextId, transition } from "./machine";
import type {
  HandoverChecklist,
  HostChecks,
  VolunteerProfile,
  NotificationKind,
  RejectReason,
  Rescue,
  RescueData,
  RescueOffer,
  RescueStatus,
  SmsPhone,
  SmsTemplate,
  StoredListing,
} from "./types";

/**
 * Pure rescue actions. Each one takes a mutable draft of RescueData and the
 * demo time, changes the draft, and logs what it did. The zustand store
 * (rescue-store.ts) clones state, runs one of these, and saves the result.
 */

/** Minutes of slack before a pickup or delivery stops counting as on time. */
export const ON_TIME_GRACE_MINUTES = 10;

export type Now = Date | string;
export const iso = (now: Now) => toDate(now).toISOString();

const findVolunteer = (id: string) => VOLUNTEERS.find((v) => v.id === id);
const findPoint = (id: string) => DANSAL_POINTS.find((p) => p.id === id);
const findDonor = (id: string) => DONORS.find((d) => d.id === id);
const firstName = (name: string) => name.split(" ")[0];

/** Seed volunteers with tonight's counters applied (fairness and caps). */
/** The persona volunteer's seed data with her saved setup applied. */
export function applyProfile(volunteer: Volunteer, profile: VolunteerProfile | null): Volunteer {
  if (!profile) return volunteer;
  return {
    ...volunteer,
    vehicle: profile.vehicle,
    capacity: profile.capacity,
    route: buildRoute(profile.routeStart, profile.routeEnd),
    availability: [{ days: profile.days, start: profile.start, end: profile.end }],
    weeklyNotificationCap: profile.weeklyCap,
  };
}

/** True while Hashini's quiet hours are on: she gets no new offers. */
export function inQuietHours(data: Pick<RescueData, "volunteerProfile">, at: Now): boolean {
  const quiet = quietHours(data);
  return inDailyWindow(iso(at), quiet.start, quiet.end);
}

/** Hashini's quiet hours: her saved ones, or 11 PM–7 AM. */
export function quietHours(data: Pick<RescueData, "volunteerProfile">) {
  const p = data.volunteerProfile;
  return p ? { start: p.quietStart, end: p.quietEnd } : DEFAULT_QUIET_HOURS;
}

/**
 * Volunteers as matching sees them now: today's offer counts, Hashini's saved
 * setup, and (when `at` is given) nobody inside their quiet hours.
 */
export function effectiveVolunteers(
  data: RescueData,
  opts: { relaxCaps?: boolean; at?: Now } = {},
): Volunteer[] {
  return VOLUNTEERS.filter(
    (v) =>
      !(
        opts.at !== undefined &&
        v.id === DEMO_PERSONAS.volunteer &&
        (inQuietHours(data, opts.at) || (data.streakFreezes ?? []).includes(weekStart(opts.at)))
      ),
  ).map((seed) => {
    const v = seed.id === DEMO_PERSONAS.volunteer ? applyProfile(seed, data.volunteerProfile) : seed;
    const activity = data.volunteerActivity[v.id];
    return {
      ...v,
      offersToday: activity?.offersToday ?? v.offersToday,
      notificationsThisWeek: opts.relaxCaps ? 0 : (activity?.notificationsThisWeek ?? v.notificationsThisWeek),
    };
  });
}

function bumpActivity(data: RescueData, volunteer: Volunteer) {
  const current = data.volunteerActivity[volunteer.id] ?? {
    offersToday: volunteer.offersToday,
    notificationsThisWeek: volunteer.notificationsThisWeek,
  };
  data.volunteerActivity[volunteer.id] = {
    offersToday: current.offersToday + 1,
    notificationsThisWeek: current.notificationsThisWeek + 1,
  };
}

/**
 * Adds a notification for the demo persona of `role`. Messages meant for
 * simulated people (other volunteers, other Points) are not stored.
 */
function notify(
  data: RescueData,
  role: Role,
  recipientId: string | undefined,
  kind: NotificationKind,
  rescue: Rescue | undefined,
  at: string,
  vars: TranslateVars = {},
  keys?: { title?: TranslationKey; body?: TranslationKey },
) {
  if (!recipientId || recipientId !== DEMO_PERSONAS[role]) return;
  data.notifications.push({
    id: nextId(data, "n"),
    role,
    recipientId,
    kind,
    title: keys?.title ?? (`rescue.notify.${kind}.title` as TranslationKey),
    body: keys?.body ?? (`rescue.notify.${kind}.body` as TranslationKey),
    vars,
    rescueId: rescue?.id,
    listingId: rescue?.listingId,
    createdAt: at,
    read: false,
  });
}

function refuse(data: RescueData, action: string, at: string, note: string, rescue?: Rescue): false {
  logEvent(data, { at, action, rescueId: rescue?.id, from: rescue?.status, ok: false, note });
  return false;
}

/** When the volunteer would reach the donor and the Point, leaving at `at`. */
function estimate(listing: Listing, volunteer: Volunteer, point: DansalPoint, at: string) {
  const match = scoreMatch(listing, volunteer, point, at);
  const toDonor = Math.round(travelMinutes(distanceToRoute(listing.pickup, volunteer.route), volunteer.vehicle));
  return {
    match,
    pickupEta: iso(addMinutes(at, toDonor)),
    arrivesAt: iso(match.arrivesAt),
  };
}

/* ───────────────────────── Listing ───────────────────────── */

export type CreateListingInput = Omit<Listing, "id" | "pickup" | "title"> &
  Partial<Pick<StoredListing, "items" | "dietTags" | "allergens" | "notes" | "capture">> & {
    title?: TranslationKey;
    /** Dish name typed by the donor. */
    name?: string;
  };

/** A seed/sample Listing as createListing input (drops id and pickup). */
export function listingInput(listing: Listing, overrides: Partial<CreateListingInput> = {}): CreateListingInput {
  const { donorId, title, portions, storage, cookedAt, dietary, containsRawMeatOrFish, containsDairyOrEgg, allergensConfirmed } =
    listing;
  return {
    donorId,
    title,
    portions,
    storage,
    cookedAt,
    dietary,
    containsRawMeatOrFish,
    containsDairyOrEgg,
    allergensConfirmed,
    ...overrides,
  };
}

/** Creates a listing and its rescue in `draft`. Returns the rescue id, or null if refused. */
export function createListing(data: RescueData, input: CreateListingInput, now: Now): string | null {
  const at = iso(now);
  const donor = findDonor(input.donorId);
  if (!donor) return refuse(data, "createListing", at, `unknown donor ${input.donorId}`) || null;
  if (!Number.isInteger(input.portions) || input.portions < 1) {
    return refuse(data, "createListing", at, "portions must be a whole number above 0") || null;
  }

  const listingId = nextId(data, "l");
  const listing: StoredListing = {
    ...input,
    id: listingId,
    title: input.title ?? "rescue.listing.defaultTitle",
    pickup: donor.location,
    createdAt: at,
  };
  data.listings[listingId] = listing;

  const rescueId = nextId(data, "r");
  data.rescues[rescueId] = {
    id: rescueId,
    listingId,
    donorId: donor.id,
    status: "draft",
    createdAt: at,
    updatedAt: at,
    safeUntil: iso(getSafeUntil(listing.cookedAt, listing.storage)),
    offer: null,
    declinedBy: [],
  };
  logEvent(data, { at, action: "createListing", rescueId, to: "draft", ok: true });
  return rescueId;
}

/**
 * Re-screens a listing. "block" or "check" flags it (nobody is offered it):
 * a block can only be fixed or withdrawn; a check waits for the donor to fix
 * or confirm each item. Returns false if flagged.
 */
function screenAndFlag(data: RescueData, rescue: Rescue, at: string, action: string): boolean {
  const listing = data.listings[rescue.listingId];
  const screening = screenListing(listing, at);
  rescue.screening = { level: screening.level, reasons: screening.reasons };
  if (screening.level === "ok") return true;
  if (rescue.status === "listed") {
    transition(data, rescue.id, "flagged", at, action);
    notify(data, "donor", rescue.donorId, "flagged", rescue, at, {}, screening.level === "check"
      ? { title: "rescue.notify.flaggedCheck.title", body: "rescue.notify.flaggedCheck.body" }
      : undefined);
  }
  return false;
}

/**
 * The donor confirms every "check" item on a flagged listing (e.g. allergens
 * confirmed, the count is right): flagged → listed, then matching. The host
 * sees the confirmed items as "Check on arrival". A "block" can't be
 * confirmed away: only fixed or withdrawn.
 */
export function resolveChecks(data: RescueData, rescueId: string, confirmed: string[], now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.status !== "flagged") return refuse(data, "resolveChecks", at, "only flagged listings", rescue);
  const screening = screenListing(data.listings[rescue.listingId], at);
  rescue.screening = { level: screening.level, reasons: screening.reasons };
  if (screening.level === "block") return refuse(data, "resolveChecks", at, "blocked by a safety rule", rescue);
  const missing = screening.level === "check" ? screening.reasons.filter((r) => !confirmed.includes(r.key)) : [];
  if (missing.length) return refuse(data, "resolveChecks", at, `not confirmed: ${missing.map((r) => r.key).join(", ")}`, rescue);
  rescue.checkOnArrival = screening.level === "check" ? screening.reasons : undefined;
  if (!transition(data, rescueId, "listed", at, "resolveChecks")) return false;
  rescue.listedAt = at;
  runMatching(data, rescueId, at);
  return true;
}

/**
 * draft → listed, then screens it (block → flagged) and, if it passes,
 * matches it and offers it to the best volunteer. An already-expired draft
 * goes straight to expired.
 */
export function confirmListing(data: RescueData, rescueId: string, now: Now): RescueStatus | null {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue) return refuse(data, "confirmListing", at, "unknown rescue") || null;
  if (rescue.status === "draft" && getSafetyStatus(at, rescue.safeUntil) === "expired") {
    transition(data, rescueId, "expired", at, "confirmListing");
    rescue.expiredAt = at;
    return rescue.status;
  }
  if (!transition(data, rescueId, "listed", at, "confirmListing")) return null;
  rescue.listedAt = at;
  if (screenAndFlag(data, rescue, at, "confirmListing")) runMatching(data, rescueId, at);
  return rescue.status;
}

export type ListingFix = Partial<
  Pick<Listing, "storage" | "cookedAt" | "portions" | "containsRawMeatOrFish" | "containsDairyOrEgg" | "allergensConfirmed" | "dietary">
>;

/** The donor fixes a flagged listing: flagged → listed (and matching) if it now passes. */
export function fixListing(data: RescueData, rescueId: string, fix: ListingFix, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.status !== "flagged") return refuse(data, "fixListing", at, "only flagged listings can be fixed", rescue);
  const listing = data.listings[rescue.listingId];
  Object.assign(listing, fix);
  rescue.safeUntil = iso(getSafeUntil(listing.cookedAt, listing.storage));
  const screening = screenListing(listing, at);
  rescue.screening = { level: screening.level, reasons: screening.reasons };
  if (screening.level === "block") return refuse(data, "fixListing", at, "still blocked by a safety rule", rescue);
  // Fixed, but some items still need the donor's confirmation: stays flagged.
  if (screening.level === "check") {
    logEvent(data, { at, action: "fixListing", rescueId, from: rescue.status, ok: true, note: "still needs a check" });
    return true;
  }
  transition(data, rescueId, "listed", at, "fixListing");
  rescue.listedAt = at;
  runMatching(data, rescueId, at);
  return true;
}

/** flagged, listed, no_volunteer or escalated → cancelled (the donor withdraws it). Every open ask is withdrawn. */
export function cancelRescue(data: RescueData, rescueId: string, now: Now): boolean {
  if (!transition(data, rescueId, "cancelled", iso(now), "cancelRescue")) return false;
  clearAsks(data.rescues[rescueId]);
  return true;
}

/** Withdraws every open offer and the host ask. */
function clearAsks(rescue: Rescue) {
  rescue.offer = null;
  rescue.groupOffers = undefined;
  rescue.hostAsk = undefined;
}

/* ───────────────────────── Matching ───────────────────────── */

/**
 * Ranks volunteers with engine.rankMatches and offers the rescue to the best
 * eligible one. Nobody eligible: listed → no_volunteer (escalated rescues
 * just wait). Escalated rescues relax the weekly notification cap and may
 * go back to volunteers who declined earlier.
 */
export function runMatching(data: RescueData, rescueId: string, now: Now): MatchResult | null {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || (rescue.status !== "listed" && rescue.status !== "escalated")) {
    return refuse(data, "runMatching", at, "only listed or escalated rescues can be matched", rescue) || null;
  }
  if (rescue.offer) return refuse(data, "runMatching", at, "an offer is already pending", rescue) || null;

  const escalated = rescue.status === "escalated";
  const volunteers = effectiveVolunteers(data, { relaxCaps: escalated, at }).filter(
    (v) =>
      (escalated || (!rescue.declinedBy.includes(v.id) && !rescue.timedOutBy?.includes(v.id))) &&
      !rescue.withdrawnBy?.includes(v.id),
  );
  const best = rankMatches(data.listings[rescue.listingId], volunteers, DANSAL_POINTS, at).find((m) => m.eligible);

  if (!best) {
    if (rescue.status === "listed") {
      transition(data, rescueId, "no_volunteer", at, "runMatching");
      notify(data, "donor", rescue.donorId, "noVolunteer", rescue, at);
    } else {
      logEvent(data, { at, action: "runMatching", rescueId, from: rescue.status, ok: true, note: "no eligible volunteer yet" });
    }
    return null;
  }
  offerToVolunteer(data, rescueId, best.volunteerId, best.pointId, at);
  return best;
}

/** Offers a listed/escalated rescue to one volunteer for one Point (if eligible). */
export function offerToVolunteer(
  data: RescueData,
  rescueId: string,
  volunteerId: string,
  pointId: string,
  now: Now,
): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || (rescue.status !== "listed" && rescue.status !== "escalated")) {
    return refuse(data, "offerToVolunteer", at, "only listed or escalated rescues can be offered", rescue);
  }
  if (rescue.offer) return refuse(data, "offerToVolunteer", at, "an offer is already pending", rescue);
  const escalated = rescue.status === "escalated";
  const volunteer = effectiveVolunteers(data, { relaxCaps: escalated, at }).find((v) => v.id === volunteerId);
  const point = findPoint(pointId);
  if (!volunteer || !point) return refuse(data, "offerToVolunteer", at, "unknown volunteer or Point", rescue);

  const listing = data.listings[rescue.listingId];
  const { match, pickupEta, arrivesAt } = estimate(listing, volunteer, point, at);
  if (!match.eligible) return refuse(data, "offerToVolunteer", at, `${volunteerId} is not eligible`, rescue);

  rescue.offer = {
    volunteerId,
    pointId,
    score: match.score,
    offeredAt: at,
    pickupEta,
    arrivesAt,
    reasons: match.reasons,
    factors: match.factors,
    detourMinutes: match.detourMinutes,
  };
  rescue.updatedAt = at;
  bumpActivity(data, volunteer);
  logEvent(data, { at, action: "offerToVolunteer", rescueId, from: rescue.status, ok: true, note: `${volunteerId} → ${pointId}` });

  const donor = findDonor(rescue.donorId);
  notify(data, "volunteer", volunteerId, escalated ? "escalated" : "offer", rescue, at, {
    portions: listing.portions,
    donor: donor?.name ?? "",
    point: point.name,
    time: formatSlTime(pickupEta),
    safeUntil: formatSlTime(rescue.safeUntil),
  });
  return true;
}

/** Fills in the match and tells the donor and the host. */
function assign(
  data: RescueData,
  rescue: Rescue,
  volunteer: Volunteer,
  point: DansalPoint,
  at: string,
  action: string,
): boolean {
  const listing = data.listings[rescue.listingId];
  const { match, pickupEta, arrivesAt } = estimate(listing, volunteer, point, at);
  if (!transition(data, rescue.id, "matched", at, action)) return false;
  clearAsks(rescue);
  Object.assign(rescue, {
    volunteerId: volunteer.id,
    pointId: point.id,
    pickupEta,
    arrivesAt,
    matchScore: match.score,
    matchReasons: match.reasons,
    matchFactors: match.factors,
    detourMinutes: match.detourMinutes,
    matchedAt: at,
  });
  notify(data, "donor", rescue.donorId, "matched", rescue, at, {
    volunteer: firstName(volunteer.name),
    eta: formatSlTime(pickupEta),
    point: point.name,
  });
  notify(data, "host", point.id, "incoming", rescue, at, {
    portions: listing.portions,
    volunteer: firstName(volunteer.name),
    eta: formatSlTime(arrivesAt),
  });
  return true;
}

/** The offered volunteer says yes: listed/escalated → matched. */
export function acceptOffer(data: RescueData, rescueId: string, volunteerId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  const offer = rescue && offerFor(rescue, volunteerId);
  if (!rescue || !offer) {
    return refuse(data, "acceptOffer", at, `no pending offer for ${volunteerId}`, rescue);
  }
  if (getSafetyStatus(at, rescue.safeUntil) === "expired") {
    return refuse(data, "acceptOffer", at, "past the Safety Clock", rescue);
  }
  const volunteer = findVolunteer(volunteerId);
  const point = findPoint(offer.pointId);
  if (!volunteer || !point) return refuse(data, "acceptOffer", at, "unknown volunteer or Point", rescue);
  return assign(data, rescue, volunteer, point, at, "acceptOffer");
}

/** The offered volunteer says no: offer cleared, next best volunteer is tried. */
export function declineOffer(data: RescueData, rescueId: string, volunteerId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  const group = rescue?.groupOffers?.find((o) => o.volunteerId === volunteerId);
  if (rescue && group) {
    // Escalated: one fewer person asked; the others and the host still can say yes.
    rescue.groupOffers = rescue.groupOffers!.filter((o) => o !== group);
    if (!rescue.declinedBy.includes(volunteerId)) rescue.declinedBy.push(volunteerId);
    logEvent(data, { at, action: "declineOffer", rescueId, from: rescue.status, ok: true, note: `${volunteerId} (group)` });
    return true;
  }
  if (!rescue?.offer || rescue.offer.volunteerId !== volunteerId) {
    return refuse(data, "declineOffer", at, `no pending offer for ${volunteerId}`, rescue);
  }
  rescue.offer = null;
  if (!rescue.declinedBy.includes(volunteerId)) rescue.declinedBy.push(volunteerId);
  logEvent(data, { at, action: "declineOffer", rescueId, from: rescue.status, ok: true, note: volunteerId });
  runMatching(data, rescueId, at);
  return true;
}

/** The offer waiting for this volunteer: their own, or one of an escalation's group offers. */
export function offerFor(rescue: Rescue, volunteerId: string): RescueOffer | undefined {
  if (rescue.offer?.volunteerId === volunteerId) return rescue.offer;
  return rescue.groupOffers?.find((o) => o.volunteerId === volunteerId);
}

/** The open Dansal Point closest to the donor (asked "Can you collect?"). */
function nearestOpenPoint(listing: Listing, at: string): DansalPoint | undefined {
  const open = DANSAL_POINTS.filter(
    (p) => p.hours.days.includes(slClock(at).weekday) && inDailyWindow(at, p.hours.start, p.hours.end),
  );
  return (open.length ? open : DANSAL_POINTS)
    .slice()
    .sort((a, b) => gridDistance(listing.pickup, a.location) - gridDistance(listing.pickup, b.location))[0];
}

/**
 * Widens the search (escalation): asks the nearest Dansal Point "Can you
 * collect?" and offers the rescue to the next ESCALATION_VOLUNTEERS eligible
 * volunteers at once (weekly caps relaxed); the first yes wins. Unsafe or
 * expired food is never offered to anyone.
 */
export function escalate(data: RescueData, rescueId: string, now: Now, action = "escalate"): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue) return refuse(data, action, at, "unknown rescue");
  if (getSafetyStatus(at, rescue.safeUntil) === "expired") return refuse(data, action, at, "past the Safety Clock", rescue);
  if (rescue.screening?.level === "block") return refuse(data, action, at, "blocked by a safety rule", rescue);
  if (rescue.status === "listed") {
    // A rescue still being matched as usual only escalates once it is "Still looking…" or short on time.
    const stage = searchStage({ listedAt: rescue.listedAt ?? rescue.createdAt, safeUntil: rescue.safeUntil, noneEligible: false, now: at });
    if (stage === "searching") return refuse(data, action, at, "still matching as usual", rescue);
  }
  if (rescue.status !== "escalated" && !transition(data, rescueId, "escalated", at, action)) return false;
  rescue.escalatedAt = at;
  const listing = data.listings[rescue.listingId];
  const donor = findDonor(rescue.donorId);

  // Anyone already asked stays in the group (e.g. Hashini's pending offer).
  const offers: RescueOffer[] = rescue.offer ? [rescue.offer] : [];
  rescue.offer = null;
  const candidates = rankMatches(
    listing,
    effectiveVolunteers(data, { relaxCaps: true, at }).filter((v) => !rescue.withdrawnBy?.includes(v.id)),
    DANSAL_POINTS,
    at,
  ).filter((m) => m.eligible);
  for (const m of candidates) {
    if (offers.length >= ESCALATION_VOLUNTEERS) break;
    if (offers.some((o) => o.volunteerId === m.volunteerId)) continue;
    const volunteer = findVolunteer(m.volunteerId);
    const point = findPoint(m.pointId);
    if (!volunteer || !point) continue;
    const est = estimate(listing, volunteer, point, at);
    offers.push({
      volunteerId: volunteer.id,
      pointId: point.id,
      score: est.match.score,
      offeredAt: at,
      pickupEta: est.pickupEta,
      arrivesAt: est.arrivesAt,
      reasons: est.match.reasons,
      factors: est.match.factors,
      detourMinutes: est.match.detourMinutes,
    });
    bumpActivity(data, volunteer);
  }
  rescue.groupOffers = offers;

  const hostPoint = nearestOpenPoint(listing, at);
  rescue.hostAsk = hostPoint ? { pointId: hostPoint.id, at } : undefined;
  rescue.updatedAt = at;
  logEvent(data, {
    at,
    action,
    rescueId,
    from: rescue.status,
    ok: true,
    note: `asked ${hostPoint?.id ?? "no Point"} and ${offers.map((o) => o.volunteerId).join(", ") || "no volunteer"}`,
  });

  const vars = {
    portions: listing.portions,
    donor: donor?.name ?? "",
    safeUntil: formatSlTime(rescue.safeUntil),
    point: hostPoint?.name ?? "",
    count: offers.length,
  };
  notify(data, "donor", rescue.donorId, "escalated", rescue, at, vars, {
    title: "rescue.notify.widened.title",
    body: offers.length ? "rescue.notify.widened.body" : "rescue.notify.widened.hostOnly",
  });
  if (hostPoint) notify(data, "host", hostPoint.id, "collectRequest", rescue, at, vars);
  // The persona hears about it either way: in the group she can accept, otherwise she can still take it if she fits.
  notify(data, "volunteer", DEMO_PERSONAS.volunteer, "escalated", rescue, at, vars);
  return true;
}

/** Minutes the host's own team needs to reach the donor and to get back. */
export const HOST_COLLECT_MINUTES = 15;

/** "Can you collect?" → yes: escalated → matched, collected by the Point's own team (no volunteer). */
export function hostCollect(data: RescueData, rescueId: string, pointId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.status !== "escalated" || rescue.hostAsk?.pointId !== pointId || rescue.hostAsk.declined) {
    return refuse(data, "hostCollect", at, "no collection request for this Point", rescue);
  }
  if (getSafetyStatus(at, rescue.safeUntil) === "expired") return refuse(data, "hostCollect", at, "past the Safety Clock", rescue);
  const point = findPoint(pointId);
  if (!point || !transition(data, rescueId, "matched", at, "hostCollect")) return false;
  clearAsks(rescue);
  const pickupEta = iso(addMinutes(at, HOST_COLLECT_MINUTES));
  Object.assign(rescue, {
    collector: "host" as const,
    pointId,
    volunteerId: undefined,
    pickupEta,
    arrivesAt: iso(addMinutes(pickupEta, HOST_COLLECT_MINUTES)),
    matchedAt: at,
  });
  notify(data, "donor", rescue.donorId, "matched", rescue, at, { point: point.name, eta: formatSlTime(pickupEta) }, {
    title: "rescue.notify.hostCollecting.title",
    body: "rescue.notify.hostCollecting.body",
  });
  return true;
}

/** "Can you collect?" → not tonight. The volunteers asked can still say yes. */
export function hostDeclineCollect(data: RescueData, rescueId: string, pointId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.hostAsk?.pointId !== pointId) return refuse(data, "hostDeclineCollect", at, "no collection request", rescue);
  rescue.hostAsk = { ...rescue.hostAsk, declined: true };
  logEvent(data, { at, action: "hostDeclineCollect", rescueId, from: rescue.status, ok: true });
  return true;
}

/** The Point's team is back with the food: matched → picked_up → delivered, then the usual arrival check. */
export function hostCollected(data: RescueData, rescueId: string, pointId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.collector !== "host" || rescue.pointId !== pointId) {
    return refuse(data, "hostCollected", at, "not collected by this Point", rescue);
  }
  if (!transition(data, rescueId, "picked_up", at, "hostCollected")) return false;
  rescue.pickedUpAt = at;
  if (!transition(data, rescueId, "delivered", at, "hostCollected")) return false;
  rescue.deliveredAt = at;
  return true;
}

/**
 * Follow-ups on every clock tick for rescues nobody has taken, at the exact
 * time each rule falls due:
 * - an offer unanswered for OFFER_TIMEOUT_MINUTES lapses and the next
 *   volunteer is asked (or the donor hears "Still looking…");
 * - under ESCALATE_BELOW_MINUTES on the Safety Clock, the search widens.
 * Expiry itself is expireOverdue's job.
 */
export function followUpSearches(data: RescueData, now: Now): void {
  const nowMs = toDate(now).getTime();
  for (const rescue of Object.values(data.rescues)) {
    if (rescue.status !== "listed" && rescue.status !== "no_volunteer") continue;
    const safeMs = toDate(rescue.safeUntil).getTime();
    if (safeMs <= nowMs) continue;
    const escalateMs = Math.max(
      safeMs - ESCALATE_BELOW_MINUTES * 60_000 + 1,
      toDate(rescue.listedAt ?? rescue.createdAt).getTime(),
    );
    const offer = rescue.offer;
    const lapseMs = offer ? addMinutes(offer.offeredAt, OFFER_TIMEOUT_MINUTES).getTime() : Infinity;
    if (offer && rescue.status === "listed" && lapseMs <= nowMs && lapseMs < escalateMs) {
      const at = iso(new Date(lapseMs));
      rescue.offer = null;
      rescue.timedOutBy = [...(rescue.timedOutBy ?? []), offer.volunteerId];
      logEvent(data, { at, action: "offerTimedOut", rescueId: rescue.id, from: rescue.status, ok: true, note: offer.volunteerId });
      runMatching(data, rescue.id, at);
    }
    if ((rescue.status === "listed" || rescue.status === "no_volunteer") && escalateMs <= nowMs) {
      escalate(data, rescue.id, iso(new Date(escalateMs)), "autoEscalate");
    }
  }
}

/**
 * A volunteer takes an open rescue themselves (listed without their offer,
 * or escalated). Goes to the best Point they're eligible for.
 */
export function adoptRescue(data: RescueData, rescueId: string, volunteerId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || (rescue.status !== "listed" && rescue.status !== "escalated")) {
    return refuse(data, "adoptRescue", at, "only listed or escalated rescues can be adopted", rescue);
  }
  const volunteer = effectiveVolunteers(data, { relaxCaps: true }).find((v) => v.id === volunteerId);
  if (!volunteer) return refuse(data, "adoptRescue", at, "unknown volunteer", rescue);
  const best = rankMatches(data.listings[rescue.listingId], [volunteer], DANSAL_POINTS, at).find((m) => m.eligible);
  const point = best && findPoint(best.pointId);
  if (!point) return refuse(data, "adoptRescue", at, `${volunteerId} is not eligible`, rescue);
  if (!assign(data, rescue, volunteer, point, at, "adoptRescue")) return false;
  rescue.adopted = true;
  return true;
}

/* ───────────────────────── Handover ───────────────────────── */

/** Handover entries for one rescue, oldest first. */
export const handoverFor = (data: RescueData, rescueId: string) =>
  data.handoverLogs.filter((h) => h.rescueId === rescueId);

/** The volunteer arrived at the donor (status stays matched). Once only. */
export function volunteerCheckIn(data: RescueData, rescueId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.status !== "matched" || !rescue.volunteerId) {
    return refuse(data, "volunteerCheckIn", at, "only matched rescues can be checked in", rescue);
  }
  if (handoverFor(data, rescueId).some((h) => h.kind === "checkin")) {
    return refuse(data, "volunteerCheckIn", at, "already checked in", rescue);
  }
  data.handoverLogs.push({ id: nextId(data, "h"), rescueId, kind: "checkin", at, by: "volunteer", personId: rescue.volunteerId });
  rescue.updatedAt = at;
  logEvent(data, { at, action: "volunteerCheckIn", rescueId, from: rescue.status, ok: true });
  notify(data, "donor", rescue.donorId, "checkedIn", rescue, at, {
    volunteer: firstName(findVolunteer(rescue.volunteerId)?.name ?? ""),
  });
  // A simulated donor confirms as soon as the reviewer's volunteer checks in
  // (the same rule simulateOthers applies to simulated volunteers).
  if (rescue.volunteerId === DEMO_PERSONAS.volunteer && rescue.donorId !== DEMO_PERSONAS.donor) {
    donorConfirmHandover(data, rescueId, SIMULATED_DONOR_CHECKLIST, at);
  }
  return true;
}

/** Items the donor must tick before handing over (photo is optional). */
const SIMULATED_DONOR_CHECKLIST: HandoverChecklist = { sealed: true, withinSafeTime: true, allergenLabel: true, photo: false };

export const REQUIRED_CHECKLIST: (keyof HandoverChecklist)[] = ["sealed", "withinSafeTime", "allergenLabel"];

/**
 * The donor confirms the handover checklist after the volunteer checked in.
 * "Still within safe time" must actually be true by the Safety Clock.
 */
export function donorConfirmHandover(
  data: RescueData,
  rescueId: string,
  checklist: HandoverChecklist,
  now: Now,
): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue || rescue.status !== "matched") {
    return refuse(data, "donorConfirmHandover", at, "only matched rescues can be handed over", rescue);
  }
  const logs = handoverFor(data, rescueId);
  if (!logs.some((h) => h.kind === "checkin")) {
    return refuse(data, "donorConfirmHandover", at, "the volunteer has not checked in", rescue);
  }
  if (logs.some((h) => h.kind === "donor_handover")) {
    return refuse(data, "donorConfirmHandover", at, "already confirmed", rescue);
  }
  if (new Date(at).getTime() >= new Date(rescue.safeUntil).getTime()) {
    return refuse(data, "donorConfirmHandover", at, "past the Safety Clock", rescue);
  }
  if (REQUIRED_CHECKLIST.some((item) => !checklist[item])) {
    return refuse(data, "donorConfirmHandover", at, "checklist incomplete", rescue);
  }
  data.handoverLogs.push({
    id: nextId(data, "h"),
    rescueId,
    kind: "donor_handover",
    at,
    by: "donor",
    personId: rescue.donorId,
    checklist: { ...checklist },
  });
  rescue.updatedAt = at;
  logEvent(data, { at, action: "donorConfirmHandover", rescueId, from: rescue.status, ok: true });
  return true;
}

/** Volunteer collected the food: matched → picked_up. */
export function confirmPickup(data: RescueData, rescueId: string, now: Now, checklist?: HandoverChecklist): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!transition(data, rescueId, "picked_up", at, "confirmPickup") || !rescue?.volunteerId) return false;
  rescue.pickedUpAt = at;
  data.handoverLogs.push({
    id: nextId(data, "h"),
    rescueId,
    kind: "pickup",
    at,
    by: "volunteer",
    personId: rescue.volunteerId,
    ...(checklist ? { checklist: { ...checklist } } : {}),
  });
  notify(data, "donor", rescue.donorId, "pickedUp", rescue, at, {
    volunteer: firstName(findVolunteer(rescue.volunteerId)?.name ?? ""),
    time: formatSlTime(at),
  });
  return true;
}

/** Volunteer handed it over at the Point: picked_up → delivered. */
export function confirmDelivery(data: RescueData, rescueId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!transition(data, rescueId, "delivered", at, "confirmDelivery") || !rescue?.volunteerId) return false;
  rescue.deliveredAt = at;
  data.handoverLogs.push({ id: nextId(data, "h"), rescueId, kind: "delivery", at, by: "volunteer", personId: rescue.volunteerId });
  notify(data, "host", rescue.pointId, "delivered", rescue, at, {
    volunteer: firstName(findVolunteer(rescue.volunteerId)?.name ?? ""),
    time: formatSlTime(at),
  });
  return true;
}

/** Points this person already earned on the same Sri Lanka date. */
export function pointsEarnedOnDay(data: RescueData, personId: string, now: Now): number {
  const day = slClock(now).date;
  return data.pointsLedger
    .filter((e) => e.personId === personId && slClock(e.at).date === day)
    .reduce((sum, e) => sum + e.points, 0);
}

export const withinGrace = (actual: string | undefined, planned: string | undefined) =>
  !!actual && !!planned && toDate(actual).getTime() <= addMinutes(planned, ON_TIME_GRACE_MINUTES).getTime();

/**
 * Host checked the food and it was safe: delivered → confirmed. This is the
 * only place points are written (engine.pointsFor), and it texts the
 * shared phone that meals are ready.
 */
/** Every arrival check must pass to accept: the safe-time one is decided by the Safety Clock. */
export const HOST_CHECK_KEYS: (keyof HostChecks)[] = ["withinSafeTime", "packagingIntact", "looksNormal", "matchesListing"];

/**
 * The host accepts and serves. With `checks` (the arrival check in /host),
 * every check must pass and the Safety Clock must still be running: food
 * safety is decided by rules, never by points.
 */
export function hostConfirm(
  data: RescueData,
  rescueId: string,
  servings: number,
  now: Now,
  checks?: HostChecks,
  thanks: ThanksNote = DEFAULT_THANKS,
): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!rescue) return refuse(data, "hostConfirm", at, "unknown rescue");
  const listing = data.listings[rescue.listingId];
  if (checks) {
    if (new Date(at).getTime() >= new Date(rescue.safeUntil).getTime()) {
      return refuse(data, "hostConfirm", at, "past the Safety Clock", rescue);
    }
    if (HOST_CHECK_KEYS.some((k) => !checks[k])) return refuse(data, "hostConfirm", at, "arrival check incomplete", rescue);
  }
  if (!Number.isInteger(servings) || servings < 1 || servings > listing.portions) {
    return refuse(data, "hostConfirm", at, `servings must be 1–${listing.portions}`, rescue);
  }
  if (!transition(data, rescueId, "confirmed", at, "hostConfirm")) return false;
  rescue.confirmedAt = at;
  rescue.servings = servings;
  rescue.thanks = isThanksNote(thanks) ? thanks : DEFAULT_THANKS;
  const point = findPoint(rescue.pointId ?? "");
  data.handoverLogs.push({
    id: nextId(data, "h"),
    rescueId,
    kind: "host_confirm",
    at,
    by: "host",
    personId: rescue.pointId ?? "",
    servings,
    ...(checks ? { hostChecks: { ...checks } } : {}),
  });

  const award = (role: "donor" | "volunteer", personId: string, onTime: boolean) => {
    const result = pointsFor({ role, outcome: "confirmed_safe", onTime, earnedToday: pointsEarnedOnDay(data, personId, at) });
    data.pointsLedger.push({ id: nextId(data, "p"), rescueId, role, personId, at, ...result });
    return result.points;
  };
  const donorPoints = award("donor", rescue.donorId, withinGrace(rescue.pickedUpAt, rescue.pickupEta));
  const volunteerPoints = rescue.volunteerId
    ? award("volunteer", rescue.volunteerId, withinGrace(rescue.deliveredAt, rescue.arrivesAt))
    : 0;

  const vars = { meals: servings, point: point?.name ?? "" };
  notify(data, "donor", rescue.donorId, "confirmed", rescue, at, { ...vars, points: donorPoints });
  notify(data, "volunteer", rescue.volunteerId, "pointsEarned", rescue, at, { ...vars, points: volunteerPoints });
  if (point) sendSms(data, point.id, "mealsReady", at, { meals: servings });
  return true;
}

/** Host found a problem: delivered → rejected_at_hub. Zero points for everyone. */
/**
 * The host can't accept the food: 0 points for everyone (no ledger entries),
 * flagged for review, and the donor gets a gentle note with what to do with
 * the food instead (compost or animal feed, never people).
 */
export function hostReject(
  data: RescueData,
  rescueId: string,
  reason: RejectReason,
  now: Now,
  checks?: HostChecks,
): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!transition(data, rescueId, "rejected_at_hub", at, "hostReject") || !rescue) return false;
  rescue.rejectedAt = at;
  rescue.rejectReason = reason;
  rescue.needsReview = true;
  data.handoverLogs.push({
    id: nextId(data, "h"),
    rescueId,
    kind: "host_reject",
    at,
    by: "host",
    personId: rescue.pointId ?? "",
    reason,
    ...(checks ? { hostChecks: { ...checks } } : {}),
  });
  const vars = { point: findPoint(rescue.pointId ?? "")?.name ?? "" };
  notify(data, "donor", rescue.donorId, "rejected", rescue, at, vars, {
    body: `rescue.notify.rejectedDonor.${reason}` as TranslationKey,
  });
  notify(data, "volunteer", rescue.volunteerId, "rejected", rescue, at, vars, {
    body: `rescue.notify.rejected.${reason}` as TranslationKey,
  });
  return true;
}

/* ───────────────────────── Clock ───────────────────────── */

/**
 * Locks every pre-delivery rescue whose Safety Clock has run out
 * (→ expired) and tells everyone involved. Returns how many expired.
 */
export function expireOverdue(data: RescueData, now: Now): number {
  const at = iso(now);
  let count = 0;
  for (const rescue of Object.values(data.rescues)) {
    if (!PRE_DELIVERY_STATES.includes(rescue.status)) continue;
    if (getSafetyStatus(at, rescue.safeUntil) !== "expired") continue;
    const asked = [rescue.offer?.volunteerId, ...(rescue.groupOffers ?? []).map((o) => o.volunteerId)];
    const hostAsked = rescue.hostAsk?.pointId;
    if (!transition(data, rescue.id, "expired", at, "expireOverdue")) continue;
    count += 1;
    rescue.expiredAt = at;
    // Locked: nobody is asked any more. Unsafe food is never pushed to people.
    clearAsks(rescue);
    const vars = { time: formatSlTime(rescue.safeUntil) };
    notify(data, "donor", rescue.donorId, "expired", rescue, at, vars, {
      title: "rescue.notify.expiredDonor.title",
      body: "rescue.notify.expiredDonor.body",
    });
    for (const v of new Set([rescue.volunteerId, ...asked])) notify(data, "volunteer", v, "expired", rescue, at, vars);
    notify(data, "host", rescue.pointId ?? hostAsked, "expired", rescue, at, vars);
  }
  return count;
}

/* ───────────────────────── SMS ───────────────────────── */

/** Texts the shared basic phone. Counts and places only, never names. */
export function sendSms(
  data: RescueData,
  pointId: string,
  template: SmsTemplate,
  now: Now,
  vars: TranslateVars = {},
): string | null {
  const at = iso(now);
  const point = findPoint(pointId);
  if (!point) return refuse(data, "sendSms", at, `unknown Point ${pointId}`) || null;
  const id = nextId(data, "s");
  data.smsMessages.push({
    id,
    pointId,
    template,
    body: `rescue.sms.${template}`,
    vars: { point: point.name, until: point.hours.end, ...vars },
    sentAt: at,
  });
  logEvent(data, { at, action: "sendSms", ok: true, note: `${pointId}: ${template}` });
  return id;
}

/* ───────────────────────── The shared basic phone ───────────────────────── */

/** Kamala's phone joined St. Anne's SMS list on 1 December (a fictional date). */
export const PHONE_SUBSCRIBED_AT = "2026-12-01T17:00:00+05:30";
/** Replies longer than one SMS are cut, like a basic phone would. */
export const PHONE_REPLY_MAX = 160;

export function initialPhone(pointId: string = DEMO_PERSONAS.host): SmsPhone {
  const point = findPoint(pointId);
  const at = new Date(PHONE_SUBSCRIBED_AT).toISOString();
  return {
    pointId,
    locale: "en",
    subscribed: true,
    plates: 0,
    changes: [{ at, locale: "en", subscribed: true }],
    entries: [
      {
        id: "ph-welcome",
        at,
        direction: "received",
        body: "rescue.phone.reply.welcome",
        vars: { point: point?.name ?? "" },
        locale: "en",
      },
    ],
  };
}

function phoneAnswer(data: RescueData, at: string, body: TranslationKey, vars: TranslateVars = {}): string {
  const id = nextId(data, "ph");
  data.smsPhone.entries.push({ id, at, direction: "received", body, vars, locale: data.smsPhone.locale });
  return id;
}

/**
 * A reply typed on the shared phone, answered automatically by keyword
 * rules (no AI): BATH <n> counts plates for the host's anonymous demand,
 * SI / TA / EN switch the language of later messages, STOP unsubscribes,
 * START joins again, HELP lists the keywords. Returns the answer's id.
 */
export function phoneReply(data: RescueData, text: string, now: Now): string | null {
  const at = iso(now);
  const typed = text.trim().slice(0, PHONE_REPLY_MAX);
  if (!typed) return refuse(data, "phoneReply", at, "empty reply") || null;
  const phone = data.smsPhone;
  const point = findPoint(phone.pointId);
  const vars = { point: point?.name ?? "", from: point?.hours.start ?? "", until: point?.hours.end ?? "" };
  phone.entries.push({ id: nextId(data, "ph"), at, direction: "sent", text: typed, locale: phone.locale });
  const cmd = parseReply(typed);
  logEvent(data, { at, action: "phoneReply", ok: true, note: cmd.kind });

  if (!phone.subscribed && cmd.kind !== "start" && cmd.kind !== "help") {
    return phoneAnswer(data, at, "rescue.phone.reply.unsubscribed");
  }
  switch (cmd.kind) {
    case "bath":
      phone.plates = cmd.plates;
      return phoneAnswer(data, at, "rescue.phone.reply.bath", { ...vars, plates: cmd.plates });
    case "bathInvalid":
      return phoneAnswer(data, at, "rescue.phone.reply.bathInvalid", { max: BATH_MAX });
    case "language":
      phone.locale = cmd.locale;
      phone.changes.push({ at, locale: cmd.locale });
      return phoneAnswer(data, at, "rescue.phone.reply.language");
    case "stop":
      phone.subscribed = false;
      phone.changes.push({ at, subscribed: false });
      return phoneAnswer(data, at, "rescue.phone.reply.stop", vars);
    case "start":
      if (!phone.subscribed) {
        phone.subscribed = true;
        phone.changes.push({ at, subscribed: true });
      }
      return phoneAnswer(data, at, "rescue.phone.reply.start", vars);
    case "help":
      return phoneAnswer(data, at, "rescue.phone.reply.help");
    default:
      return phoneAnswer(data, at, "rescue.phone.reply.unknown");
  }
}

/** The phone's language and subscription at `at` (null before it joined). */
export function phoneStateAt(phone: SmsPhone, at: string): { locale: Locale; subscribed: boolean } | null {
  const changes = [...phone.changes].sort((a, b) => a.at.localeCompare(b.at)).filter((c) => c.at <= at);
  if (changes.length === 0) return null;
  return changes.reduce<{ locale: Locale; subscribed: boolean }>(
    (state, c) => ({ locale: c.locale ?? state.locale, subscribed: c.subscribed ?? state.subscribed }),
    { locale: "en", subscribed: true },
  );
}

/* ───────────────────────── Gamification ───────────────────────── */

/**
 * Freezes an exam or holiday week for Hashini's kept-promise streak: a
 * no-show that week doesn't break it, and she gets no offers that week.
 * This week or later only, at most 2 per month.
 */
export function freezeWeek(data: RescueData, week: string, now: Now): boolean {
  const at = iso(now);
  const monday = weekStart(`${week}T12:00:00+05:30`);
  const why = canFreeze(data.streakFreezes, monday, at);
  if (why) return refuse(data, "freezeWeek", at, `${monday}: ${why}`);
  data.streakFreezes.push(monday);
  data.streakFreezes.sort();
  logEvent(data, { at, action: "freezeWeek", ok: true, note: monday });
  return true;
}

/** Removes a freeze for this week or a later one (past weeks stay as they were). */
export function unfreezeWeek(data: RescueData, week: string, now: Now): boolean {
  const at = iso(now);
  if (!data.streakFreezes.includes(week) || week < weekStart(at)) return refuse(data, "unfreezeWeek", at, week);
  data.streakFreezes = data.streakFreezes.filter((w) => w !== week);
  logEvent(data, { at, action: "unfreezeWeek", ok: true, note: week });
  return true;
}

export function setStreakPublic(data: RescueData, show: boolean, now: Now): void {
  data.streakPublic = show;
  logEvent(data, { at: iso(now), action: "setStreakPublic", ok: true, note: String(show) });
}

/** Grades the Safe Starter quiz; all five right unlocks the badge. Returns wrong ids. */
export function submitQuiz(data: RescueData, personId: string, answers: QuizAnswers, now: Now): string[] {
  const at = iso(now);
  const wrong = gradeQuiz(answers);
  if (wrong.length === 0 && !data.quizPassed[personId]) data.quizPassed[personId] = at;
  logEvent(data, { at, action: "submitQuiz", ok: wrong.length === 0, note: `${personId}: ${5 - wrong.length}/5` });
  return wrong;
}

export function markBadgesSeen(data: RescueData, personId: string, badgeIds: string[]): void {
  const seen = new Set(data.badgesSeen[personId] ?? []);
  for (const id of badgeIds) seen.add(id);
  data.badgesSeen[personId] = [...seen];
}

/* ───────────────────────── Standing hold ───────────────────────── */

/**
 * "Hold a volunteer for tonight": records that the donor expects surplus
 * around closing time, so matching can plan ahead. One per donor per evening.
 * Returns the hold id, or null if one already exists (or the donor is unknown).
 */
export function holdVolunteer(data: RescueData, donorId: string, expectedPortions: number, now: Now): string | null {
  const at = iso(now);
  const donor = findDonor(donorId);
  if (!donor) return refuse(data, "holdVolunteer", at, `unknown donor ${donorId}`) || null;
  const date = slClock(at).date;
  if (data.holds.some((h) => h.donorId === donorId && h.date === date)) {
    return refuse(data, "holdVolunteer", at, "already holding a volunteer tonight") || null;
  }
  const id = nextId(data, "hold");
  data.holds.push({ id, donorId, date, expectedPortions, readyAround: donor.hours.end, createdAt: at });
  logEvent(data, { at, action: "holdVolunteer", ok: true, note: `${donorId} ~${expectedPortions} portions` });
  return id;
}

/* ───────────────────────── Volunteer setup & Adopt-a-Rescue ───────────────────────── */

/** Saves Hashini's setup (validated by the form's Zod schema before it gets here). */
export function saveVolunteerProfile(
  data: RescueData,
  profile: Omit<VolunteerProfile, "savedAt">,
  now: Now,
): boolean {
  const at = iso(now);
  data.volunteerProfile = { ...profile, days: [...profile.days].sort((a, b) => a - b), savedAt: at };
  data.volunteerSetupSkipped = false;
  logEvent(data, { at, action: "saveVolunteerProfile", ok: true });
  return true;
}

export function skipVolunteerSetup(data: RescueData, now: Now): boolean {
  data.volunteerSetupSkipped = true;
  logEvent(data, { at: iso(now), action: "skipVolunteerSetup", ok: true });
  return true;
}

/** Adopt a weekly slot (e.g. Fridays 20:30 at Sunrise Bakery). One per donor and weekday. */
export function adoptSlot(
  data: RescueData,
  volunteerId: string,
  donorId: string,
  weekday: Weekday,
  time: ClockTime,
  now: Now,
): string | null {
  const at = iso(now);
  if (!findDonor(donorId)) {
    refuse(data, "adoptSlot", at, "unknown donor");
    return null;
  }
  if (data.adoptions.some((a) => a.volunteerId === volunteerId && a.donorId === donorId && a.weekday === weekday)) {
    refuse(data, "adoptSlot", at, "already adopted");
    return null;
  }
  const id = nextId(data, "a");
  data.adoptions.push({ id, volunteerId, donorId, weekday, time, createdAt: at });
  logEvent(data, { at, action: "adoptSlot", ok: true, note: `${volunteerId} → ${donorId} day ${weekday} ${time}` });
  return id;
}

export function releaseSlot(data: RescueData, slotId: string, now: Now): boolean {
  const at = iso(now);
  const before = data.adoptions.length;
  data.adoptions = data.adoptions.filter((a) => a.id !== slotId);
  if (data.adoptions.length === before) return refuse(data, "releaseSlot", at, "unknown slot");
  logEvent(data, { at, action: "releaseSlot", ok: true, note: slotId });
  return true;
}

/* ───────────────────────── Active mission (volunteer) ───────────────────────── */

export type MissionPlace = "donor" | "point";

/**
 * The 4-digit code shown at the donor (with its QR) or the Point, for a
 * volunteer who can't scan. Derived from the rescue id, so it's the same on
 * both screens without a server.
 */
export function handoverPin(rescueId: string, place: MissionPlace): string {
  let h = place === "donor" ? 7 : 13;
  for (const ch of `${place}:${rescueId}`) h = (h * 31 + ch.charCodeAt(0)) % 9000;
  return String(1000 + h);
}

const mine = (rescue: Rescue | undefined, volunteerId: string) => rescue?.volunteerId === volunteerId;

/** "I've arrived" at the donor (matched) or at the Point (picked up). */
export function volunteerArrive(
  data: RescueData,
  rescueId: string,
  volunteerId: string,
  place: MissionPlace,
  now: Now,
): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  const needed = place === "donor" ? "matched" : "picked_up";
  if (!mine(rescue, volunteerId) || rescue.status !== needed) {
    return refuse(data, "volunteerArrive", at, `only ${needed} rescues of ${volunteerId}`, rescue);
  }
  const progress = (data.missionProgress[rescueId] ??= {});
  const key = place === "donor" ? "arrivedAtDonor" : "arrivedAtPoint";
  if (progress[key]) return refuse(data, "volunteerArrive", at, `already arrived at ${place}`, rescue);
  progress[key] = at;
  logEvent(data, { at, action: "volunteerArrive", rescueId, from: rescue.status, ok: true, note: place });
  return true;
}

/**
 * Check-in by QR scan or the 4-digit code. At the donor it is the volunteer
 * check-in; at the Point it records point_checkin before the handover.
 */
export function volunteerScan(
  data: RescueData,
  rescueId: string,
  volunteerId: string,
  place: MissionPlace,
  code: string,
  now: Now,
): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!mine(rescue, volunteerId)) return refuse(data, "volunteerScan", at, "not this volunteer's rescue", rescue);
  if (code.trim() !== handoverPin(rescueId, place)) return refuse(data, "volunteerScan", at, "wrong code", rescue);
  if (place === "donor") return volunteerCheckIn(data, rescueId, at);

  if (rescue.status !== "picked_up" || !data.missionProgress[rescueId]?.arrivedAtPoint) {
    return refuse(data, "volunteerScan", at, "arrive at the Point first", rescue);
  }
  if (handoverFor(data, rescueId).some((h) => h.kind === "point_checkin")) {
    return refuse(data, "volunteerScan", at, "already checked in at the Point", rescue);
  }
  data.handoverLogs.push({ id: nextId(data, "h"), rescueId, kind: "point_checkin", at, by: "volunteer", personId: volunteerId });
  logEvent(data, { at, action: "volunteerScan", rescueId, from: rescue.status, ok: true, note: "point" });
  return true;
}

/**
 * The volunteer's own handover checklist at the donor, after check-in and the
 * donor's confirmation. Same rules as the donor side, including the Safety Clock.
 */
export function volunteerConfirmPickup(
  data: RescueData,
  rescueId: string,
  volunteerId: string,
  checklist: HandoverChecklist,
  now: Now,
): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!mine(rescue, volunteerId) || rescue.status !== "matched") {
    return refuse(data, "volunteerConfirmPickup", at, "only matched rescues of this volunteer", rescue);
  }
  const logs = handoverFor(data, rescueId);
  if (!logs.some((h) => h.kind === "checkin")) return refuse(data, "volunteerConfirmPickup", at, "not checked in", rescue);
  if (!logs.some((h) => h.kind === "donor_handover")) {
    return refuse(data, "volunteerConfirmPickup", at, "the donor has not confirmed", rescue);
  }
  if (new Date(at).getTime() >= new Date(rescue.safeUntil).getTime()) {
    return refuse(data, "volunteerConfirmPickup", at, "past the Safety Clock", rescue);
  }
  if (REQUIRED_CHECKLIST.some((item) => !checklist[item])) {
    return refuse(data, "volunteerConfirmPickup", at, "checklist incomplete", rescue);
  }
  return confirmPickup(data, rescueId, at, checklist);
}

/** "Hand over to host": needs the Point check-in first. */
export function volunteerHandToHost(data: RescueData, rescueId: string, volunteerId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!mine(rescue, volunteerId)) return refuse(data, "volunteerHandToHost", at, "not this volunteer's rescue", rescue);
  if (!handoverFor(data, rescueId).some((h) => h.kind === "point_checkin")) {
    return refuse(data, "volunteerHandToHost", at, "check in at the Point first", rescue);
  }
  return confirmDelivery(data, rescueId, at);
}

/**
 * "Can't make it": back to escalation so another volunteer can take it.
 * Allowed only before the Safety Clock runs out; no streak or reliability
 * penalty (the volunteer told us in time). They're never offered it again.
 */
export function volunteerWithdraw(data: RescueData, rescueId: string, volunteerId: string, now: Now): boolean {
  const at = iso(now);
  const rescue = data.rescues[rescueId];
  if (!mine(rescue, volunteerId) || (rescue.status !== "matched" && rescue.status !== "picked_up")) {
    return refuse(data, "volunteerWithdraw", at, "only active rescues of this volunteer", rescue);
  }
  if (new Date(at).getTime() >= new Date(rescue.safeUntil).getTime()) {
    return refuse(data, "volunteerWithdraw", at, "past the Safety Clock", rescue);
  }
  if (!transition(data, rescueId, "escalated", at, "volunteerWithdraw")) return false;
  rescue.withdrawnBy = [...(rescue.withdrawnBy ?? []), volunteerId];
  rescue.volunteerId = undefined;
  rescue.offer = null;
  rescue.escalatedAt = at;
  delete data.missionProgress[rescueId];
  notify(data, "donor", rescue.donorId, "escalated", rescue, at, {
    volunteer: firstName(findVolunteer(volunteerId)?.name ?? ""),
  }, { title: "rescue.notify.volunteerWithdrew.title", body: "rescue.notify.volunteerWithdrew.body" });
  escalate(data, rescueId, at, "volunteerWithdraw");
  return true;
}

/* ───────────────────────── Host broadcast ───────────────────────── */

export interface BroadcastInput {
  from: string;
  until: string;
  /** Food item keys (data.foodItems), translated on each phone. */
  foods: string[];
}

/**
 * "Send to subscribers": one SMS to every phone subscribed to this Point.
 * Stored once, with the subscriber count only (no numbers, no names); each
 * phone reads it in its own language (reply SI or TA to switch).
 */
export function broadcastSms(data: RescueData, pointId: string, input: BroadcastInput, now: Now): string | null {
  const at = iso(now);
  const point = findPoint(pointId);
  if (!point) return refuse(data, "broadcastSms", at, `unknown Point ${pointId}`) || null;
  if (input.foods.length === 0 || input.from === input.until) {
    return refuse(data, "broadcastSms", at, "needs a time window and a food type") || null;
  }
  const id = nextId(data, "s");
  data.smsMessages.push({
    id,
    pointId,
    template: "broadcast",
    body: "rescue.sms.broadcast",
    vars: { point: point.name, address: point.address, from: input.from, until: input.until, foods: input.foods.join(",") },
    sentAt: at,
    sentTo: point.smsSubscribers,
  });
  logEvent(data, { at, action: "broadcastSms", ok: true, note: `${pointId}: ${point.smsSubscribers} subscribers` });
  return id;
}

/** Opt in to (or out of) the public Zero-Waste Wall. Off by default. */
export function setWallOptIn(data: RescueData, donorId: string, show: boolean): boolean {
  data.wallOptIn[donorId] = show;
  return true;
}
