"use client";

import { useMemo } from "react";
import dynamic from "next/dynamic";
import { CalendarDaysIcon, UtensilsIcon } from "lucide-react";
import { PageContainer } from "@/components/shared/layout";
import { StatTile } from "@/components/shared/stat-tile";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { weekdayShortKey } from "@/components/volunteer/labels";
import { DEMO_PERSONAS } from "@/lib/data";
import type { Weekday } from "@/lib/data/types";
import { useT } from "@/lib/i18n/use-t";
import type { TFunction } from "@/lib/i18n/language-provider";
import { usePreferences } from "@/lib/store/preferences";
import { servingsByNight, useRescueHydrated, useRescueStore } from "@/lib/store/rescue-store";
import { PrivacyNote } from "./privacy-note";

const ServingsChart = dynamic(() => import("./servings-chart"), {
  ssr: false,
  loading: () => <Skeleton className="h-64 w-full md:h-72" />,
});

const TONIGHT = "2026-12-11";

/** "Fri 11" in the reader's language. */
function nightLabel(date: string, t: TFunction): string {
  const d = new Date(`${date}T00:00:00Z`);
  return `${t(weekdayShortKey(d.getUTCDay() as Weekday))} ${d.getUTCDate()}`;
}

/**
 * Servings per night at the Point: a bar chart (hidden in low-data mode)
 * with the same numbers as a table. Counts only: no recipient data at all.
 */
export function HistoryView() {
  const t = useT();
  const hydrated = useRescueHydrated();
  const lowData = usePreferences((s) => s.lowDataMode);
  const rescues = useRescueStore((s) => s.rescues);
  const nights = useMemo(() => servingsByNight({ rescues }, DEMO_PERSONAS.host), [rescues]);
  const rows = nights.map((n) => ({ label: nightLabel(n.date, t), servings: n.servings, tonight: n.date === TONIGHT }));
  const past = nights.filter((n) => n.date !== TONIGHT);
  const total = nights.reduce((s, n) => s + n.servings, 0);
  const average = past.length ? Math.round(past.reduce((s, n) => s + n.servings, 0) / past.length) : 0;

  const table = (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>{t("host.history.night")}</TableHead>
          <TableHead className="text-end">{t("host.history.servings")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[...rows].reverse().map((r) => (
          <TableRow key={r.label}>
            <TableCell>
              {r.label}
              {r.tonight ? ` · ${t("host.history.tonight")}` : ""}
            </TableCell>
            <TableCell className="text-end tabular-nums">{r.servings}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );

  return (
    <PageContainer title={t("host.history.title")} description={t("host.history.description")}>
      <section aria-label={t("host.history.summary")} className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatTile icon={UtensilsIcon} value={hydrated ? total : "–"} label={t("host.history.total", { nights: nights.length })} />
        <StatTile icon={CalendarDaysIcon} value={average} label={t("host.history.average")} />
      </section>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("host.history.chartTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          {lowData ? (
            <>
              <p className="text-sm text-muted-foreground">{t("host.history.lowData")}</p>
              {table}
            </>
          ) : (
            <>
              <ServingsChart rows={rows} seriesLabel={t("host.history.servings")} />
              <details>
                <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">
                  {t("host.history.showTable")}
                </summary>
                {table}
              </details>
            </>
          )}
        </CardContent>
      </Card>
      <p className="max-w-prose text-sm text-muted-foreground">{t("host.history.countsOnly")}</p>
      <PrivacyNote />
    </PageContainer>
  );
}
