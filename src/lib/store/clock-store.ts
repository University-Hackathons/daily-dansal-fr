import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DEMO_NOW } from "@/lib/data/surplus-history";

/**
 * The demo clock. Every component and engine call reads time from here
 * (getDemoNow / useDemoNow), never from Date.now(), so reviewers can jump
 * the evening forward and watch Safety Clocks run out.
 *
 * Model: demo time = baseMs + (real time since anchorMs) while running,
 * or exactly baseMs while paused. This file is the only place that reads
 * the real clock.
 */
export interface ClockState {
  /** Demo time (epoch ms) at the anchor. */
  baseMs: number;
  /** Real time (epoch ms) when baseMs was set. */
  anchorMs: number;
  running: boolean;
  /** The floating control is folded down to a small pill. */
  collapsed: boolean;
  play: () => void;
  pause: () => void;
  /** Moves demo time forward (or back) by whole minutes. */
  jump: (minutes: number) => void;
  /** Back to Friday 11 Dec 2026, 20:00, running. */
  reset: () => void;
  setCollapsed: (collapsed: boolean) => void;
  /** Re-anchors so the saved time stays current (called every ~30 s). */
  checkpoint: () => void;
}

export const CLOCK_STORAGE_KEY = "dd-clock-v1";
export const DEMO_START_MS = new Date(DEMO_NOW).getTime();

const realNow = () => Date.now();

/** Demo time in ms for a clock state, at a given real time. */
export function demoMsAt(
  state: Pick<ClockState, "baseMs" | "anchorMs" | "running">,
  realMs: number = realNow(),
): number {
  return state.running ? state.baseMs + (realMs - state.anchorMs) : state.baseMs;
}

export const useClockStore = create<ClockState>()(
  persist(
    (set, get) => {
      const current = () => demoMsAt(get());
      return {
        baseMs: DEMO_START_MS,
        anchorMs: realNow(),
        running: true,
        collapsed: true,
        play: () => {
          if (get().running) return;
          set({ running: true, anchorMs: realNow() });
        },
        pause: () => {
          if (!get().running) return;
          set({ running: false, baseMs: current(), anchorMs: realNow() });
        },
        jump: (minutes) => set({ baseMs: current() + minutes * 60_000, anchorMs: realNow() }),
        reset: () => set({ baseMs: DEMO_START_MS, anchorMs: realNow(), running: true }),
        setCollapsed: (collapsed) => set({ collapsed }),
        checkpoint: () => set({ baseMs: current(), anchorMs: realNow() }),
      };
    },
    {
      name: CLOCK_STORAGE_KEY,
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Save the demo time as it is now; time while the tab was closed doesn't count.
      partialize: (s) => ({ baseMs: demoMsAt(s), running: s.running, collapsed: s.collapsed }),
      merge: (persisted, current) => ({
        ...current,
        ...(persisted as Partial<ClockState>),
        anchorMs: realNow(),
      }),
      skipHydration: true,
    },
  ),
);

/** Current demo time, for event handlers and store actions. */
export function getDemoNow(): Date {
  return new Date(demoMsAt(useClockStore.getState()));
}
