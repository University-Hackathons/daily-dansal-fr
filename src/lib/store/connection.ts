import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { HandoverChecklist, MissionPlace } from "./rescue-store";

/** "Simulate poor connection": every queued-type action waits this long. */
export const POOR_CONNECTION_DELAY_MS = 3000;

/**
 * A volunteer action saved on the phone while offline, replayed in order
 * when the connection comes back (with the demo time it was done at).
 */
export type OutboxItem =
  | { id: string; kind: "accept"; rescueId: string; at: string }
  | { id: string; kind: "pickup"; rescueId: string; at: string; checklist: HandoverChecklist }
  | { id: string; kind: "scan"; rescueId: string; at: string; place: MissionPlace; code: string };

/** An OutboxItem before it has an id. */
export type OutboxDraft = OutboxItem extends infer T ? (T extends OutboxItem ? Omit<T, "id"> : never) : never;

interface ConnectionState {
  /** Demo switch: behave as if the phone had no data (the browser may still be online). */
  simulatedOffline: boolean;
  /** Demo switch: actions take 3 s, pages show loading states first. */
  poorConnection: boolean;
  outbox: OutboxItem[];
  /** Not saved: true while a poor-connection page load is "in flight". */
  slowLoading: boolean;
  setSimulatedOffline: (on: boolean) => void;
  setPoorConnection: (on: boolean) => void;
  enqueue: (item: OutboxDraft) => void;
  takeOutbox: () => OutboxItem[];
  startSlowLoad: () => void;
}

let slowTimer: ReturnType<typeof setTimeout> | undefined;
let seq = 0;

export const useConnectionStore = create<ConnectionState>()(
  persist(
    (set, get) => ({
      simulatedOffline: false,
      poorConnection: false,
      outbox: [],
      slowLoading: false,
      setSimulatedOffline: (simulatedOffline) => set({ simulatedOffline }),
      setPoorConnection: (poorConnection) => set({ poorConnection, slowLoading: false }),
      enqueue: (item) =>
        set((s) => ({ outbox: [...s.outbox, { ...item, id: `ob-${Date.now()}-${(seq += 1)}` } as OutboxItem] })),
      takeOutbox: () => {
        const items = get().outbox;
        set({ outbox: [] });
        return items;
      },
      startSlowLoad: () => {
        if (!get().poorConnection) return;
        clearTimeout(slowTimer);
        set({ slowLoading: true });
        slowTimer = setTimeout(() => set({ slowLoading: false }), POOR_CONNECTION_DELAY_MS);
      },
    }),
    {
      name: "dd-connection-v1",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      partialize: ({ simulatedOffline, poorConnection, outbox }) => ({ simulatedOffline, poorConnection, outbox }),
      // Rehydrated after mount by <NetworkRuntime>, so server and first client render match.
      skipHydration: true,
    },
  ),
);

/** What the app should do with a volunteer action right now. */
export function connectionMode(browserOnline: boolean, s: Pick<ConnectionState, "simulatedOffline" | "poorConnection">) {
  if (!browserOnline || s.simulatedOffline) return "offline" as const;
  return s.poorConnection ? ("poor" as const) : ("online" as const);
}
