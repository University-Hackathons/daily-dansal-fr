"use client";

import { CheckIcon } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export interface StepIndicatorProps {
  /** Translated step names, in order. */
  steps: string[];
  /** 0-based index of the current step. */
  current: number;
  /** Accessible name of the step list (defaults to the listing form's). */
  label?: string;
  className?: string;
}

/**
 * Numbered steps for multi-step forms. Phones show "Step 2 of 3 · Name" and
 * a progress bar; from 640px all step names are listed. Done steps get a
 * tick, the current one aria-current="step".
 */
export function StepIndicator({
  steps,
  current,
  label,
  className,
}: StepIndicatorProps) {
  const t = useT();
  const total = steps.length;

  return (
    <nav
      aria-label={label ?? t("donor.new.steps.label")}
      className={cn("flex flex-col gap-2", className)}
    >
      <p className="text-sm font-medium sm:hidden">
        {t("donor.new.steps.stepOf", { current: current + 1, total })} ·{" "}
        {steps[current]}
      </p>
      <div
        className="h-1.5 overflow-hidden rounded-full bg-muted sm:hidden"
        aria-hidden
      >
        <div
          className="h-full rounded-full bg-primary transition-[width] motion-reduce:transition-none"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>
      <ol className="hidden items-center gap-2 sm:flex">
        {steps.map((label, index) => {
          const done = index < current;
          const active = index === current;
          return (
            <li
              key={label}
              aria-current={active ? "step" : undefined}
              className="flex min-w-0 flex-1 items-center gap-2"
            >
              <span
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                  done && "border-primary bg-primary text-primary-foreground",
                  active &&
                    "border-primary text-foreground ring-3 ring-primary/20",
                  !done && !active && "border-border text-muted-foreground",
                )}
              >
                {done ? (
                  <CheckIcon aria-hidden className="size-4" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={cn(
                  "truncate text-sm",
                  active ? "font-semibold" : "text-muted-foreground",
                )}
              >
                {label}
                {done ? (
                  <span className="sr-only">
                    {" "}
                    ({t("donor.new.steps.done")})
                  </span>
                ) : null}
              </span>
              {index < total - 1 ? (
                <span aria-hidden className="h-px flex-1 bg-border" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
