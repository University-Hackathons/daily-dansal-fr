"use client";

import { ChevronDownIcon, SparklesIcon } from "lucide-react";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MEDIA } from "@/lib/design/breakpoints";
import type { Explanation } from "@/lib/engine/explain";
import type { MatchFactor } from "@/lib/engine/matching";
import { useT } from "@/lib/i18n/use-t";

export interface WhyThisMatchProps {
  score?: number;
  factors?: MatchFactor[];
  reasons: Explanation[];
  /** Always a collapsible section (mission cards), even on desktop. */
  collapsible?: boolean;
  /** Without its own card chrome (inside another card). */
  bare?: boolean;
}

/**
 * "Why this match?": score, weighted factor bars and plain reasons from
 * engine.rankMatches. Always open in the desktop side panel; a collapsible
 * section on phones and tablets.
 */
export function WhyThisMatch({
  score,
  factors = [],
  reasons,
  collapsible = false,
  bare = false,
}: WhyThisMatchProps) {
  const t = useT();
  const desktop = useMediaQuery(MEDIA.lg) && !collapsible;

  const body = (
    <div className="flex flex-col gap-4 text-sm">
      {score !== undefined ? (
        <p className="font-semibold">
          {t("donor.rescue.match.score", { score: Math.round(score) })}
        </p>
      ) : null}
      {factors.length > 0 ? (
        <ul
          className="flex flex-col gap-2.5"
          aria-label={t("donor.rescue.match.factors")}
        >
          {factors.map((factor) => {
            const label = t(`lab.factor.${factor.id}`);
            const text = t("lab.factorValue", {
              label,
              points: factor.points,
              weight: factor.weight,
            });
            return (
              <li key={factor.id} className="flex flex-col gap-1">
                <div className="flex justify-between gap-2">
                  <span>{label}</span>
                  <span
                    className="tabular-nums text-muted-foreground"
                    aria-hidden
                  >
                    {factor.points}/{factor.weight}
                  </span>
                  <span className="sr-only">{text}</span>
                </div>
                <div
                  aria-hidden
                  className="h-2 overflow-hidden rounded-full bg-muted"
                >
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{
                      width: `${Math.round((factor.points / factor.weight) * 100)}%`,
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      ) : null}
      <ul className="list-disc space-y-1 ps-5 text-muted-foreground">
        {reasons.map((reason, index) => (
          <li key={`${reason.key}-${index}`}>{t(reason.key, reason.vars)}</li>
        ))}
      </ul>
    </div>
  );

  const heading = (
    <span className="flex items-center gap-2">
      <SparklesIcon aria-hidden className="size-4 text-primary" />
      {t("donor.rescue.match.title")}
    </span>
  );

  if (desktop) {
    return (
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base">{heading}</CardTitle>
            <SimulatedBadge />
          </div>
        </CardHeader>
        <CardContent>{body}</CardContent>
      </Card>
    );
  }

  const details = (
    <details className={bare ? "group rounded-lg bg-muted/50" : "group"}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-2 px-4 py-3 font-medium [&::-webkit-details-marker]:hidden">
        {heading}
        <span className="flex items-center gap-2">
          <SimulatedBadge />
          <ChevronDownIcon
            aria-hidden
            className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none"
          />
        </span>
      </summary>
      <div className="px-4 pb-4">{body}</div>
    </details>
  );
  return bare ? details : <Card className="py-0">{details}</Card>;
}
