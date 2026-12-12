"use client";

import { ShieldCheckIcon, TimerIcon, TimerOffIcon } from "lucide-react";
import { useDemoNow } from "@/hooks/use-demo-now";
import type { Storage } from "@/lib/data/types";
import {
  HURRY_THRESHOLD_MINUTES,
  SAFETY_WINDOW_HOURS,
  getSafetyClock,
  type SafetyStatus,
} from "@/lib/engine/safety";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/** Minutes left at which screen readers hear a warning. */
export const ANNOUNCE_AT_MINUTES = [HURRY_THRESHOLD_MINUTES, 15] as const;

const STATUS_STYLE: Record<
  SafetyStatus,
  { icon: typeof TimerIcon; pill: string; ring: string }
> = {
  safe: {
    icon: ShieldCheckIcon,
    pill: "bg-success text-success-foreground",
    ring: "stroke-success",
  },
  hurry: {
    icon: TimerIcon,
    pill: "bg-warning text-warning-foreground",
    ring: "stroke-warning",
  },
  expired: {
    icon: TimerOffIcon,
    pill: "bg-danger text-danger-foreground",
    ring: "stroke-danger",
  },
};

/** Which warning applies now: 45 min, 15 min, expired, or none yet. */
export function announcementStage(
  minutesLeft: number,
): "expired" | 15 | 45 | null {
  if (minutesLeft <= 0) return "expired";
  if (minutesLeft <= 15) return 15;
  if (minutesLeft <= HURRY_THRESHOLD_MINUTES) return 45;
  return null;
}

export interface SafetyClockProps {
  cookedAt: Date | string;
  storage: Storage;
  /** Demo time; defaults to the demo clock. */
  now?: Date;
  /** sm: compact, for cards and previews. lg: detail pages. */
  size?: "sm" | "lg";
  /** Heading level for the "Safety Clock" label, to keep the page outline in order. */
  headingLevel?: "h2" | "h3";
  /** Heading text; defaults to "Safety Clock". */
  title?: string;
  className?: string;
}

/**
 * The Safety Clock: safeUntil = cooked/off-heat time + storage window
 * (rules, never AI). A circular countdown with minutes left, "Safe until
 * HH:mm", and colour + icon + text for safe / hurry / expired. A polite live
 * region speaks at 45 and 15 minutes left and on expiry.
 */
export function SafetyClock({
  cookedAt,
  storage,
  now,
  size = "lg",
  title,
  headingLevel: Heading = "h3",
  className,
}: SafetyClockProps) {
  const t = useT();
  const demoNow = useDemoNow();
  const at = now ?? demoNow;
  const clock = getSafetyClock(
    { cookedAt: new Date(cookedAt).toISOString(), storage },
    at,
  );
  const { icon: Icon, pill, ring } = STATUS_STYLE[clock.status];
  const windowMinutes = SAFETY_WINDOW_HOURS[storage] * 60;
  const left = Math.max(0, Math.min(windowMinutes, clock.minutesLeft));
  const fraction = left / windowMinutes;
  const heading = title ?? t("safetyClock.title");
  const safeUntil = t("safetyClock.safeUntil", {
    time: formatSlTime(clock.safeUntil),
  });
  const leftText = clock.locked
    ? t("safetyClock.expiredAgo", { minutes: -clock.minutesLeft })
    : t("safetyClock.minutesLeft", { minutes: clock.minutesLeft });

  const stage = announcementStage(clock.minutesLeft);
  const announcement =
    stage === "expired"
      ? t("safetyClock.announce.expired")
      : stage === null
        ? ""
        : t("safetyClock.announce.left", {
            minutes: stage,
            time: formatSlTime(clock.safeUntil),
          });

  const large = size === "lg";
  const radius = 42;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className={cn("@container", className)}>
      <section
        aria-label={heading}
        className={cn(
          "flex items-center gap-4 rounded-xl bg-card ring-1 ring-foreground/10",
          large
            ? "flex-col p-5 text-center @md:flex-row @md:text-start"
            : "p-3",
        )}
      >
        <div className={cn("relative shrink-0", large ? "size-36" : "size-16")}>
          <svg
            viewBox="0 0 100 100"
            className="size-full -rotate-90"
            aria-hidden
          >
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              strokeWidth="8"
              className="stroke-muted"
            />
            <circle
              cx="50"
              cy="50"
              r={radius}
              fill="none"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - fraction)}
              className={cn(
                ring,
                "transition-[stroke-dashoffset] duration-700 ease-out motion-reduce:transition-none",
              )}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
            {clock.locked ? (
              <TimerOffIcon
                aria-hidden
                className={cn("text-danger", large ? "size-8" : "size-5")}
              />
            ) : (
              <>
                <span
                  className={cn(
                    "font-semibold tabular-nums",
                    large ? "text-3xl" : "text-base",
                  )}
                >
                  {left}
                </span>
                <span
                  className={cn(
                    "text-muted-foreground",
                    large ? "mt-1 text-sm" : "text-[0.625rem]",
                  )}
                >
                  {t("safetyClock.min")}
                </span>
              </>
            )}
          </div>
        </div>

        <div
          className={cn(
            "flex min-w-0 flex-col",
            large ? "items-center gap-2 @md:items-start" : "gap-1",
          )}
        >
          <div className="flex flex-wrap items-center gap-2">
            <Heading
              className={cn(
                "font-medium text-muted-foreground",
                large ? "text-sm" : "text-xs",
              )}
            >
              {heading}
            </Heading>
            <span
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                pill,
              )}
            >
              <Icon aria-hidden className="size-3.5" />
              {t(`safetyClock.status.${clock.status}`)}
            </span>
          </div>
          <p
            className={cn(
              "font-semibold tabular-nums",
              large ? "text-2xl" : "text-base",
            )}
          >
            {safeUntil}
          </p>
          <p className={cn("font-medium", large ? "text-base" : "text-sm")}>
            {leftText}
          </p>
          {large ? (
            <p className="max-w-prose text-sm text-muted-foreground">
              {t(clock.explanation.key, clock.explanation.vars)}
            </p>
          ) : null}
        </div>

        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {announcement}
        </p>
      </section>
    </div>
  );
}
