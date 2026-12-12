// Synthetic data for prototype — not real people
import { addMinutes } from "@/lib/engine/time";
import { DEMO_PERSONAS, SAMPLE_LISTINGS, VOLUNTEERS } from "@/lib/data";
import {
  adoptRescue,
  confirmDelivery,
  confirmListing,
  confirmPickup,
  createListing,
  hostReject,
  volunteerCheckIn,
  donorConfirmHandover,
  handoverFor,
  listingInput,
  initialPhone,
  sendSms,
  type CreateListingInput,
} from "./actions";
import { transition } from "./machine";
import { FULL_CHECKLIST, tick } from "./simulation";
import type { RescueData, ScenarioName } from "./types";

export function emptyData(scenario: ScenarioName = "empty", generation = 0): RescueData {
  return {
    scenario,
    generation,
    seq: 0,
    listings: {},
    rescues: {},
    pointsLedger: [],
    notifications: [],
    handoverLogs: [],
    smsMessages: [],
    smsPhone: initialPhone(),
    streakFreezes: [],
    streakPublic: false,
    quizPassed: {},
    badgesSeen: {},
    wallOptIn: {},
    eventLog: [],
    volunteerActivity: {},
    holds: [],
    volunteerProfile: null,
    volunteerSetupSkipped: false,
    adoptions: [],
    missionProgress: {},
  };
}

const sample = (id: string, overrides: Partial<CreateListingInput> = {}): CreateListingInput => {
  const found = SAMPLE_LISTINGS.find((l) => l.id === id);
  if (!found) throw new Error(`Unknown sample listing ${id}`);
  return listingInput(found, overrides);
};

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;

type Step = { at: string; run: (data: RescueData, now: string) => void };

const list = (input: CreateListingInput): Step["run"] => (data, now) => {
  const id = createListing(data, input, now);
  if (id) confirmListing(data, id, now);
};

const ME = DEMO_PERSONAS.volunteer;
const SUNRISE = DEMO_PERSONAS.donor;

/**
 * Friday evening in progress:
 * - 18:30 St. Anne's texts the shared phone that it's open tonight;
 * - 19:05 Lagoon View's rice → Sanduni → Sri Bodhi Vihara (all simulated, confirmed);
 * - 19:40 Sunrise Bakery's buns → Tharindu → St. Anne's (delivered, waiting for the host);
 * - 19:58 Galle Road kottu → offered to Hashini (waiting for her answer).
 */
const TONIGHT: Step[] = [
  { at: at("18:30"), run: (data, now) => void sendSms(data, "p-st-annes", "openTonight", now) },
  { at: at("19:05"), run: list(sample("l-rice")) },
  { at: at("19:40"), run: list(sample("l-buns", { cookedAt: at("19:10") })) },
  { at: at("19:58"), run: list(sample("l-kottu")) },
];

/**
 * Each scenario is played through the real actions minute by minute from
 * its start until 20:00 (the demo clock is set to 20:00 too), so the result
 * is exactly what the rules produce.
 */
const SCENARIOS: Record<ScenarioName, { start: string; steps: Step[]; unread?: boolean }> = {
  tonight: { start: at("18:30"), steps: TONIGHT },
  empty: { start: at("20:00"), steps: [] },
  /**
   * Scenario 1 (usability test, guided demo): the seeded evening without the
   * kottu offer, and Tharindu has used his 6 notifications this week (his own
   * cap). So the listing the participant makes as Sunrise is offered to
   * Hashini, and "Why this match?" says why Tharindu wasn't asked.
   */
  happy_path: {
    start: at("18:30"),
    steps: [
      ...TONIGHT.filter((s) => s.at !== at("19:58")),
      {
        at: at("20:00"),
        run: (data) => {
          const tharindu = VOLUNTEERS.find((v) => v.id === "v-tharindu")!;
          const now = data.volunteerActivity[tharindu.id] ?? {
            offersToday: tharindu.offersToday,
            notificationsThisWeek: tharindu.notificationsThisWeek,
          };
          data.volunteerActivity[tharindu.id] = { ...now, notificationsThisWeek: tharindu.weeklyNotificationCap };
        },
      },
    ],
  },
  /**
   * Scenario 2a: two listings Sunrise can't publish as they are:
   * - 19:50 raw fish at room temperature → blocked (only fix or withdraw; compost suggested);
   * - 19:55 custard buns out for 65 min, allergens not confirmed → "check": the donor confirms
   *   each item, then it goes live and the host sees "⚠ Check on arrival".
   */
  unsafe_listing: {
    start: at("18:30"),
    unread: true,
    steps: [
      ...TONIGHT,
      { at: at("19:50"), run: list(sample("l-raw-fish", { donorId: SUNRISE, cookedAt: at("19:30") })) },
      { at: at("19:55"), run: list(sample("l-buns", { cookedAt: at("18:50"), allergensConfirmed: false })) },
    ],
  },
  /**
   * Scenario 2b: at 19:48 Sunrise lists 90 buns (safe until 20:52), more than any
   * vehicle tonight can carry → "Still looking…" at 20:00. Move the clock on:
   * at 20:08 (under 45 min left) it escalates (St. Anne's is asked "Can you
   * collect?"); if nobody says yes it locks at 20:52 with a compost suggestion.
   */
  no_volunteer: {
    start: at("18:30"),
    unread: true,
    steps: [...TONIGHT, { at: at("19:48"), run: list(sample("l-buns", { portions: 90, cookedAt: at("18:52") })) }],
  },
  /** Scenario 2c: the seeded evening with Hashini's phone offline (see connection store). */
  offline_volunteer: { start: at("18:30"), steps: TONIGHT },
  /**
   * Scenario 2d: Hashini adopts Sunrise's 19:40 buns, delivers them to St. Anne's,
   * and at 19:59 the host can't accept them (packaging damaged): 0 points for
   * everyone, a kind note to both, and the rejection in the Assurance Record.
   */
  rejected_at_hub: {
    start: at("18:30"),
    unread: true,
    steps: [
      { at: at("18:30"), run: (data, now) => void sendSms(data, "p-st-annes", "openTonight", now) },
      { at: at("19:05"), run: list(sample("l-rice")) },
      {
        at: at("19:40"),
        run: (data, now) => {
          const id = createListing(data, sample("l-buns", { cookedAt: at("19:10") }), now);
          if (!id) return;
          // Hashini takes it herself before matching offers it to anyone else.
          transitionToListed(data, id, now);
          adoptRescue(data, id, ME, now);
        },
      },
      { at: at("19:44"), run: (data, now) => byMe(data, (id) => volunteerCheckIn(data, id, now)) },
      { at: at("19:46"), run: (data, now) => byMe(data, (id) => confirmPickup(data, id, now)) },
      { at: at("19:54"), run: (data, now) => byMe(data, (id) => confirmDelivery(data, id, now)) },
      { at: at("19:58"), run: list(sample("l-kottu")) },
      {
        at: at("19:59"),
        run: (data, now) =>
          byMe(data, (id) =>
            hostReject(data, id, "packaging", now, {
              packagingIntact: false,
              looksNormal: true,
              matchesListing: true,
              withinSafeTime: true,
            }),
          ),
      },
    ],
  },
};

/** Runs `fn` on Sunrise's rescue that Hashini has. */
function byMe(data: RescueData, fn: (id: string) => void) {
  const mine = Object.values(data.rescues).find((r) => r.donorId === SUNRISE && r.volunteerId === ME);
  if (mine) fn(mine.id);
}

/** draft → listed without offering it to anyone (so Hashini can adopt it). */
function transitionToListed(data: RescueData, id: string, now: string) {
  if (transition(data, id, "listed", now, "scenario")) data.rescues[id].listedAt = now;
}

export const SCENARIO_END = at("20:00");
export const SCENARIO_NAMES = Object.keys(SCENARIOS) as ScenarioName[];

/** Scenario history: Ruwan already confirmed handovers before the reviewer arrived. */
function handOverAsRuwan(data: RescueData, now: string) {
  for (const rescue of Object.values(data.rescues)) {
    if (rescue.donorId !== DEMO_PERSONAS.donor || rescue.status !== "matched") continue;
    const logs = handoverFor(data, rescue.id);
    if (logs.some((h) => h.kind === "checkin") && !logs.some((h) => h.kind === "donor_handover")) {
      donorConfirmHandover(data, rescue.id, { ...FULL_CHECKLIST, photo: true }, now);
    }
  }
}

export function buildScenario(name: ScenarioName, generation = 0): RescueData {
  const data = emptyData(name, generation);
  const { start, steps } = SCENARIOS[name];
  const end = new Date(SCENARIO_END).getTime();
  for (let t = new Date(start); t.getTime() <= end; t = addMinutes(t, 1)) {
    const now = t.toISOString();
    tick(data, now);
    handOverAsRuwan(data, now);
    for (const step of steps) if (new Date(step.at).getTime() === t.getTime()) step.run(data, now);
  }
  // Scenario history isn't news: start with everything read, except in scenarios
  // whose point is the latest news (e.g. the rejection, the flagged listings).
  const { unread } = SCENARIOS[name];
  const recent = end - 15 * 60_000;
  for (const n of data.notifications) n.read = !unread || new Date(n.createdAt).getTime() < recent;
  return data;
}
