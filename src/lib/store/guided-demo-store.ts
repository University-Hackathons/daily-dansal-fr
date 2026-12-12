import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DEMO_PERSONAS, SAMPLE_LISTINGS } from "@/lib/data";
import { addMinutes } from "@/lib/engine/time";
import { DEMO_STEPS, type DemoPrepare } from "@/lib/usability/guided-demo";
import { getDemoNow, useClockStore } from "./clock-store";
import { loadDemoScenario } from "./demo-scenarios";
import { listingInput, useRescueStore } from "./rescue-store";

interface GuidedDemoState {
  active: boolean;
  step: number;
  /** The donation the demo follows. */
  rescueId: string | null;
  /** Highest step whose set-up has run, so Back never repeats it. */
  prepared: number;
  start: () => void;
  next: () => void;
  back: () => void;
  stop: () => void;
}

/** Moves the paused demo clock on, then returns the new demo time. */
function advance(minutes: number) {
  useClockStore.getState().jump(minutes);
  return getDemoNow();
}

/** What has to be true before a step is shown, done with the real store actions. */
function prepare(kind: DemoPrepare, rescueId: string | null): string | null {
  const store = useRescueStore.getState();
  const me = DEMO_PERSONAS.volunteer;
  switch (kind) {
    case "list": {
      const now = advance(1);
      const buns = SAMPLE_LISTINGS.find((l) => l.id === "l-buns")!;
      const id = store.createListing(listingInput(buns, { cookedAt: addMinutes(now, -10).toISOString() }), now);
      if (id) store.confirmListing(id, now);
      return id;
    }
    case "accept":
      if (rescueId) store.acceptOffer(rescueId, me, advance(2));
      return rescueId;
    case "deliver":
      if (rescueId) {
        store.volunteerCheckIn(rescueId, advance(8));
        store.confirmPickup(rescueId, advance(2));
        store.confirmDelivery(rescueId, advance(12));
      }
      return rescueId;
    case "confirm":
      if (rescueId) {
        const portions = store.listings[store.rescues[rescueId]?.listingId]?.portions ?? 0;
        store.hostConfirm(rescueId, portions, advance(4));
      }
      return rescueId;
  }
}

export const useGuidedDemo = create<GuidedDemoState>()(
  persist(
    (set, get) => ({
      active: false,
      step: 0,
      rescueId: null,
      prepared: 0,
      start: () => {
        loadDemoScenario("happy_path");
        // A paused clock: nothing lapses or moves on while the video is recorded.
        useClockStore.getState().pause();
        useRescueStore.getState().skipVolunteerSetup(getDemoNow());
        set({ active: true, step: 0, rescueId: null, prepared: 0 });
      },
      next: () => {
        const { step, prepared, rescueId } = get();
        const to = step + 1;
        if (to >= DEMO_STEPS.length) return get().stop();
        let id = rescueId;
        const kind = DEMO_STEPS[to].prepare;
        if (to > prepared && kind) id = prepare(kind, rescueId);
        set({ step: to, rescueId: id, prepared: Math.max(prepared, to) });
      },
      back: () => set((s) => ({ step: Math.max(0, s.step - 1) })),
      stop: () => set({ active: false, step: 0 }),
    }),
    {
      name: "dd-guided-demo-v1",
      version: 1,
      // Per tab: a reload continues the demo, a new tab starts clean.
      storage: createJSONStorage(() => sessionStorage),
      skipHydration: true,
    },
  ),
);
