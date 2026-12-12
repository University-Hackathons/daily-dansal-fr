"use client";

import { useMemo } from "react";
import { HouseHeartIcon, PackageCheckIcon, SparklesIcon, StoreIcon } from "lucide-react";
import { StatTile } from "@/components/shared/stat-tile";
import { areaKey } from "@/components/volunteer/labels";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useDateLabels } from "@/hooks/use-date-labels";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { communityMonth, useRescueHydrated, useRescueStore, zeroWasteWall } from "@/lib/store/rescue-store";
import { EstimateHelp } from "./estimate-help";
import { formatKg } from "./format";
import { PrototypeDataBadge } from "./prototype-data-badge";

/**
 * /community "This month here": active Dansal Points, rescues completed and
 * an estimate of food kept from the bin, then the Zero-Waste Wall (only
 * businesses that opted in). No people, no rankings, never who ate.
 */
export function ThisMonthHere() {
  const t = useT();
  const now = useDemoNow();
  const labels = useDateLabels();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const month = useMemo(() => communityMonth(state, now), [state, now]);
  const wall = useMemo(() => zeroWasteWall(state, now), [state, now]);
  const value = (v: string | number) => (hydrated ? v : "–");

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <h2 className="text-lg font-semibold leading-snug">{t("impact.community.title")}</h2>
          <p className="text-sm text-muted-foreground">
            {t("impact.community.hint", { month: labels.month(month.month) })}
          </p>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <StatTile icon={HouseHeartIcon} value={value(month.pointsActive)} label={t("impact.community.pointsActive")} />
            <StatTile icon={PackageCheckIcon} value={value(month.rescues.toLocaleString("en-US"))} label={t("impact.month.rescues")} />
            <StatTile
              icon={SparklesIcon}
              value={value(formatKg(month.kgFood))}
              label={t("impact.kgTile")}
              estimate
              className="col-span-2"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <PrototypeDataBadge />
            <EstimateHelp />
          </div>
        </CardContent>
      </Card>

      <Card id="zero-waste-wall" className="scroll-mt-20">
        <CardHeader>
          <h2 className="text-lg font-semibold leading-snug">{t("impact.wall.title")}</h2>
          <p className="text-sm text-muted-foreground">{t("impact.wall.publicHint")}</p>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          {wall.length === 0 ? (
            <p className="text-sm text-muted-foreground">{t("impact.wall.empty")}</p>
          ) : (
            <ul className="flex flex-col divide-y">
              {wall.map((w) => (
                <li key={w.donorId} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <StoreIcon aria-hidden className="size-5 shrink-0 text-primary" />
                  <span className="flex flex-1 flex-col">
                    <span className="font-medium">{w.donor!.name}</span>
                    <span className="text-sm text-muted-foreground">{t(areaKey(w.donor!.area))}</span>
                  </span>
                  <span className="text-end text-sm tabular-nums">{t("impact.wall.meals", { meals: w.meals })}</span>
                </li>
              ))}
            </ul>
          )}
          <PrototypeDataBadge className="self-start" />
        </CardContent>
      </Card>
    </div>
  );
}
