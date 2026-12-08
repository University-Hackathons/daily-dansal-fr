"use client";

import type { MatchFactor } from "@/lib/engine";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/** One colour per factor (theme chart tokens), always shown with its text label. */
export const FACTOR_COLOURS: Record<MatchFactor["id"], string> = {
  timeMargin: "bg-chart-5",
  detour: "bg-chart-3",
  capacity: "bg-chart-1",
  demand: "bg-chart-4",
  dietary: "bg-chart-2",
};

/**
 * Stacked bar (each factor's points out of 100) plus the same numbers as
 * text, so the breakdown never relies on colour.
 */
export function ScoreBreakdown({
  factors,
  penalty,
  className,
}: {
  factors: MatchFactor[];
  penalty: number;
  className?: string;
}) {
  const t = useT();

  return (
    <div className={cn("grid gap-2", className)}>
      <div aria-hidden className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted">
        {factors.map((f) => (
          <span key={f.id} className={cn("h-full", FACTOR_COLOURS[f.id])} style={{ width: `${f.points}%` }} />
        ))}
      </div>
      <ul className="grid gap-0.5 text-xs text-muted-foreground">
        {factors.map((f) => (
          <li key={f.id} className="flex items-center gap-1.5">
            <span aria-hidden className={cn("size-2 shrink-0 rounded-full", FACTOR_COLOURS[f.id])} />
            <span>
              {t("lab.factorValue", {
                label: t(`lab.factor.${f.id}`),
                points: Math.round(f.points),
                weight: f.weight,
              })}
            </span>
          </li>
        ))}
        {penalty ? (
          <li className="font-medium text-foreground">{t("lab.matches.fairness", { points: penalty })}</li>
        ) : null}
      </ul>
    </div>
  );
}
