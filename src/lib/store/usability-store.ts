import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { SusAnswers } from "@/lib/usability/sus";
import {
  countOnTask,
  finishTask,
  newSession,
  startTask,
  type SessionFeedback,
  type SessionSetup,
  type TaskLog,
  type TestSession,
} from "@/lib/usability/session";
import type { Baseline } from "@/lib/usability/tasks";

export const USABILITY_STORAGE_KEY = "dd-usability-v1";

interface UsabilityState {
  /** Every session on this device (real test data: codes only, no names). */
  sessions: TestSession[];
  activeId: string | null;
  createSession: (setup: SessionSetup) => string;
  beginScenario: () => void;
  startTask: (baseline: Baseline) => void;
  finishTask: (outcome: NonNullable<TaskLog["outcome"]>) => void;
  count: (field: "invalidSubmits" | "wrongPages" | "stuck") => void;
  submitFeedback: (feedback: SessionFeedback, sus?: SusAnswers) => void;
  /** Stops the panel; whatever was logged stays in the results. */
  endSession: () => void;
  clearResults: () => void;
}

const updateActive = (s: UsabilityState, fn: (session: TestSession) => TestSession) => ({
  sessions: s.sessions.map((x) => (x.id === s.activeId ? fn(x) : x)),
});

export const useUsabilityStore = create<UsabilityState>()(
  persist(
    (set) => ({
      sessions: [],
      activeId: null,
      createSession: (setup) => {
        const id = `s-${Date.now().toString(36)}`;
        set((s) => ({ sessions: [...s.sessions, newSession(setup, id, Date.now())], activeId: id }));
        return id;
      },
      beginScenario: () => set((s) => updateActive(s, (x) => ({ ...x, phase: "running" }))),
      startTask: (baseline) => set((s) => updateActive(s, (x) => startTask(x, baseline, Date.now()))),
      finishTask: (outcome) => set((s) => updateActive(s, (x) => finishTask(x, outcome, Date.now()))),
      count: (field) => set((s) => updateActive(s, (x) => countOnTask(x, field))),
      submitFeedback: (feedback, sus) =>
        set((s) => updateActive(s, (x) => ({ ...x, feedback, sus, phase: "done", finishedAt: Date.now() }))),
      endSession: () => set({ activeId: null }),
      clearResults: () => set({ sessions: [], activeId: null }),
    }),
    {
      name: USABILITY_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ sessions, activeId }) => ({ sessions, activeId }),
      // Rehydrated after mount by <TestRuntime>, so server and first client render match.
      skipHydration: true,
    },
  ),
);

export const activeSession = (s: Pick<UsabilityState, "sessions" | "activeId">) =>
  s.sessions.find((x) => x.id === s.activeId) ?? null;
