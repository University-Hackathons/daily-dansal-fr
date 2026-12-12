import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useShallow } from "zustand/react/shallow";
import type { QuizAnswers } from "@/lib/engine/gamification";
import type { ThanksNote } from "@/lib/engine/impact";
import type { MatchResult } from "@/lib/engine/matching";
import type { TranslateVars } from "@/lib/i18n/translate";
import type { Role } from "@/lib/navigation";
import { getDemoNow } from "./clock-store";
import { useConnectionStore } from "./connection";
import * as ops from "./rescue/actions";
import type { MissionPlace } from "./rescue/actions";
import { buildScenario } from "./rescue/scenarios";
import { tick } from "./rescue/simulation";
import type { ClockTime, Weekday } from "@/lib/data/types";
import type {
  HandoverChecklist,
  HostChecks,
  VolunteerProfile,
  RejectReason,
  RescueData,
  RescueStatus,
  ScenarioName,
  SmsTemplate,
} from "./rescue/types";

export * from "./rescue/types";
export * from "./rescue/selectors";
export { ALLOWED_TRANSITIONS, FINAL_STATES, PRE_DELIVERY_STATES, canTransition, isFinal } from "./rescue/machine";
export {
  HOST_CHECK_KEYS,
  HOST_COLLECT_MINUTES,
  offerFor,
  PHONE_REPLY_MAX,
  ON_TIME_GRACE_MINUTES,
  REQUIRED_CHECKLIST,
  applyProfile,
  effectiveVolunteers,
  handoverFor,
  handoverPin,
  inQuietHours,
  quietHours,
  listingInput,
  type BroadcastInput,
  type CreateListingInput,
  type ListingFix,
  type MissionPlace,
} from "./rescue/actions";
export { SCENARIO_NAMES } from "./rescue/scenarios";
export { SIM_ACCEPT_MINUTES, SIM_HOST_CONFIRM_MINUTES, SIM_SCAN_MINUTES } from "./rescue/simulation";

type Now = Date | string;

/**
 * Every action takes an optional `now` (tests pass one); by default it uses
 * the demo clock, never the real one. Invalid moves are refused, written to
 * eventLog with ok: false, and return false / null.
 */
export interface RescueActions {
  createListing: (input: ops.CreateListingInput, now?: Now) => string | null;
  confirmListing: (rescueId: string, now?: Now) => RescueStatus | null;
  fixListing: (rescueId: string, fix: ops.ListingFix, now?: Now) => boolean;
  cancelRescue: (rescueId: string, now?: Now) => boolean;
  /** The donor confirms each "check" item (screening reason keys); the listing goes live. */
  resolveChecks: (rescueId: string, confirmed: string[], now?: Now) => boolean;
  runMatching: (rescueId: string, now?: Now) => MatchResult | null;
  offerToVolunteer: (rescueId: string, volunteerId: string, pointId: string, now?: Now) => boolean;
  acceptOffer: (rescueId: string, volunteerId: string, now?: Now) => boolean;
  declineOffer: (rescueId: string, volunteerId: string, now?: Now) => boolean;
  volunteerCheckIn: (rescueId: string, now?: Now) => boolean;
  donorConfirmHandover: (rescueId: string, checklist: HandoverChecklist, now?: Now) => boolean;
  confirmPickup: (rescueId: string, now?: Now) => boolean;
  saveVolunteerProfile: (profile: Omit<VolunteerProfile, "savedAt">, now?: Now) => boolean;
  skipVolunteerSetup: (now?: Now) => boolean;
  adoptSlot: (volunteerId: string, donorId: string, weekday: Weekday, time: ClockTime, now?: Now) => string | null;
  releaseSlot: (slotId: string, now?: Now) => boolean;
  volunteerArrive: (rescueId: string, volunteerId: string, place: MissionPlace, now?: Now) => boolean;
  volunteerScan: (rescueId: string, volunteerId: string, place: MissionPlace, code: string, now?: Now) => boolean;
  volunteerConfirmPickup: (rescueId: string, volunteerId: string, checklist: HandoverChecklist, now?: Now) => boolean;
  volunteerHandToHost: (rescueId: string, volunteerId: string, now?: Now) => boolean;
  volunteerWithdraw: (rescueId: string, volunteerId: string, now?: Now) => boolean;
  confirmDelivery: (rescueId: string, now?: Now) => boolean;
  hostConfirm: (rescueId: string, servings: number, now?: Now, checks?: HostChecks, thanks?: ThanksNote) => boolean;
  /** Show (or hide) a donor's business on the Zero-Waste Wall. */
  setWallOptIn: (donorId: string, show: boolean) => void;
  hostReject: (rescueId: string, reason: RejectReason, now?: Now, checks?: HostChecks) => boolean;
  broadcastSms: (pointId: string, input: ops.BroadcastInput, now?: Now) => string | null;
  /** A reply typed on the shared basic phone; returns the automatic answer's id. */
  phoneReply: (text: string, now?: Now) => string | null;
  /** Freeze an exam/holiday week (a Monday) for Hashini's streak: max 2 a month. */
  freezeWeek: (week: string, now?: Now) => boolean;
  /** Undo a freeze for this week or a later one. */
  unfreezeWeek: (week: string, now?: Now) => boolean;
  setStreakPublic: (show: boolean, now?: Now) => void;
  /** Safe Starter quiz: returns the ids of wrong answers ([] = passed). */
  submitQuiz: (personId: string, answers: QuizAnswers, now?: Now) => string[];
  markBadgesSeen: (personId: string, badgeIds: string[]) => void;
  escalate: (rescueId: string, now?: Now) => boolean;
  /** Escalation: "Can you collect?" → yes / not tonight; then "We have it" when the team is back. */
  hostCollect: (rescueId: string, pointId: string, now?: Now) => boolean;
  hostDeclineCollect: (rescueId: string, pointId: string, now?: Now) => boolean;
  hostCollected: (rescueId: string, pointId: string, now?: Now) => boolean;
  adoptRescue: (rescueId: string, volunteerId: string, now?: Now) => boolean;
  /** Expires rescues whose Safety Clock ran out. Returns how many. */
  expireOverdue: (now?: Now) => number;
  /** Simulated people act, then expireOverdue. Run on every demo-clock change. */
  tick: (now?: Now) => number;
  sendSms: (pointId: string, template: SmsTemplate, vars?: TranslateVars, now?: Now) => string | null;
  markAllRead: (role: Role) => void;
  /** Standing "hold a volunteer for tonight" for a donor. Null if already held. */
  holdVolunteer: (donorId: string, expectedPortions: number, now?: Now) => string | null;
  /** Back to the default "tonight" seed. */
  resetDemo: () => void;
  loadScenario: (name: ScenarioName) => void;
}

export type RescueState = RescueData & RescueActions;

export const RESCUE_STORAGE_KEY = "dd-state-v1";

const DATA_KEYS = [
  "scenario",
  "generation",
  "seq",
  "listings",
  "rescues",
  "pointsLedger",
  "notifications",
  "handoverLogs",
  "smsMessages",
  "smsPhone",
  "streakFreezes",
  "streakPublic",
  "quizPassed",
  "badgesSeen",
  "wallOptIn",
  "eventLog",
  "volunteerActivity",
  "holds",
  "volunteerProfile",
  "volunteerSetupSkipped",
  "adoptions",
  "missionProgress",
] as const satisfies readonly (keyof RescueData)[];

export function pickData(state: RescueData): RescueData {
  return Object.fromEntries(DATA_KEYS.map((k) => [k, state[k]])) as unknown as RescueData;
}

export const useRescueStore = create<RescueState>()(
  persist(
    (set, get) => {
      /** Clones the data, runs a pure action on the copy, saves it if anything changed. */
      function run<R>(fn: (draft: RescueData) => R): R {
        const before = pickData(get());
        const draft = structuredClone(before);
        const result = fn(draft);
        if (JSON.stringify(draft) !== JSON.stringify(before)) set(draft);
        return result;
      }
      const time = (now?: Now) => now ?? getDemoNow();

      return {
        ...buildScenario("tonight"),
        createListing: (input, now) => run((d) => ops.createListing(d, input, time(now))),
        confirmListing: (id, now) => run((d) => ops.confirmListing(d, id, time(now))),
        fixListing: (id, fix, now) => run((d) => ops.fixListing(d, id, fix, time(now))),
        cancelRescue: (id, now) => run((d) => ops.cancelRescue(d, id, time(now))),
        resolveChecks: (id, confirmed, now) => run((d) => ops.resolveChecks(d, id, confirmed, time(now))),
        runMatching: (id, now) => run((d) => ops.runMatching(d, id, time(now))),
        offerToVolunteer: (id, v, p, now) => run((d) => ops.offerToVolunteer(d, id, v, p, time(now))),
        acceptOffer: (id, v, now) => run((d) => ops.acceptOffer(d, id, v, time(now))),
        declineOffer: (id, v, now) => run((d) => ops.declineOffer(d, id, v, time(now))),
        volunteerCheckIn: (id, now) => run((d) => ops.volunteerCheckIn(d, id, time(now))),
        donorConfirmHandover: (id, checklist, now) =>
          run((d) => ops.donorConfirmHandover(d, id, checklist, time(now))),
        confirmPickup: (id, now) => run((d) => ops.confirmPickup(d, id, time(now))),
        saveVolunteerProfile: (profile, now) => run((d) => ops.saveVolunteerProfile(d, profile, time(now))),
        skipVolunteerSetup: (now) => run((d) => ops.skipVolunteerSetup(d, time(now))),
        adoptSlot: (volunteerId, donorId, weekday, at, now) =>
          run((d) => ops.adoptSlot(d, volunteerId, donorId, weekday, at, time(now))),
        releaseSlot: (slotId, now) => run((d) => ops.releaseSlot(d, slotId, time(now))),
        volunteerArrive: (id, v, place, now) => run((d) => ops.volunteerArrive(d, id, v, place, time(now))),
        volunteerScan: (id, v, place, code, now) => run((d) => ops.volunteerScan(d, id, v, place, code, time(now))),
        volunteerConfirmPickup: (id, v, checklist, now) =>
          run((d) => ops.volunteerConfirmPickup(d, id, v, checklist, time(now))),
        volunteerHandToHost: (id, v, now) => run((d) => ops.volunteerHandToHost(d, id, v, time(now))),
        volunteerWithdraw: (id, v, now) => run((d) => ops.volunteerWithdraw(d, id, v, time(now))),
        confirmDelivery: (id, now) => run((d) => ops.confirmDelivery(d, id, time(now))),
        hostConfirm: (id, servings, now, checks, thanks) => run((d) => ops.hostConfirm(d, id, servings, time(now), checks, thanks)),
        setWallOptIn: (donorId, show) => run((d) => ops.setWallOptIn(d, donorId, show)),
        hostReject: (id, reason, now, checks) => run((d) => ops.hostReject(d, id, reason, time(now), checks)),
        broadcastSms: (pointId, input, now) => run((d) => ops.broadcastSms(d, pointId, input, time(now))),
        phoneReply: (text, now) => run((d) => ops.phoneReply(d, text, time(now))),
        freezeWeek: (week, now) => run((d) => ops.freezeWeek(d, week, time(now))),
        unfreezeWeek: (week, now) => run((d) => ops.unfreezeWeek(d, week, time(now))),
        setStreakPublic: (show, now) => run((d) => ops.setStreakPublic(d, show, time(now))),
        submitQuiz: (personId, answers, now) => run((d) => ops.submitQuiz(d, personId, answers, time(now))),
        markBadgesSeen: (personId, badgeIds) => run((d) => ops.markBadgesSeen(d, personId, badgeIds)),
        escalate: (id, now) => run((d) => ops.escalate(d, id, time(now))),
        hostCollect: (id, point, now) => run((d) => ops.hostCollect(d, id, point, time(now))),
        hostDeclineCollect: (id, point, now) => run((d) => ops.hostDeclineCollect(d, id, point, time(now))),
        hostCollected: (id, point, now) => run((d) => ops.hostCollected(d, id, point, time(now))),
        adoptRescue: (id, v, now) => run((d) => ops.adoptRescue(d, id, v, time(now))),
        expireOverdue: (now) => run((d) => ops.expireOverdue(d, time(now))),
        tick: (now) => run((d) => tick(d, time(now))),
        sendSms: (pointId, template, vars, now) => run((d) => ops.sendSms(d, pointId, template, time(now), vars)),
        markAllRead: (role) =>
          run((d) => {
            for (const n of d.notifications) if (n.role === role) n.read = true;
          }),
        holdVolunteer: (donorId, expected, now) => run((d) => ops.holdVolunteer(d, donorId, expected, time(now))),
        resetDemo: () => set(buildScenario("tonight", get().generation + 1)),
        loadScenario: (name) => set(buildScenario(name, get().generation + 1)),
      };
    },
    {
      name: RESCUE_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => pickData(state),
      // Older saves may miss newer fields (e.g. holds): keep the defaults for those.
      merge: (persisted, current) => ({ ...current, ...(persisted as Partial<RescueData>) }),
      // Loaded after mount (DemoRuntime) so server and first client render match.
      skipHydration: true,
    },
  ),
);

/**
 * Subscribe to a selector that returns a new array/object each time
 * (e.g. donorActiveRescues) without re-render loops.
 */
export function useRescueSelector<T>(selector: (data: RescueData) => T): T {
  return useRescueStore(useShallow((state) => selector(state)));
}

/** True once the saved state has loaded (after mount). Use it to avoid a "not found" flash. */
export function useRescueHydrated(): boolean {
  const hydrated = useSyncExternalStore(
    (onChange) => useRescueStore.persist.onFinishHydration(onChange),
    () => useRescueStore.persist.hasHydrated(),
    () => false,
  );
  // "Simulate poor connection": pages show their loading state for 3 s first.
  const slowLoading = useConnectionStore((s) => s.slowLoading);
  return hydrated && !slowLoading;
}
