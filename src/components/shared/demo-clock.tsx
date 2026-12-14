"use client";

import { ChevronDownIcon, ClockIcon, FastForwardIcon, PauseIcon, PlayIcon, RotateCcwIcon } from "lucide-react";
import { toast } from "sonner";
import { useShallow } from "zustand/react/shallow";
import { Button } from "@/components/ui/button";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useTextEntryFocus } from "@/hooks/use-text-entry-focus";
import { formatSlTime } from "@/lib/engine/time";
import { useLanguage } from "@/lib/i18n/language-provider";
import type { Locale } from "@/lib/i18n/types";
import { getDemoNow, useClockStore } from "@/lib/store/clock-store";
import { cn } from "@/lib/utils";

const INTL_LOCALE: Record<Locale, string> = { en: "en-GB", si: "si-LK", ta: "ta-LK" };

function formatDay(date: Date, language: Locale) {
  return new Intl.DateTimeFormat(INTL_LOCALE[language], {
    timeZone: "Asia/Colombo",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(date);
}

/**
 * Floating demo-clock control, shown in every role. Bottom-right on
 * tablet/desktop; on phones it sits above the bottom navigation
 * (--bottom-nav-offset) so it never covers it, and steps aside while a text
 * field has focus. Folds down to a small pill.
 */
export function DemoClock({ className }: { className?: string }) {
  const { t, language } = useLanguage();
  const now = useDemoNow();
  const { running, collapsed, play, pause, jump, reset, setCollapsed } = useClockStore(
    useShallow((s) => ({
      running: s.running,
      collapsed: s.collapsed,
      play: s.play,
      pause: s.pause,
      jump: s.jump,
      reset: s.reset,
      setCollapsed: s.setCollapsed,
    })),
  );
  const typing = useTextEntryFocus();
  const time = formatSlTime(now);

  const jumpBy = (minutes: number) => {
    jump(minutes);
    toast.info(t("demoClock.jumped", { time: formatSlTime(getDemoNow()) }));
  };
  const backToStart = () => {
    reset();
    toast.info(t("demoClock.jumped", { time: formatSlTime(getDemoNow()) }));
  };

  return (
    <div
      data-slot="demo-clock"
      className={cn(
        "fixed right-3 bottom-[calc(var(--bottom-nav-offset,0px)+var(--sticky-action-h,0px)+var(--task-panel-h,0px)+0.75rem)] z-30 print:hidden md:right-4 md:bottom-[calc(var(--task-panel-h,0px)+1rem)]",
        typing && "max-md:hidden",
        className,
      )}
    >
      {/* Play/pause is announced; jumps are announced by their toast. The minute
          ticking is not, so screen readers aren't interrupted every minute. */}
      <span className="sr-only" aria-live="polite">
        {running ? t("demoClock.running") : t("demoClock.paused")}
      </span>
      {collapsed ? (
        <Button
          variant="outline"
          onClick={() => setCollapsed(false)}
          aria-expanded={false}
          className="h-11 gap-2 rounded-full bg-background px-4 shadow-md"
        >
          <ClockIcon aria-hidden />
          <span className="tabular-nums">{t("demoClock.pill", { time })}</span>
          <span
            aria-hidden
            className={cn("size-2 rounded-full", running ? "bg-primary motion-safe:animate-pulse" : "bg-muted-foreground")}
          />
          <span className="sr-only">
            {running ? t("demoClock.running") : t("demoClock.paused")}. {t("demoClock.open")}
          </span>
        </Button>
      ) : (
        <section
          aria-labelledby="demo-clock-title"
          className="flex w-72 max-w-[calc(100vw-1.5rem)] flex-col gap-3 rounded-xl bg-popover p-3 text-popover-foreground shadow-lg ring-1 ring-foreground/10"
        >
          <div className="flex items-center gap-2">
            <ClockIcon aria-hidden className="size-4 text-muted-foreground" />
            <h2 id="demo-clock-title" className="flex-1 text-sm font-semibold">
              {t("demoClock.title")}
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCollapsed(true)}
              aria-expanded
              aria-label={t("demoClock.collapse")}
              title={t("demoClock.collapse")}
              className="-my-1 -mr-1"
            >
              <ChevronDownIcon aria-hidden />
            </Button>
          </div>

          <div className="flex items-end justify-between gap-2">
            <div>
              <p className="text-3xl leading-none font-semibold tabular-nums">{time}</p>
              <p className="mt-1 text-sm text-muted-foreground">{formatDay(now, language)}</p>
            </div>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span
                aria-hidden
                className={cn("size-2 rounded-full", running ? "bg-primary motion-safe:animate-pulse" : "bg-muted-foreground")}
              />
              {running ? t("demoClock.running") : t("demoClock.paused")}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <Button variant="outline" className="h-11" onClick={running ? pause : play}>
              {running ? <PauseIcon aria-hidden /> : <PlayIcon aria-hidden />}
              {running ? t("demoClock.pause") : t("demoClock.play")}
            </Button>
            <Button variant="outline" className="h-11" onClick={() => jumpBy(15)}>
              <FastForwardIcon aria-hidden />
              {t("demoClock.plus15")}
            </Button>
            <Button className="h-11" onClick={() => jumpBy(60)}>
              <FastForwardIcon aria-hidden />
              {t("demoClock.plus1h")}
            </Button>
          </div>
          <Button variant="ghost" className="h-11" onClick={backToStart}>
            <RotateCcwIcon aria-hidden />
            {t("demoClock.reset")}
          </Button>
          <p className="text-xs text-muted-foreground">{t("demoClock.hint")}</p>
        </section>
      )}
    </div>
  );
}
