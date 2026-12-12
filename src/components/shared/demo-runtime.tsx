"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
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

/** Both persisted stores have loaded from localStorage. */
function useStoresReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    void Promise.all([useClockStore.persist.rehydrate(), useRescueStore.persist.rehydrate()]).then(() =>
      setReady(true),
    );
  }, []);
  return ready;
}

/**
 * Runs the demo behind every page (mounted once in <Providers>). Renders nothing.
 * - Loads the saved demo clock and rescue state after mount.
 * - On every demo-clock change (each minute, or a jump) runs tick():
 *   simulated people act, then expireOverdue().
 * - Saves the clock every 30 s so a reload continues from about the same time.
 * Doesn't read the URL, so it needs no Suspense boundary and runs on every
 * route, dynamic ones included.
 */
export function DemoRuntime() {
  const now = useDemoNow();
  const nowMs = now.getTime();
  const ready = useStoresReady();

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

  return null;
}

/**
 * Shows a toast for a new notification only when you're in the role that
 * receives it. Reads the pathname, so it sits inside a Suspense boundary.
 */
export function RoleNotificationToasts() {
  const t = useT();
  const pathname = usePathname();
  const router = useRouter();

  // Latest role, t() and router for the store subscription below.
  const live = useRef({ role: roleFromPath(pathname), t, router });
  useEffect(() => {
    live.current = { role: roleFromPath(pathname), t, router };
  }, [pathname, t, router]);

  useEffect(
    () =>
      useRescueStore.subscribe((state, prev) => {
        // Loading from storage, a reset or a new scenario isn't news.
        if (!useRescueStore.persist.hasHydrated()) return;
        if (state.generation !== prev.generation || state.notifications === prev.notifications) return;
        const { role, t: translate, router: nav } = live.current;
        if (!role) return;
        const seen = new Set(prev.notifications.map((n) => n.id));
        for (const n of state.notifications) {
          if (seen.has(n.id) || n.role !== role || n.recipientId !== DEMO_PERSONAS[role]) continue;
          const { title, body } = notificationText(n, state.listings, translate);
          // A donor's confirmation links straight to the Impact card.
          const action =
            n.kind === "confirmed" && n.role === "donor" && n.rescueId
              ? { label: translate("impact.seeImpact"), onClick: () => nav.push(`/donor/impact/${n.rescueId}`) }
              : undefined;
          toastFor(n.kind)(title, { description: body, action });
        }
      }),
    [],
  );

  return null;
}
