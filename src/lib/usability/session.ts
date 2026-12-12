import { susScore, type SusAnswers } from "./sus";
import { toCsv } from "./csv";
import {
  tasksFor,
  type Baseline,
  type DeviceType,
  type ExceptionScenario,
  type TestScenarioId,
  type TesterRole,
} from "./tasks";

/** One task as the participant did it. Times are real time (epoch ms), not demo time. */
export interface TaskLog {
  taskId: string;
  scenario: TestScenarioId;
  startedAt?: number;
  endedAt?: number;
  completed: boolean;
  /** auto: the app saw it happen · self: the participant pressed Done · skipped: gave up. */
  outcome?: "auto" | "self" | "skipped";
  invalidSubmits: number;
  wrongPages: number;
  stuck: number;
  baseline?: Baseline;
}

export interface SessionSetup {
  /** e.g. "P01". Never a name. */
  participant: string;
  role: TesterRole;
  device: DeviceType;
  exception: ExceptionScenario;
}

export interface SessionFeedback {
  ease: number;
  confusing: string;
  liked: string;
}

export type SessionPhase = "intro1" | "running" | "intro2" | "feedback" | "done";

export interface TestSession extends SessionSetup {
  id: string;
  createdAt: number;
  phase: SessionPhase;
  /** Index into tasks of the task on screen. */
  current: number;
  tasks: TaskLog[];
  feedback?: SessionFeedback;
  sus?: SusAnswers;
  finishedAt?: number;
}

const blankLog = (taskId: string, scenario: TestScenarioId): TaskLog => ({
  taskId,
  scenario,
  completed: false,
  invalidSubmits: 0,
  wrongPages: 0,
  stuck: 0,
});

export function newSession(setup: SessionSetup, id: string, now: number): TestSession {
  return {
    ...setup,
    participant: setup.participant.trim().toUpperCase(),
    id,
    createdAt: now,
    phase: "intro1",
    current: 0,
    tasks: [...tasksFor("normal"), ...tasksFor(setup.exception)].map((t) => blankLog(t.id, t.scenario)),
  };
}

export const currentTask = (s: TestSession): TaskLog | undefined => s.tasks[s.current];

export function startTask(s: TestSession, baseline: Baseline, now: number): TestSession {
  const task = currentTask(s);
  if (!task || task.startedAt !== undefined) return s;
  return withTask(s, { ...task, startedAt: now, baseline }, { phase: "running" });
}

/** Ends the current task and moves on: next task, scenario 2's intro, or the feedback form. */
export function finishTask(s: TestSession, outcome: NonNullable<TaskLog["outcome"]>, now: number): TestSession {
  const task = currentTask(s);
  if (!task) return s;
  const ended: TaskLog = {
    ...task,
    startedAt: task.startedAt ?? now,
    endedAt: now,
    completed: outcome !== "skipped",
    outcome,
    baseline: undefined,
  };
  const tasks = s.tasks.map((t, i) => (i === s.current ? ended : t));
  const next = tasks[s.current + 1];
  const phase: SessionPhase = !next ? "feedback" : next.scenario !== task.scenario ? "intro2" : "running";
  return { ...s, tasks, current: s.current + 1, phase };
}

export function countOnTask(s: TestSession, field: "invalidSubmits" | "wrongPages" | "stuck"): TestSession {
  const task = currentTask(s);
  if (!task || task.startedAt === undefined) return s;
  return withTask(s, { ...task, [field]: task[field] + 1 });
}

function withTask(s: TestSession, task: TaskLog, extra: Partial<TestSession> = {}): TestSession {
  return { ...s, ...extra, tasks: s.tasks.map((t, i) => (i === s.current ? task : t)) };
}

export const taskDurationMs = (t: TaskLog) =>
  t.startedAt !== undefined && t.endedAt !== undefined ? t.endedAt - t.startedAt : null;

export function sessionSummary(s: TestSession) {
  const done = s.tasks.filter((t) => t.endedAt !== undefined);
  return {
    completed: s.tasks.filter((t) => t.completed).length,
    total: s.tasks.length,
    totalMs: done.reduce((acc, t) => acc + (taskDurationMs(t) ?? 0), 0),
    stuck: s.tasks.reduce((acc, t) => acc + t.stuck, 0),
    errors: s.tasks.reduce((acc, t) => acc + t.invalidSubmits + t.wrongPages, 0),
    sus: s.sus ? susScore(s.sus) : null,
  };
}

export const CSV_HEADER = [
  "session_id",
  "participant",
  "tester_role",
  "device",
  "scenario",
  "task",
  "started_at",
  "ended_at",
  "duration_s",
  "completed",
  "outcome",
  "invalid_submits",
  "wrong_pages",
  "stuck_presses",
  "ease_1_5",
  "sus_score",
  "confusing",
  "liked",
];

const iso = (ms?: number) => (ms === undefined ? "" : new Date(ms).toISOString());

/** One row per task, with the session's answers repeated on each row. */
export function resultsCsv(sessions: TestSession[]): string {
  const rows = sessions.flatMap((s) => {
    const sus = s.sus ? susScore(s.sus) : null;
    return s.tasks.map((t) => {
      const ms = taskDurationMs(t);
      return [
        s.id,
        s.participant,
        s.role,
        s.device,
        t.scenario,
        t.taskId,
        iso(t.startedAt),
        iso(t.endedAt),
        ms === null ? "" : Math.round(ms / 100) / 10,
        t.completed,
        t.outcome ?? "not_reached",
        t.invalidSubmits,
        t.wrongPages,
        t.stuck,
        s.feedback?.ease ?? "",
        sus ?? "",
        s.feedback?.confusing ?? "",
        s.feedback?.liked ?? "",
      ];
    });
  });
  return toCsv(CSV_HEADER, rows);
}
