"use client";

import { useState } from "react";
import { SparklesIcon } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/use-t";

export interface SimulatedBadgeProps {
  className?: string;
}

/**
 * "AI · simulated" chip. The button is a 44px-tall tap target around a
 * smaller visual pill; the tooltip opens on hover, focus, or tap.
 */
export function SimulatedBadge({ className }: SimulatedBadgeProps) {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger
        closeOnClick={false}
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "group/sim inline-flex min-h-11 shrink-0 cursor-help items-center rounded-full",
          className,
        )}
      >
        <span className="inline-flex items-center gap-1 rounded-full border border-dashed border-primary bg-primary/10 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-foreground group-hover/sim:bg-primary/15">
          <SparklesIcon className="size-3.5 text-primary" aria-hidden />
          {t("simulated.label")}
        </span>
      </TooltipTrigger>
      <TooltipContent className="text-sm leading-snug">{t("simulated.tooltip")}</TooltipContent>
    </Tooltip>
  );
}
