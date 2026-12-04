"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { InfoIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/use-t";

export interface StatTileProps {
  value: ReactNode;
  label: ReactNode;
  icon?: LucideIcon;
  /**
   * Marks the value as an estimate. `true` shows just the "Estimate" tag; a
   * string also explains how it was estimated.
   */
  estimate?: boolean | string;
  className?: string;
}

export function StatTile({ value, label, icon: Icon, estimate, className }: StatTileProps) {
  const t = useT();

  return (
    <div
      data-slot="stat-tile"
      className={cn(
        "flex flex-col gap-1 rounded-xl bg-card p-4 text-card-foreground ring-1 ring-foreground/10",
        className,
      )}
    >
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {Icon ? <Icon className="size-4 shrink-0" aria-hidden /> : null}
        <span>{label}</span>
      </div>
      <p className="text-3xl font-semibold tracking-tight tabular-nums">
        {estimate ? <span aria-hidden>≈ </span> : null}
        {value}
      </p>
      {estimate ? (
        <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
          <InfoIcon className="mt-px size-3.5 shrink-0" aria-hidden />
          <span>
            <span className="font-semibold text-foreground">{t("stat.estimate")}</span>
            {typeof estimate === "string" ? <>. {estimate}</> : null}
          </span>
        </p>
      ) : null}
    </div>
  );
}
