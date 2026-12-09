"use client";

import { CheckIcon, CircleDotIcon, CircleIcon, OctagonXIcon, type LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import type { TimelineStep } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

const STATE_STYLE: Record<TimelineStep["state"], { icon: LucideIcon; dot: string }> = {
  done: { icon: CheckIcon, dot: "bg-primary text-primary-foreground" },
  current: { icon: CircleDotIcon, dot: "bg-primary/15 text-primary ring-2 ring-primary" },
  upcoming: { icon: CircleIcon, dot: "bg-muted text-muted-foreground" },
  stopped: { icon: OctagonXIcon, dot: "bg-danger text-danger-foreground" },
};

export interface StatusTimelineProps {
  steps: TimelineStep[];
  /** Extra lines under a step (e.g. check-in and handover times). */
  notes?: Partial<Record<TimelineStep["status"], string[]>>;
}

/** listed → matched → picked up → delivered → confirmed, with times from the event log. */
export function StatusTimeline({ steps, notes = {} }: StatusTimelineProps) {
  const t = useT();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">{t("donor.rescue.timeline.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        <ol className="flex flex-col">
          {steps.map((step, index) => {
            const { icon: Icon, dot } = STATE_STYLE[step.state];
            const last = index === steps.length - 1;
            return (
              <li
                key={step.status}
                aria-current={step.state === "current" ? "step" : undefined}
                className="relative flex gap-3 pb-5 last:pb-0"
              >
                {!last ? (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute start-3.5 top-8 bottom-0 w-0.5 -translate-x-1/2 rtl:translate-x-1/2",
                      step.state === "done" ? "bg-primary" : "bg-border",
                    )}
                  />
                ) : null}
                <span className={cn("flex size-7 shrink-0 items-center justify-center rounded-full", dot)}>
                  <Icon aria-hidden className="size-4" />
                </span>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5 pt-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className={cn("font-medium", step.state === "upcoming" && "text-muted-foreground")}>
                      {t(`status.${step.status}`)}
                      <span className="sr-only">
                        {" · "}
                        {t(`donor.rescue.timeline.state.${step.state}`)}
                      </span>
                    </span>
                    <span className="text-sm tabular-nums text-muted-foreground">
                      {step.at ? formatSlTime(step.at) : t("donor.rescue.timeline.pending")}
                    </span>
                  </div>
                  {(notes[step.status] ?? []).map((note) => (
                    <span key={note} className="text-sm text-muted-foreground">
                      {note}
                    </span>
                  ))}
                </div>
              </li>
            );
          })}
        </ol>
      </CardContent>
    </Card>
  );
}
