"use client";

import { ShieldCheckIcon, TimerIcon, TimerOffIcon } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import type { Storage } from "@/lib/data/types";
import { SAFETY_WINDOW_HOURS, getSafetyClock, type SafetyStatus } from "@/lib/engine/safety";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

const STATUS_STYLE: Record<SafetyStatus, { icon: typeof TimerIcon; className: string }> = {
  safe: { icon: ShieldCheckIcon, className: "bg-success text-success-foreground" },
  hurry: { icon: TimerIcon, className: "bg-warning text-warning-foreground" },
  expired: { icon: TimerOffIcon, className: "bg-danger text-danger-foreground" },
};

export interface SafetyClockProps {
  cookedAt: Date | string;
  storage: Storage;
  /** Demo time. */
  now: Date;
  /** Heading text; defaults to "Safety Clock". */
  title?: string;
  className?: string;
}

/**
 * The Safety Clock: safeUntil = cooked/off-heat time + storage window
 * (rules, never AI). Shows the deadline, time left, a bar and the rule.
 */
export function SafetyClock({ cookedAt, storage, now, title, className }: SafetyClockProps) {
  const t = useT();
  const clock = getSafetyClock({ cookedAt: new Date(cookedAt).toISOString(), storage }, now);
  const { icon: Icon, className: tone } = STATUS_STYLE[clock.status];
  const windowMinutes = SAFETY_WINDOW_HOURS[storage] * 60;
  const left = Math.max(0, Math.min(windowMinutes, clock.minutesLeft));
  const leftText = clock.locked
    ? t("safetyClock.expiredAgo", { minutes: -clock.minutesLeft })
    : t("safetyClock.minutesLeft", { minutes: clock.minutesLeft });

  return (
    <section
      aria-label={title ?? t("safetyClock.title")}
      className={cn("flex flex-col gap-3 rounded-xl bg-card p-4 ring-1 ring-foreground/10", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-muted-foreground">{title ?? t("safetyClock.title")}</h3>
        <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-sm font-medium", tone)}>
          <Icon aria-hidden className="size-4" />
          {t(`safetyClock.status.${clock.status}`)}
        </span>
      </div>
      <p className="text-2xl font-semibold tabular-nums">
        {t("safetyClock.safeUntil", { time: formatSlTime(clock.safeUntil) })}
      </p>
      <Progress
        value={(left / windowMinutes) * 100}
        aria-label={t("safetyClock.title")}
        getAriaValueText={() => leftText}
      />
      <p className="text-sm font-medium">{leftText}</p>
      <p className="text-sm text-muted-foreground">{t(clock.explanation.key, clock.explanation.vars)}</p>
    </section>
  );
}
