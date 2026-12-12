import { beforeEach, describe, expect, it } from "vitest";
import { SAMPLE_LISTINGS } from "@/lib/data";
import { listingInput } from "@/lib/store/rescue/actions";
import { useRescueStore } from "@/lib/store/rescue-store";
import { csvField, toCsv } from "./csv";
import { CSV_HEADER, finishTask, newSession, resultsCsv, sessionSummary, startTask, countOnTask } from "./session";
import { susScore, emptySus } from "./sus";
import { DEMO_STEPS, placeCard } from "./guided-demo";
import { TASKS, baselineOf, isWrongPage, tasksFor, type TaskContext } from "./tasks";

const at = (hhmm: string) => `2026-12-11T${hhmm}:00+05:30`;
const store = () => useRescueStore.getState();
const task = (scenario: string, id: string) => TASKS.find((t) => t.scenario === scenario && t.id === id)!;
const ctx = (baseline: TaskContext["baseline"], pathname = "/donor", outbox: TaskContext["outbox"] = []): TaskContext => ({
  data: store(),
  pathname,
  baseline,
  outbox,
});

beforeEach(() => {
  localStorage.clear();
  store().loadScenario("happy_path");
});

describe("scenario 1 tasks are detected from the store", () => {
  it("T1 → T5 on one donation", () => {
    let base = baselineOf(store());
    expect(task("normal", "T1").done(ctx(base))).toBe(false);
    const id = store().createListing(listingInput(SAMPLE_LISTINGS[0], { cookedAt: at("19:50") }), at("20:01"))!;
    store().confirmListing(id, at("20:01"));
    expect(task("normal", "T1").done(ctx(base))).toBe(true);

    base = baselineOf(store());
    expect(task("normal", "T2").done(ctx(base))).toBe(false);
    store().acceptOffer(id, "v-hashini", at("20:02"));
    expect(task("normal", "T2").done(ctx(base))).toBe(true);

    base = baselineOf(store());
    store().volunteerCheckIn(id, at("20:10"));
    store().confirmPickup(id, at("20:11"));
    expect(task("normal", "T3").done(ctx(base))).toBe(false);
    store().confirmDelivery(id, at("20:25"));
    expect(task("normal", "T3").done(ctx(base))).toBe(true);

    base = baselineOf(store());
    expect(task("normal", "T4").done(ctx(base))).toBe(false);
    store().hostConfirm(id, 20, at("20:30"));
    expect(task("normal", "T4").done(ctx(base))).toBe(true);

    expect(task("normal", "T5").done(ctx(base, "/donor/impact"))).toBe(false);
    expect(task("normal", "T5").done(ctx(base, `/donor/impact/${id}`))).toBe(true);
  });

  it("already-done work before the task started doesn't count", () => {
    // Tharindu's 19:40 buns are already delivered: T3 is about Hashini's own delivery.
    expect(task("normal", "T3").done(ctx(baselineOf(store())))).toBe(false);
  });
});

describe("exception tasks", () => {
  it("unsafe_listing: open the blocked listing, then get the check listing live", () => {
    store().loadScenario("unsafe_listing");
    const base = baselineOf(store());
    const flagged = Object.values(store().rescues).filter((r) => r.status === "flagged");
    const block = flagged.find((r) => r.screening?.level === "block")!;
    const check = flagged.find((r) => r.screening?.level === "check")!;
    expect(task("unsafe_listing", "E1").done(ctx(base, `/donor/rescue/${check.id}`))).toBe(false);
    expect(task("unsafe_listing", "E1").done(ctx(base, `/donor/rescue/${block.id}`))).toBe(true);
    expect(task("unsafe_listing", "E2").done(ctx(base))).toBe(false);
    store().resolveChecks(check.id, check.screening!.reasons.map((r) => r.key), at("20:01"));
    expect(task("unsafe_listing", "E2").done(ctx(base))).toBe(true);
  });

  it("no_volunteer: widen the search, then the host collects", () => {
    store().loadScenario("no_volunteer");
    const base = baselineOf(store());
    const big = Object.values(store().rescues).find((r) => r.status === "no_volunteer")!;
    expect(task("no_volunteer", "E1").done(ctx(base, `/donor/rescue/${big.id}`))).toBe(true);
    expect(task("no_volunteer", "E2").done(ctx(base))).toBe(false);
    store().escalate(big.id, at("20:01"));
    expect(task("no_volunteer", "E2").done(ctx(base))).toBe(true);
    expect(task("no_volunteer", "E3").done(ctx(base))).toBe(false);
    store().hostCollect(big.id, "p-st-annes", at("20:02"));
    expect(task("no_volunteer", "E3").done(ctx(base))).toBe(true);
  });

  it("offline_volunteer: queued accept, then synced", () => {
    store().loadScenario("offline_volunteer");
    const base = baselineOf(store());
    const offer = Object.values(store().rescues).find((r) => r.offer?.volunteerId === "v-hashini")!;
    const queued = [{ kind: "accept", rescueId: offer.id }];
    expect(task("offline_volunteer", "E1").done(ctx(base, "/volunteer", queued))).toBe(true);
    store().acceptOffer(offer.id, "v-hashini", at("20:01"));
    expect(task("offline_volunteer", "E2").done(ctx(base, "/volunteer", queued))).toBe(false);
    expect(task("offline_volunteer", "E2").done(ctx(base, "/volunteer", []))).toBe(true);
  });
});

describe("wrong-page visits", () => {
  it("counts pages outside the task's role, never the landing, test or sign-in pages", () => {
    const t1 = task("normal", "T1");
    expect(isWrongPage(t1, "/donor/new")).toBe(false);
    expect(isWrongPage(t1, "/volunteer")).toBe(true);
    expect(isWrongPage(t1, "/donorx")).toBe(true);
    expect(isWrongPage(t1, "/")).toBe(false);
    expect(isWrongPage(t1, "/test")).toBe(false);
    expect(isWrongPage(t1, "/auth/register")).toBe(false);
  });
});

describe("session log", () => {
  const setup = { participant: " p01 ", role: "donor", device: "phone", exception: "no_volunteer" } as const;

  it("logs start, end, outcome, errors and stuck presses per task, then moves through the phases", () => {
    let s = newSession(setup, "s-1", 0);
    expect(s.participant).toBe("P01");
    expect(s.tasks.map((t) => t.taskId)).toEqual(["T1", "T2", "T3", "T4", "T5", "E1", "E2", "E3"]);
    s = countOnTask(s, "stuck"); // not started: ignored
    s = startTask(s, {}, 1000);
    s = countOnTask(countOnTask(s, "stuck"), "wrongPages");
    s = countOnTask(s, "invalidSubmits");
    s = finishTask(s, "auto", 61_000);
    expect(s.tasks[0]).toMatchObject({ startedAt: 1000, endedAt: 61_000, completed: true, outcome: "auto", stuck: 1, wrongPages: 1, invalidSubmits: 1 });
    for (let i = 1; i < 5; i++) s = finishTask(startTask(s, {}, i * 100_000), i === 3 ? "skipped" : "self", i * 100_000 + 5000);
    expect(s.phase).toBe("intro2");
    expect(s.tasks[3].completed).toBe(false);
    for (let i = 5; i < 8; i++) s = finishTask(startTask(s, {}, 0), "auto", 1000);
    expect(s.phase).toBe("feedback");
    expect(sessionSummary(s)).toMatchObject({ completed: 7, total: 8, stuck: 1, errors: 2 });
  });

  it("exports one CSV row per task with the session's answers", () => {
    let s = newSession(setup, "s-1", 0);
    s = finishTask(startTask(s, {}, Date.UTC(2026, 11, 11, 14, 30)), "auto", Date.UTC(2026, 11, 11, 14, 31, 30));
    s = { ...s, feedback: { ease: 4, confusing: 'The "Why?" panel, at first', liked: "Clock" }, sus: [5, 1, 5, 1, 5, 1, 5, 1, 5, 1] };
    const lines = resultsCsv([s]).trim().split("\r\n");
    expect(lines[0]).toBe(CSV_HEADER.join(","));
    expect(lines).toHaveLength(1 + 8);
    expect(lines[1]).toBe(
      's-1,P01,donor,phone,normal,T1,2026-12-11T14:30:00.000Z,2026-12-11T14:31:30.000Z,90,y,auto,0,0,0,4,100,"The ""Why?"" panel, at first",Clock',
    );
    expect(lines[8]).toContain(",E3,,,,n,not_reached,");
  });
});

describe("SUS and CSV helpers", () => {
  it("scores the System Usability Scale 0–100", () => {
    expect(susScore(emptySus())).toBeNull();
    expect(susScore([5, 1, 5, 1, 5, 1, 5, 1, 5, 1])).toBe(100);
    expect(susScore([1, 5, 1, 5, 1, 5, 1, 5, 1, 5])).toBe(0);
    expect(susScore([3, 3, 3, 3, 3, 3, 3, 3, 3, 3])).toBe(50);
    expect(susScore([4, 2, 4, 2, 4, 2, 4, 2, 4, 2])).toBe(75);
  });

  it("quotes CSV fields only when needed", () => {
    expect(csvField("plain")).toBe("plain");
    expect(csvField("a,b")).toBe('"a,b"');
    expect(csvField('say "hi"')).toBe('"say ""hi"""');
    expect(csvField("line\nbreak")).toBe('"line\nbreak"');
    expect(csvField(true)).toBe("y");
    expect(csvField(undefined)).toBe("");
    expect(toCsv(["a"], [[1]])).toBe("a\r\n1\r\n");
  });

  it("every scenario has tasks", () => {
    for (const s of ["normal", "unsafe_listing", "no_volunteer", "offline_volunteer"] as const) {
      expect(tasksFor(s).length).toBeGreaterThan(0);
    }
  });
});

describe("coach card placement", () => {
  const vp = { width: 1440, height: 900, top: 32 };
  const card = { width: 352, height: 200 };
  const box = (top: number, bottom: number, left: number, right: number) => ({ top, bottom, left, right });
  it("goes under the element when it fits, else over it", () => {
    expect(placeCard(box(100, 300, 200, 600), card, vp)).toEqual({ top: 312, left: 200, placement: "below" });
    expect(placeCard(box(500, 800, 200, 600), card, vp)).toEqual({ top: 288, left: 200, placement: "above" });
  });
  it("sits beside a tall element (right, then left), and centres with no element", () => {
    expect(placeCard(box(100, 850, 200, 900), card, vp)).toEqual({ top: 100, left: 912, placement: "right" });
    expect(placeCard(box(100, 850, 900, 1420), card, vp)).toEqual({ top: 100, left: 536, placement: "left" });
    expect(placeCard(box(40, 880, 0, 1440), card, vp).placement).toBe("centre");
    expect(placeCard(null, card, vp).placement).toBe("centre");
  });
  it("stays on screen at the right edge", () => {
    expect(placeCard(box(100, 300, 1300, 1400), card, vp).left).toBe(1440 - 352 - 16);
  });
  it("every demo step has a page", () => {
    expect(DEMO_STEPS.every((s) => s.href.startsWith("/"))).toBe(true);
    expect(DEMO_STEPS.filter((s) => s.prepare).map((s) => s.prepare)).toEqual(["list", "accept", "deliver", "confirm"]);
  });
});
