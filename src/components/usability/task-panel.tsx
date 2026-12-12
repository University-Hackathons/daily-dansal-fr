"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDownIcon,
  ChevronUpIcon,
  CircleHelpIcon,
  FlagIcon,
  PlayIcon,
  CheckIcon,
  SkipForwardIcon,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { getDemoNow } from "@/lib/store/clock-store";
import { loadDemoScenario } from "@/lib/store/demo-scenarios";
import { useGuidedDemo } from "@/lib/store/guided-demo-store";
import { useRescueStore } from "@/lib/store/rescue-store";
import { activeSession, useUsabilityStore } from "@/lib/store/usability-store";
import { currentTask } from "@/lib/usability/session";
import {
  baselineOf,
  tasksFor,
  type TestScenarioId,
} from "@/lib/usability/tasks";
import { cn } from "@/lib/utils";

const HIDDEN_ON = ["/test/feedback", "/test/results"];

function useElapsed(since?: number) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (since === undefined) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [since]);
  if (since === undefined) return null;
  const s = Math.max(0, Math.floor((now - since) / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/**
 * The participant's task card: floating bottom-right on tablet/desktop, a
 * collapsible bar above the bottom navigation on phones. Shows the current
 * task with "Start task", "Done" and "I'm stuck".
 */
export function TaskPanel() {
  const t = useT();
  const router = useRouter();
  const pathname = usePathname();
  const session = useUsabilityStore(activeSession);
  const { beginScenario, startTask, finishTask, count } = useUsabilityStore();
  const demoActive = useGuidedDemo((s) => s.active);
  const [open, setOpen] = useState(true);
  const [stuckShown, setStuckShown] = useState<string | null>(null);
  const ref = useRef<HTMLElement>(null);
  const log = session ? currentTask(session) : undefined;
  const elapsed = useElapsed(
    session?.phase === "running" ? log?.startedAt : undefined,
  );

  const visible =
    !!session &&
    session.phase !== "done" &&
    !demoActive &&
    !HIDDEN_ON.includes(pathname);

  // Tell the demo clock and page padding how much room the panel takes.
  useEffect(() => {
    const root = document.documentElement;
    const el = ref.current;
    if (!visible || !el) {
      root.style.removeProperty("--task-panel-h");
      return;
    }
    const update = () =>
      root.style.setProperty("--task-panel-h", `${el.offsetHeight + 8}px`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => {
      ro.disconnect();
      root.style.removeProperty("--task-panel-h");
    };
  }, [visible]);

  if (!visible || !session) return null;

  const scenarioOf = (phase: typeof session.phase): TestScenarioId =>
    phase === "intro1"
      ? "normal"
      : phase === "intro2"
        ? session.exception
        : (log?.scenario ?? "normal");
  const scenario = scenarioOf(session.phase);
  const scenarioIds = session.tasks.filter((x) => x.scenario === scenario);
  const indexInScenario = log ? scenarioIds.indexOf(log) + 1 : 0;
  const def = log
    ? tasksFor(log.scenario).find((d) => d.id === log.taskId)
    : undefined;
  const taskKey = (part: "title" | "hint") =>
    `usability.tasks.${log?.scenario}.${log?.taskId}.${part}` as TranslationKey;
  const scenarioNumber = scenario === "normal" ? 1 : 2;

  const startScenario = () => {
    loadDemoScenario(scenario === "normal" ? "happy_path" : scenario);
    // The tasks start at the volunteer's offers, not the one-time setup wizard.
    useRescueStore.getState().skipVolunteerSetup(getDemoNow());
    beginScenario();
  };
  const start = () => {
    if (!def) return;
    startTask(baselineOf(useRescueStore.getState()));
    setStuckShown(null);
    router.push(def.startHref);
  };
  const stuck = () => {
    count("stuck");
    setStuckShown(log?.taskId ?? null);
  };

  let summary: string;
  let body: React.ReactNode;
  if (session.phase === "intro1" || session.phase === "intro2") {
    summary = t("usability.panel.scenario", { n: scenarioNumber });
    body = (
      <>
        <p className="font-semibold">
          {t(`usability.scenarios.${scenario}.title`)}
        </p>
        <p className="text-sm text-muted-foreground">
          {t(`usability.scenarios.${scenario}.description`)}
        </p>
        <Button className="h-11" onClick={startScenario}>
          <PlayIcon aria-hidden data-icon="inline-start" />
          {t("usability.panel.startScenario", { n: scenarioNumber })}
        </Button>
      </>
    );
  } else if (session.phase === "feedback") {
    summary = t("usability.panel.allDone");
    body = (
      <>
        <p>{t("usability.panel.allDoneBody")}</p>
        <Link href="/test/feedback" className={cn(buttonVariants(), "h-11")}>
          {t("usability.panel.toFeedback")}
        </Link>
      </>
    );
  } else {
    const started = log?.startedAt !== undefined;
    summary = `${log?.taskId} · ${started && elapsed ? elapsed : t("usability.panel.notStarted")}`;
    body = (
      <>
        <p className="text-xs font-medium text-muted-foreground">
          {t("usability.panel.progress", {
            n: scenarioNumber,
            i: indexInScenario,
            total: scenarioIds.length,
          })}
        </p>
        <p className="font-semibold" id="task-panel-task">
          {t(taskKey("title"))}
        </p>
        {stuckShown === log?.taskId ? (
          <p role="status" className="rounded-lg bg-muted p-3 text-sm">
            <CircleHelpIcon
              aria-hidden
              className="me-1 inline size-4 align-text-bottom"
            />
            {t(taskKey("hint"))}
          </p>
        ) : null}
        {!started ? (
          <Button className="h-11" onClick={start}>
            <PlayIcon aria-hidden data-icon="inline-start" />
            {t("usability.panel.start")}
          </Button>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <Button className="h-11" onClick={() => finishTask("self")}>
              <CheckIcon aria-hidden data-icon="inline-start" />
              {t("usability.panel.done")}
            </Button>
            {stuckShown === log?.taskId ? (
              <Button
                variant="outline"
                className="h-11"
                onClick={() => finishTask("skipped")}
              >
                <SkipForwardIcon aria-hidden data-icon="inline-start" />
                {t("usability.panel.skip")}
              </Button>
            ) : (
              <Button variant="outline" className="h-11" onClick={stuck}>
                <FlagIcon aria-hidden data-icon="inline-start" />
                {t("usability.panel.stuck")}
              </Button>
            )}
          </div>
        )}
      </>
    );
  }

  return (
    <section
      ref={ref}
      aria-label={t("usability.panel.label", { code: session.participant })}
      data-slot="task-panel"
      className={cn(
        "fixed inset-x-0 bottom-[calc(var(--shell-nav-h)+var(--sticky-action-h,0px))] z-40 border-t border-border bg-background shadow-[0_-4px_12px_-6px] shadow-foreground/15 print:hidden",
        "md:inset-x-auto md:right-4 md:bottom-4 md:w-80 md:rounded-xl md:border md:shadow-lg",
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="task-panel-body"
        className="flex min-h-11 w-full items-center gap-2 px-4 text-start text-sm font-medium outline-none focus-visible:ring-3 focus-visible:ring-ring/50 md:rounded-t-xl"
      >
        <span className="rounded bg-primary/10 px-1.5 py-0.5 font-mono text-xs">
          {session.participant}
        </span>
        <span className="min-w-0 flex-1 truncate tabular-nums">{summary}</span>
        {open ? (
          <ChevronDownIcon aria-hidden className="size-4" />
        ) : (
          <ChevronUpIcon aria-hidden className="size-4" />
        )}
        <span className="sr-only">
          {open ? t("usability.panel.collapse") : t("usability.panel.expand")}
        </span>
      </button>
      <div
        id="task-panel-body"
        hidden={!open}
        className="flex flex-col gap-3 px-4 pb-4"
      >
        {body}
      </div>
    </section>
  );
}
