"use client";

import { useId, useMemo } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ChevronRightIcon, LeafIcon, PackageCheckIcon, SparklesIcon, UtensilsIcon } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { listingName } from "@/components/shared/notifications/notification-text";
import { StatTile } from "@/components/shared/stat-tile";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDateLabels } from "@/hooks/use-date-labels";
import { useDemoNow } from "@/hooks/use-demo-now";
import { DEMO_PERSONAS, getDonor } from "@/lib/data";
import { slClock } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { usePreferences } from "@/lib/store/preferences";
import { badgesFor, donorMonthImpact, IMPACT_CHART_WEEKS, useRescueHydrated, useRescueStore } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { EstimateHelp } from "./estimate-help";
import { formatKg as kg } from "./format";
import { PrototypeDataBadge } from "./prototype-data-badge";

const MealsWeekChart = dynamic(() => import("./meals-week-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-60 w-full" />,
});

/**
 * /donor/impact: Sunrise Bakery's month. Stat tiles (meals counted by the
 * host; kg and CO2e labelled estimates), meals per week (chart, or a table in
 * low-data mode), Zero-Waste Week progress, the opt-in Wall toggle and the
 * Impact cards. Phones: stacked. From 1024px: chart beside the tiles.
 */
export function ImpactMonthView() {
  const t = useT();
  const id = useId();
  const now = useDemoNow();
  const labels = useDateLabels();
  const hydrated = useRescueHydrated();
  const lowData = usePreferences((s) => s.lowDataMode);
  const state = useRescueStore();
  const setWallOptIn = useRescueStore((s) => s.setWallOptIn);
  const donor = getDonor(DEMO_PERSONAS.donor)!;
  const month = useMemo(() => donorMonthImpact(state, donor.id, now), [state, donor.id, now]);
  const zeroWaste = useMemo(
    () => badgesFor(state, donor.id, "donor", now).find((b) => b.badge.id === "zero-waste-week"),
    [state, donor.id, now],
  );
  const value = (v: string | number) => (hydrated ? v : "–");
  const rows = month.weeks.map((w) => ({ label: labels.day(w.week), meals: w.meals }));
  const seriesLabel = t("impact.month.mealsCol");

  const table = (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("impact.month.weekCol")}</TableHead>
          <TableHead className="text-end">{seriesLabel}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r.label}>
            <TableCell>{t("impact.month.weekOf", { date: r.label })}</TableCell>
            <TableCell className="text-end tabular-nums">{r.meals}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <PageContainer
      title={t("impact.month.title")}
      description={t("impact.month.description", { donor: donor.name, month: labels.month(month.month) })}
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
        <PrototypeDataBadge />
        <EstimateHelp />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section aria-label={t("impact.month.summary")} className="grid grid-cols-2 gap-3">
          <StatTile icon={UtensilsIcon} value={value(month.meals)} label={t("impact.month.meals")} />
          <StatTile icon={PackageCheckIcon} value={value(month.rescues)} label={t("impact.month.rescues")} />
          <StatTile
            icon={SparklesIcon}
            value={value(kg(month.kgFood))}
            label={t("impact.kgTile")}
            estimate
          />
          <StatTile
            icon={LeafIcon}
            value={value(kg(month.kgCo2e))}
            label={t("impact.co2Tile")}
            estimate
          />
        </section>

        <Card>
          <CardHeader>
            <h2 className="font-semibold">{t("impact.month.chartTitle")}</h2>
            <p className="text-sm text-muted-foreground">
              {t("impact.month.chartHint", { weeks: IMPACT_CHART_WEEKS })}
            </p>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {!hydrated ? (
              <Skeleton className="h-60 w-full" />
            ) : lowData ? (
              <>
                <p className="text-sm text-muted-foreground">{t("impact.month.lowData")}</p>
                {table}
              </>
            ) : (
              <>
                <MealsWeekChart rows={rows} seriesLabel={seriesLabel} />
                <div className="sr-only [&_[data-slot=table-container]]:overflow-visible">{table}</div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">
        {zeroWaste ? (
          <Card>
            <CardHeader>
              <h2 className="flex flex-wrap items-center gap-2 font-semibold">
                {t("data.badges.zeroWasteWeek.name")}
                {hydrated && zeroWaste.unlocked ? <Badge>{t("impact.month.earned")}</Badge> : null}
              </h2>
              <p className="text-sm text-muted-foreground">{t("data.badges.zeroWasteWeek.description")}</p>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Progress
                value={(zeroWaste.current / zeroWaste.target) * 100}
                aria-label={t("impact.month.badgeProgress", { count: zeroWaste.current, target: zeroWaste.target })}
              />
              <p className="text-sm tabular-nums">
                {value(t("impact.month.badgeProgress", { count: zeroWaste.current, target: zeroWaste.target }))}
              </p>
            </CardContent>
          </Card>
        ) : null}

        <Card>
          <CardHeader>
            <h2 className="font-semibold">{t("impact.wall.title")}</h2>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-start justify-between gap-4">
              <label htmlFor={`${id}-wall`} className="flex cursor-pointer flex-col gap-1">
                <span className="font-medium">{t("impact.wall.label")}</span>
                <span className="text-sm text-muted-foreground">{t("impact.wall.hint")}</span>
              </label>
              <Switch
                id={`${id}-wall`}
                checked={month.onWall}
                disabled={!hydrated}
                onCheckedChange={(on) => {
                  setWallOptIn(donor.id, on);
                  if (on) toast.success(t("impact.wall.nowOn", { donor: donor.name }));
                  else toast(t("impact.wall.nowOff"));
                }}
              />
            </div>
            <Link href="/community#zero-waste-wall" className="inline-flex min-h-11 items-center self-start text-sm font-medium underline underline-offset-4">
              {t("impact.wall.see")}
            </Link>
          </CardContent>
        </Card>
      </div>

      <section aria-labelledby={`${id}-cards`} className="flex flex-col gap-3">
        <h2 id={`${id}-cards`} className="text-lg font-semibold">
          {t("impact.month.cardsTitle")}
        </h2>
        {!hydrated ? (
          <Skeleton className="h-20 w-full" />
        ) : month.cards.length === 0 ? (
          <EmptyState icon={SparklesIcon} title={t("impact.month.cardsEmpty")} description={t("impact.month.cardsEmptyBody")} />
        ) : (
          <ul className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {month.cards.map((r) => (
              <li key={r.id}>
                <Link
                  href={`/donor/impact/${r.id}`}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-xl bg-card p-4 no-underline ring-1 ring-foreground/10 transition-colors hover:bg-muted",
                    "outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  )}
                >
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span className="font-medium">
                      {t("impact.month.cardLine", { meals: r.servings ?? 0, dish: listingName(state.listings[r.listingId], t) })}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {labels.day(slClock(r.confirmedAt ?? r.updatedAt).date)}
                    </span>
                  </span>
                  <ChevronRightIcon aria-hidden className="size-4 text-muted-foreground" />
                  <span className="sr-only">{t("impact.month.open")}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageContainer>
  );
}
