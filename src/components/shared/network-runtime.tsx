"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { useConnectionMode } from "@/hooks/use-network";
import { useT } from "@/lib/i18n/use-t";
import { useConnectionStore } from "@/lib/store/connection";
import { replayOutbox } from "@/lib/store/outbox";
import { useRescueStore } from "@/lib/store/rescue-store";

/**
 * Background work for the connection demo:
 * - loads the saved switches and outbox after mount;
 * - when the phone is back online, sends the outbox in order: "Synced 2 updates";
 * - with "Simulate poor connection" on, each page change shows its loading state first.
 */
export function NetworkRuntime() {
  const t = useT();
  const mode = useConnectionMode();
  const pathname = usePathname();
  const outboxSize = useConnectionStore((s) => s.outbox.length);

  useEffect(() => {
    void useConnectionStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    useConnectionStore.getState().startSlowLoad();
  }, [pathname]);

  useEffect(() => {
    if (mode === "offline" || outboxSize === 0) return;
    // Wait for the rescue data to load, then send.
    const send = () => {
      const items = useConnectionStore.getState().takeOutbox();
      if (items.length === 0) return;
      const { synced, failed } = replayOutbox(useRescueStore.getState(), items);
      if (synced > 0) toast.success(t(`network.synced.${synced === 1 ? "one" : "other"}`, { count: synced }));
      if (failed > 0) toast.warning(t(`network.syncFailed.${failed === 1 ? "one" : "other"}`, { count: failed }));
    };
    if (useRescueStore.persist.hasHydrated()) send();
    else return useRescueStore.persist.onFinishHydration(send);
  }, [mode, outboxSize, t]);

  return null;
}
