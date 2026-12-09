"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { notificationText } from "@/components/shared/notifications/notification-text";
import { useDemoNow } from "@/hooks/use-demo-now";
import { DEMO_PERSONAS } from "@/lib/data";
import { useT } from "@/lib/i18n/use-t";
import { roleFromPath } from "@/lib/navigation";
import { useClockStore } from "@/lib/store/clock-store";
import { useRescueStore, type DemoNotification } from "@/lib/store/rescue-store";

const CHECKPOINT_MS = 30_000;

function toastFor(kind: DemoNotification["kind"]) {
  if (kind === "expired" || kind === "rejected" || kind === "flagged" || kind === "noVolunteer") return toast.warning;
  if (kind === "confirmed" || kind === "pointsEarned") return toast.success;
  return toast.info;
}

/**
 * Runs the demo behind every page (mounted once in <Providers>). Renders nothing.
 * - Loads the saved demo clock and rescue state after mount.
 * - On every demo-clock change (each minute, or a jump) runs tick():
 *   simulated people act, then expireOverdue().
 * - Saves the clock every 30 s so a reload continues from about the same time.
 * - Shows a toast for a new notification only when you're in the role that
 *   receives it.
 */
export function DemoRuntime() {
  const t = useT();
  const pathname = usePathname();
  const now = useDemoNow();
  const nowMs = now.getTime();
  const [ready, setReady] = useState(false);

  // Latest role and t() for the store subscription below.
  const live = useRef({ role: roleFromPath(pathname), t });
  useEffect(() => {
    live.current = { role: roleFromPath(pathname), t };
  }, [pathname, t]);

  useEffect(() => {
    void Promise.all([useClockStore.persist.rehydrate(), useRescueStore.persist.rehydrate()]).then(() =>
      setReady(true),
    );
  }, []);

  useEffect(() => {
    if (ready) useRescueStore.getState().tick(new Date(nowMs));
  }, [ready, nowMs]);

  useEffect(() => {
    if (!ready) return;
    const id = window.setInterval(() => {
      if (useClockStore.getState().running) useClockStore.getState().checkpoint();
    }, CHECKPOINT_MS);
    return () => window.clearInterval(id);
  }, [ready]);

  useEffect(() => {
    if (!ready) return;
    return useRescueStore.subscribe((state, prev) => {
      // A reset or new scenario isn't news.
      if (state.generation !== prev.generation || state.notifications === prev.notifications) return;
      const { role, t: translate } = live.current;
      if (!role) return;
      const seen = new Set(prev.notifications.map((n) => n.id));
      for (const n of state.notifications) {
        if (seen.has(n.id) || n.role !== role || n.recipientId !== DEMO_PERSONAS[role]) continue;
        const { title, body } = notificationText(n, state.listings, translate);
        toastFor(n.kind)(title, { description: body });
      }
    });
  }, [ready]);

  return null;
}
