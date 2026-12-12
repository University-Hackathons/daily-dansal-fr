"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { toast } from "sonner";
import { useT } from "@/lib/i18n/use-t";
import {
  POOR_CONNECTION_DELAY_MS,
  connectionMode,
  useConnectionStore,
  type OutboxDraft,
} from "@/lib/store/connection";
import { runOutboxItem } from "@/lib/store/outbox";
import { useRescueStore } from "@/lib/store/rescue-store";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/** The browser's own online state (true on the server). */
export function useBrowserOnline(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );
}

/** "online" | "poor" | "offline", from the browser and the demo switches in settings. */
export function useConnectionMode() {
  const online = useBrowserOnline();
  const simulatedOffline = useConnectionStore((s) => s.simulatedOffline);
  const poorConnection = useConnectionStore((s) => s.poorConnection);
  return connectionMode(online, { simulatedOffline, poorConnection });
}

/** Is an action of this kind for this rescue waiting in the outbox? */
export function useQueued(rescueId: string, kind: OutboxDraft["kind"]): boolean {
  return useConnectionStore((s) => s.outbox.some((o) => o.rescueId === rescueId && o.kind === kind));
}

export type NetworkResult = "done" | "queued" | "failed";

/**
 * Runs a volunteer action the way a phone with a weak signal would:
 * - offline: saved in the outbox (sent later by <NetworkRuntime>);
 * - poor connection: waits 3 s while the button shows a spinner;
 * - online: runs at once.
 * The demo time is the moment the volunteer pressed the button.
 */
export function useNetworkAction() {
  const t = useT();
  const mode = useConnectionMode();
  const [busy, setBusy] = useState(false);

  const perform = useCallback(
    async (draft: OutboxDraft): Promise<NetworkResult> => {
      if (mode === "offline") {
        useConnectionStore.getState().enqueue(draft);
        toast(t("network.queued.title"), { description: t("network.queued.later") });
        return "queued";
      }
      setBusy(true);
      try {
        if (mode === "poor") await new Promise((r) => setTimeout(r, POOR_CONNECTION_DELAY_MS));
        return runOutboxItem(useRescueStore.getState(), draft) ? "done" : "failed";
      } finally {
        setBusy(false);
      }
    },
    [mode, t],
  );

  return { perform, busy, mode };
}
