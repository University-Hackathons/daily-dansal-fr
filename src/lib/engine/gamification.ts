import type { BadgeDefinition, Team } from "@/lib/data/types";
import { addMinutes, slClock } from "./time";

/* ───────────────────────── Weeks ───────────────────────── */

/** Monday ("YYYY-MM-DD") of the Sri Lanka week containing `at`. */
export function weekStart(at: Date | string): string {
  const { date, weekday } = slClock(at);
  const back = (weekday + 6) % 7; // Monday = 0
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() - back);
  return d.toISOString().slice(0, 10);
}

/** Mondays of `count` weeks starting with the week of `at`. */
export function upcomingWeeks(at: Date | string, count: number): string[] {
  const first = new Date(`${weekStart(at)}T00:00:00Z`);
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(first);
    d.setUTCDate(d.getUTCDate() + 7 * i);
    return d.toISOString().slice(0, 10);
  });
}

/* ───────────────────────── Kept-promise streak ───────────────────────── */

/**
 * What happened to one accepted mission. Declining an offer is never an
 * event: saying no is always fine. Late or rejected missions don't add to
 * the streak but don't break it either.
 */
export type StreakEventKind = "on_time" | "late" | "rejected" | "no_show";

export interface StreakEvent {
  at: string;
  kind: StreakEventKind;
}

/** Exam or holiday weeks a volunteer can freeze per calendar month. */
export const FREEZES_PER_MONTH = 2;

export interface StreakResult {
  streak: number;
  /** No-shows that a frozen week forgave. */
  forgiven: number;
  /** When the streak last broke (a no-show outside a frozen week). */
  brokeAt?: string;
}

/**
 * Kept-promise streak: +1 for each on-time mission the host confirmed; a
 * no-show after accepting resets it to 0, unless that week was frozen.
 */
export function computeStreak(seed: number, events: StreakEvent[], frozenWeeks: string[]): StreakResult {
  const result: StreakResult = { streak: seed, forgiven: 0 };
  for (const e of [...events].sort((a, b) => a.at.localeCompare(b.at))) {
    if (e.kind === "on_time") result.streak += 1;
    else if (e.kind === "no_show") {
      if (frozenWeeks.includes(weekStart(e.at))) result.forgiven += 1;
      else {
        result.streak = 0;
        result.brokeAt = e.at;
      }
    }
  }
  return result;
}

/** Freezes already used in the month (by Monday) of `week`. */
export const freezesInMonth = (frozenWeeks: string[], week: string) =>
  frozenWeeks.filter((w) => w.slice(0, 7) === week.slice(0, 7)).length;

export type FreezeRefusal = "past" | "already" | "monthLimit";

/** Whether `week` (a Monday) can be frozen now: this week or later, 2 per month. */
export function canFreeze(frozenWeeks: string[], week: string, now: Date | string): FreezeRefusal | null {
  if (week < weekStart(now)) return "past";
  if (frozenWeeks.includes(week)) return "already";
  if (freezesInMonth(frozenWeeks, week) >= FREEZES_PER_MONTH) return "monthLimit";
  return null;
}

/* ───────────────────────── Badges ───────────────────────── */

/** What a person has done that badges look at (never kg, never meals counted). */
export interface BadgeStats {
  quizPassed: boolean;
  fullChecklistHandovers: number;
  earlyDeliveries: number;
  rescueDaysThisWeek: number;
}

export interface BadgeProgress {
  badge: BadgeDefinition;
  current: number;
  target: number;
  unlocked: boolean;
}

export function badgeProgress(badge: BadgeDefinition, stats: BadgeStats): BadgeProgress {
  const c = badge.criterion;
  const [current, target] =
    c.type === "quiz"
      ? [stats.quizPassed ? 1 : 0, 1]
      : c.type === "full_checklist_handovers"
        ? [stats.fullChecklistHandovers, c.count]
        : c.type === "early_deliveries"
          ? [stats.earlyDeliveries, c.count]
          : [stats.rescueDaysThisWeek, c.days];
  return { badge, current: Math.min(current, target), target, unlocked: current >= target };
}

/** Delivered with at least `minutes` left on the Safety Clock. */
export const deliveredEarly = (deliveredAt: string, safeUntil: string, minutes: number) =>
  addMinutes(deliveredAt, minutes).getTime() <= new Date(safeUntil).getTime();

/* ───────────────────────── Team league ───────────────────────── */

/** Members need this many missions in the season to count. */
export const LEAGUE_MIN_MISSIONS = 3;

export interface LeagueRow {
  team: Team;
  /** Members with LEAGUE_MIN_MISSIONS or more this season. */
  activeMembers: number;
  /** Average on-time completion rate of active members (0–1); null = not ranked yet. */
  rate: number | null;
  rank: number | null;
}

/**
 * Teams ranked by on-time completion rate per active member, so a big team
 * can't win on numbers. Members below the minimum don't count; a team with
 * no active member isn't ranked. Nobody is ranked as an individual.
 */
export function teamLeague(teams: Team[], records: Record<string, { missions: number; onTime: number }>): LeagueRow[] {
  const rows: LeagueRow[] = teams.map((team) => {
    const active = team.memberIds
      .map((id) => records[id])
      .filter((r): r is { missions: number; onTime: number } => !!r && r.missions >= LEAGUE_MIN_MISSIONS);
    const rate = active.length ? active.reduce((s, r) => s + r.onTime / r.missions, 0) / active.length : null;
    return { team, activeMembers: active.length, rate, rank: null };
  });
  rows.sort((a, b) => (b.rate ?? -1) - (a.rate ?? -1) || a.team.name.localeCompare(b.team.name));
  let rank = 0;
  for (const row of rows) if (row.rate !== null) row.rank = ++rank;
  return rows;
}

/* ───────────────────────── Safe Starter quiz ───────────────────────── */

/** Five food-safety questions (WHO Five Keys). Index of the right option. */
export const SAFETY_QUIZ = [
  { id: "roomTemp", options: ["sixHours", "twoHours", "smell"], answer: 1 },
  { id: "hands", options: ["wipe", "gloves", "soap"], answer: 2 },
  { id: "separate", options: ["separate", "sameBox", "cold"], answer: 0 },
  { id: "damaged", options: ["serveFast", "dontServe", "repack"], answer: 1 },
  { id: "keepCold", options: ["counter", "car", "fridge"], answer: 2 },
] as const;

export type QuizAnswers = Record<string, number>;

/** Ids of questions answered wrongly (or not at all). Passing needs all five right. */
export function gradeQuiz(answers: QuizAnswers): string[] {
  return SAFETY_QUIZ.filter((q) => answers[q.id] !== q.answer).map((q) => q.id);
}
