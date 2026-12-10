import { describe, expect, it } from "vitest";
import { BADGES, TEAMS } from "@/lib/data";
import {
  FREEZES_PER_MONTH,
  LEAGUE_MIN_MISSIONS,
  SAFETY_QUIZ,
  badgeProgress,
  canFreeze,
  computeStreak,
  deliveredEarly,
  gradeQuiz,
  teamLeague,
  upcomingWeeks,
  weekStart,
  type StreakEvent,
} from "./gamification";

const at = (date: string, hhmm = "20:00") => `${date}T${hhmm}:00+05:30`;
const ev = (date: string, kind: StreakEvent["kind"]): StreakEvent => ({ at: at(date), kind });

describe("weeks", () => {
  it("starts on Monday in Sri Lanka time", () => {
    expect(weekStart(at("2026-12-11"))).toBe("2026-12-07"); // Friday
    expect(weekStart(at("2026-12-13", "23:30"))).toBe("2026-12-07"); // Sunday night
    expect(weekStart(at("2026-12-14", "00:10"))).toBe("2026-12-14"); // Monday just after midnight
    expect(upcomingWeeks(at("2026-12-11"), 3)).toEqual(["2026-12-07", "2026-12-14", "2026-12-21"]);
  });
});

describe("kept-promise streak", () => {
  it("adds 1 per on-time confirmed mission", () => {
    expect(computeStreak(4, [ev("2026-12-11", "on_time"), ev("2026-12-12", "on_time")], []).streak).toBe(6);
  });

  it("late or rejected missions neither add nor break", () => {
    expect(computeStreak(4, [ev("2026-12-11", "late"), ev("2026-12-12", "rejected")], []).streak).toBe(4);
  });

  it("a no-show breaks it, then it builds again", () => {
    const r = computeStreak(4, [ev("2026-12-09", "on_time"), ev("2026-12-10", "no_show"), ev("2026-12-11", "on_time")], []);
    expect(r.streak).toBe(1);
    expect(r.brokeAt).toBe(at("2026-12-10"));
  });

  it("orders events by time, whatever order they come in", () => {
    expect(computeStreak(0, [ev("2026-12-11", "on_time"), ev("2026-12-10", "no_show")], []).streak).toBe(1);
  });

  it("a frozen week forgives a no-show", () => {
    const r = computeStreak(4, [ev("2026-12-10", "no_show")], ["2026-12-07"]);
    expect(r).toMatchObject({ streak: 4, forgiven: 1 });
    expect(r.brokeAt).toBeUndefined();
  });

  it("declines are never events, so they can't break it", () => {
    expect(computeStreak(4, [], []).streak).toBe(4);
  });
});

describe("freezes", () => {
  const now = at("2026-12-11");
  it("allows this week and later, at most 2 per month", () => {
    expect(canFreeze([], "2026-12-07", now)).toBeNull();
    expect(canFreeze([], "2026-11-30", now)).toBe("past");
    expect(canFreeze(["2026-12-14"], "2026-12-14", now)).toBe("already");
    expect(FREEZES_PER_MONTH).toBe(2);
    expect(canFreeze(["2026-12-07", "2026-12-14"], "2026-12-21", now)).toBe("monthLimit");
    expect(canFreeze(["2026-12-07", "2026-12-14"], "2027-01-04", now)).toBeNull();
  });
});

describe("badges", () => {
  const byId = (id: string) => BADGES.find((b) => b.id === id)!;
  const stats = { quizPassed: false, fullChecklistHandovers: 4, earlyDeliveries: 5, rescueDaysThisWeek: 4 };

  it("shows progress like 4/5 and unlocks at the target", () => {
    expect(badgeProgress(byId("cold-chain-keeper"), stats)).toMatchObject({ current: 4, target: 5, unlocked: false });
    expect(badgeProgress(byId("clock-beater"), stats)).toMatchObject({ current: 5, target: 5, unlocked: true });
    expect(badgeProgress(byId("zero-waste-week"), { ...stats, rescueDaysThisWeek: 5 }).unlocked).toBe(true);
    expect(badgeProgress(byId("safe-starter"), stats).unlocked).toBe(false);
    expect(badgeProgress(byId("safe-starter"), { ...stats, quizPassed: true }).unlocked).toBe(true);
  });

  it("caps shown progress at the target", () => {
    expect(badgeProgress(byId("cold-chain-keeper"), { ...stats, fullChecklistHandovers: 9 }).current).toBe(5);
  });

  it("never rewards volume and never involves recipients", () => {
    for (const b of BADGES) {
      expect(JSON.stringify(b)).not.toMatch(/kg|weight|meals|people|recipient/i);
      expect(b.roles.every((r) => r === "donor" || r === "volunteer")).toBe(true);
    }
  });

  it("Clock Beater needs 30+ minutes left on the Safety Clock", () => {
    expect(deliveredEarly(at("2026-12-11", "20:30"), at("2026-12-11", "21:00"), 30)).toBe(true);
    expect(deliveredEarly(at("2026-12-11", "20:31"), at("2026-12-11", "21:00"), 30)).toBe(false);
  });
});

describe("team league", () => {
  it("ranks by on-time rate per active member; members under the minimum don't count", () => {
    const rows = teamLeague(TEAMS, {
      "v-hashini": { missions: 5, onTime: 5 },
      "v-nuwan": { missions: 8, onTime: 6 },
      "v-ayesha": { missions: LEAGUE_MIN_MISSIONS - 1, onTime: 0 },
      "v-kasun": { missions: 4, onTime: 4 },
      "v-tharindu": { missions: 2, onTime: 2 },
    });
    expect(rows.map((r) => [r.team.id, r.rank])).toEqual([
      ["t-fit-uom", 1],
      ["t-rotaract-uom", 2],
      ["t-sunrise-staff", null],
    ]);
    expect(rows[1]).toMatchObject({ activeMembers: 2, rate: (1 + 0.75) / 2 });
    expect(rows[2].rate).toBeNull();
  });

  it("a big team doesn't win on size", () => {
    const big = { id: "big", name: "Big", memberIds: ["a", "b", "c", "d"] };
    const small = { id: "small", name: "Small", memberIds: ["e"] };
    const rec = { missions: 10, onTime: 8 };
    const rows = teamLeague([big, small], { a: rec, b: rec, c: rec, d: rec, e: { missions: 3, onTime: 3 } });
    expect(rows[0].team.id).toBe("small");
  });
});

describe("Safe Starter quiz", () => {
  it("passes only with all five right", () => {
    const right = Object.fromEntries(SAFETY_QUIZ.map((q) => [q.id, q.answer]));
    expect(gradeQuiz(right)).toEqual([]);
    expect(gradeQuiz({ ...right, roomTemp: 0 })).toEqual(["roomTemp"]);
    expect(gradeQuiz({})).toHaveLength(5);
  });

  it("doesn't always put the right answer first", () => {
    expect(new Set(SAFETY_QUIZ.map((q) => q.answer)).size).toBeGreaterThan(1);
  });
});
