"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { toast } from "sonner";
import { useT } from "@/lib/i18n/use-t";
import { useConnectionStore } from "@/lib/store/connection";
import { useRescueStore } from "@/lib/store/rescue-store";
import { activeSession, useUsabilityStore } from "@/lib/store/usability-store";
import { currentTask } from "@/lib/usability/session";
import { isWrongPage, tasksFor } from "@/lib/usability/tasks";

/**
 * Watches a running usability session in the background:
 * - marks the current task done when the store shows it happened;
 * - counts wrong-page visits (pages outside the task's role);
 * - counts invalid form submits (a submit that leaves a field marked invalid).
 */
export function TestRuntime() {
  const t = useT();
  const pathname = usePathname();
  const session = useUsabilityStore(activeSession);
  const finish = useUsabilityStore((s) => s.finishTask);
  const count = useUsabilityStore((s) => s.count);
  const rescueData = useRescueStore();
  const outbox = useConnectionStore((s) => s.outbox);
  const lastPath = useRef<string | null>(null);
  const wasWrong = useRef(false);

  useEffect(() => {
    void useUsabilityStore.persist.rehydrate();
  }, []);

  const log = session ? currentTask(session) : undefined;
  const running = session?.phase === "running" && log?.startedAt !== undefined;
  const def =
    log && session
      ? tasksFor(log.scenario).find((d) => d.id === log.taskId)
      : undefined;

  // Auto-detect completion.
  useEffect(() => {
    if (!running || !def || !log?.baseline) return;
    if (
      def.done({ data: rescueData, pathname, baseline: log.baseline, outbox })
    ) {
      finish("auto");
      toast.success(t("usability.panel.autoDone", { task: def.id }));
    }
  }, [running, def, log, rescueData, pathname, outbox, finish, t]);

  // Wrong-page visits: once each time the participant wanders off the task's pages
  // (a redirect inside the wrong area, like /volunteer → /volunteer/setup, is one visit).
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    const wrong = running && !!def && isWrongPage(def, pathname);
    if (wrong && !wasWrong.current) count("wrongPages");
    wasWrong.current = wrong;
  }, [pathname, running, def, count]);

  // Invalid submits: wait for the form to re-render its errors.
  useEffect(() => {
    if (!running) return;
    const onSubmit = (event: Event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      window.setTimeout(() => {
        if (form.isConnected && form.querySelector('[aria-invalid="true"]'))
          count("invalidSubmits");
      }, 150);
    };
    document.addEventListener("submit", onSubmit, true);
    return () => document.removeEventListener("submit", onSubmit, true);
  }, [running, count]);

  return null;
}
