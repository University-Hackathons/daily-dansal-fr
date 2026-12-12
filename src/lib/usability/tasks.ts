import { DEMO_PERSONAS } from "@/lib/data";
import type { RescueData, RescueStatus } from "@/lib/store/rescue/types";

/**
 * Usability-test scripts (round 2, scenario 1 + one exception scenario).
 * Each task can tell, from the store and the current page, whether the
 * participant has done it, so the moderator doesn't have to judge.
 */

export const TESTER_ROLES = ["donor", "volunteer", "host", "public"] as const;
export type TesterRole = (typeof TESTER_ROLES)[number];

export const DEVICE_TYPES = ["phone", "tablet", "laptop"] as const;
export type DeviceType = (typeof DEVICE_TYPES)[number];

export const EXCEPTION_SCENARIOS = ["unsafe_listing", "no_volunteer", "offline_volunteer"] as const;
export type ExceptionScenario = (typeof EXCEPTION_SCENARIOS)[number];

export type TestScenarioId = "normal" | ExceptionScenario;

/** What a task looked like when it started: each rescue's status and volunteer. */
export type Baseline = Record<string, { status: RescueStatus; volunteerId?: string }>;

export interface TaskContext {
  data: Pick<RescueData, "rescues" | "listings">;
  pathname: string;
  baseline: Baseline;
  /** Actions waiting in the offline outbox. */
  outbox: { kind: string; rescueId: string }[];
}

export interface TaskDef {
  /** "T1"… for scenario 1, "E1"… for the exception scenario. */
  id: string;
  scenario: TestScenarioId;
  /** Where "Start task" takes the participant. */
  startHref: string;
  /** Pages that belong to this task; anything else counts as a wrong-page visit. */
  paths: string[];
  done: (ctx: TaskContext) => boolean;
}

const ME = DEMO_PERSONAS.volunteer;
const DONOR = DEMO_PERSONAS.donor;
const HOST = DEMO_PERSONAS.host;
const rescues = (ctx: TaskContext) => Object.values(ctx.data.rescues);
const was = (ctx: TaskContext, id: string) => ctx.baseline[id];
const DELIVERED: RescueStatus[] = ["delivered", "confirmed"];
const MATCHED_OR_LATER: RescueStatus[] = ["matched", "picked_up", "delivered", "confirmed"];

/** The rescue page of the listing a donor-side scenario is about (by safety level). */
const onRescuePage = (ctx: TaskContext, pick: (r: RescueData["rescues"][string]) => boolean) =>
  rescues(ctx).some((r) => pick(r) && ctx.pathname === `/donor/rescue/${r.id}`);

export const TASKS: TaskDef[] = [
  {
    id: "T1",
    scenario: "normal",
    startHref: "/donor",
    paths: ["/donor"],
    // A new Sunrise listing that went live (or was matched straight away).
    done: (ctx) =>
      rescues(ctx).some((r) => !was(ctx, r.id) && r.donorId === DONOR && r.status !== "draft" && r.status !== "cancelled"),
  },
  {
    id: "T2",
    scenario: "normal",
    startHref: "/volunteer",
    paths: ["/volunteer"],
    done: (ctx) =>
      rescues(ctx).some(
        (r) => r.volunteerId === ME && MATCHED_OR_LATER.includes(r.status) && was(ctx, r.id)?.volunteerId !== ME,
      ),
  },
  {
    id: "T3",
    scenario: "normal",
    startHref: "/volunteer/active",
    paths: ["/volunteer"],
    done: (ctx) =>
      rescues(ctx).some(
        (r) => r.volunteerId === ME && DELIVERED.includes(r.status) && !DELIVERED.includes(was(ctx, r.id)?.status ?? "draft"),
      ),
  },
  {
    id: "T4",
    scenario: "normal",
    startHref: "/host",
    paths: ["/host"],
    done: (ctx) =>
      rescues(ctx).some((r) => r.pointId === HOST && r.status === "confirmed" && was(ctx, r.id)?.status !== "confirmed"),
  },
  {
    id: "T5",
    scenario: "normal",
    startHref: "/donor",
    paths: ["/donor"],
    done: (ctx) => /^\/donor\/impact\/[^/]+$/.test(ctx.pathname),
  },

  // Unsafe listing: understand the block, then get the "check" listing live.
  {
    id: "E1",
    scenario: "unsafe_listing",
    startHref: "/donor",
    paths: ["/donor"],
    done: (ctx) => onRescuePage(ctx, (r) => r.status === "flagged" && r.screening?.level === "block"),
  },
  {
    id: "E2",
    scenario: "unsafe_listing",
    startHref: "/donor",
    paths: ["/donor"],
    done: (ctx) =>
      rescues(ctx).some((r) => was(ctx, r.id)?.status === "flagged" && r.screening?.level === "check" && r.status !== "flagged" && r.status !== "cancelled"),
  },

  // No volunteer: find the stuck listing, widen the search, then collect it as the host.
  {
    id: "E1",
    scenario: "no_volunteer",
    startHref: "/donor",
    paths: ["/donor"],
    done: (ctx) => onRescuePage(ctx, (r) => r.status === "no_volunteer" || r.status === "escalated"),
  },
  {
    id: "E2",
    scenario: "no_volunteer",
    startHref: "/donor",
    paths: ["/donor"],
    done: (ctx) => rescues(ctx).some((r) => r.status === "escalated" && was(ctx, r.id)?.status === "no_volunteer"),
  },
  {
    id: "E3",
    scenario: "no_volunteer",
    startHref: "/host",
    paths: ["/host"],
    done: (ctx) => rescues(ctx).some((r) => r.collector === "host" && r.pointId === HOST),
  },

  // Offline volunteer: accept with no data, then get it sent.
  {
    id: "E1",
    scenario: "offline_volunteer",
    startHref: "/volunteer",
    paths: ["/volunteer"],
    done: (ctx) => ctx.outbox.some((o) => o.kind === "accept"),
  },
  {
    id: "E2",
    scenario: "offline_volunteer",
    startHref: "/volunteer",
    paths: ["/volunteer"],
    done: (ctx) =>
      ctx.outbox.length === 0 &&
      rescues(ctx).some((r) => r.volunteerId === ME && MATCHED_OR_LATER.includes(r.status) && was(ctx, r.id)?.volunteerId !== ME),
  },
];

export const tasksFor = (scenario: TestScenarioId) => TASKS.filter((t) => t.scenario === scenario);

/** Settings, the test pages and the landing page never count as wrong pages. */
const ALWAYS_OK = ["/test", "/auth"];

export function isWrongPage(task: TaskDef, pathname: string): boolean {
  if (pathname === "/") return false;
  if (ALWAYS_OK.some((p) => pathname === p || pathname.startsWith(`${p}/`))) return false;
  return !task.paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

export function baselineOf(data: Pick<RescueData, "rescues">): Baseline {
  return Object.fromEntries(
    Object.values(data.rescues).map((r) => [r.id, { status: r.status, volunteerId: r.volunteerId }]),
  );
}
