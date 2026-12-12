// Synthetic data for prototype — not real people
import { addMinutes } from "@/lib/engine/time";
import { DEMO_PERSONAS, SAMPLE_LISTINGS } from "@/lib/data";
import {
  confirmListing,
  createListing,
  donorConfirmHandover,
  handoverFor,
  listingInput,
  initialPhone,
  sendSms,
  type CreateListingInput,
} from "./actions";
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

/**
 * Each scenario is played through the real actions minute by minute from
 * its start until 20:00, so the result is exactly what the rules produce.
 */
const SCENARIOS: Record<ScenarioName, { start: string; steps: Step[] }> = {
  /**
   * Friday evening in progress:
   * - 18:30 St. Anne's texts the shared phone that it's open tonight;
   * - 19:05 Lagoon View's rice → Sanduni → Sri Bodhi Vihara (all simulated, confirmed);
   * - 19:40 Sunrise Bakery's buns → Tharindu → St. Anne's (delivered, waiting for the host);
   * - 19:58 Galle Road kottu → offered to Hashini (waiting for her answer).
   */
  tonight: {
    start: at("18:30"),
    steps: [
      { at: at("18:30"), run: (data, now) => void sendSms(data, "p-st-annes", "openTonight", now) },
      { at: at("19:05"), run: list(sample("l-rice")) },
      { at: at("19:40"), run: list(sample("l-buns", { cookedAt: at("19:10") })) },
      { at: at("19:58"), run: list(sample("l-kottu")) },
    ],
  },
  empty: { start: at("20:00"), steps: [] },
  /**
   * Sunrise buns cooked at 18:25 (safe until 20:25), listed at 19:55: nobody
   * can arrive 15 minutes before the limit → no volunteer; expires at 20:25.
   */
  nearExpiry: {
    start: at("19:55"),
    steps: [{ at: at("19:55"), run: list(sample("l-buns", { cookedAt: at("18:25") })) }],
  },
  /** Sunrise lists 120 buns, more than any vehicle tonight can carry → no volunteer. */
  noVolunteer: {
    start: at("19:58"),
    steps: [{ at: at("19:58"), run: list(sample("l-buns", { portions: 120, cookedAt: at("19:45") })) }],
  },
};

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
  // Scenario history isn't news: start with everything read.
  for (const n of data.notifications) n.read = true;
  return data;
}
