"use client";

import { useMemo } from "react";
import { CalendarClockIcon, HourglassIcon, InfoIcon, TrophyIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { listingName } from "@/components/shared/notifications/notification-text";
import { StatTile } from "@/components/shared/stat-tile";
import { StatusBadge } from "@/components/shared/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { POINTS_RULES } from "@/lib/engine/points";
import { formatSlTime, slClock } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { pendingPointsFor, pointsSummary, useRescueHydrated, useRescueStore } from "@/lib/store/rescue-store";

/** "Fri 11 Dec, 20:05" kept short and locale-neutral (24-hour, like the rest of the app). */
const when = (at: string) => `${slClock(at).date.slice(5).replace("-", "/")} · ${formatSlTime(at)}`;

/**
 * Points for a donor or volunteer: total, today against the daily cap,
 * rescues still waiting for the host, and the ledger. Points are written
 * only when a host confirms safe receipt (CLAUDE.md rule 5).
 */
export function PointsPanel({ personId, role }: { personId: string; role: "donor" | "volunteer" }) {
  const t = useT();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const summary = useMemo(() => pointsSummary(state, personId, now), [state, personId, now]);
  const pending = useMemo(() => pendingPointsFor(state, personId, role), [state, personId, role]);
  const cap = POINTS_RULES.dailyCap;

  return (
    <section aria-labelledby="points-title" className="flex flex-col gap-4">
      <h2 id="points-title" className="text-lg font-semibold">
        {t("gamification.points.title")}
      </h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        <StatTile icon={TrophyIcon} value={hydrated ? summary.total : "–"} label={t("gamification.points.total")} />
        <StatTile
          icon={CalendarClockIcon}
          value={hydrated ? `${summary.today}/${cap}` : "–"}
          label={t("gamification.points.today")}
        />
        <StatTile
          icon={HourglassIcon}
          value={hydrated ? pending.length : "–"}
          label={t("gamification.points.pendingCount")}
          className="col-span-2 lg:col-span-1"
        />
      </div>

      {hydrated && summary.capReached ? (
        <p role="status" className="flex items-start gap-3 rounded-xl bg-warning/15 p-4 text-sm ring-1 ring-warning/40">
          <InfoIcon aria-hidden className="mt-0.5 size-5 shrink-0" />
          <span>
            <strong className="block">{t("gamification.points.capTitle", { cap })}</strong>
            {t("gamification.points.capBody")}
          </span>
        </p>
      ) : null}

      {hydrated && pending.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("gamification.points.pendingTitle")}</CardTitle>
            <p className="text-sm text-muted-foreground">{t("gamification.points.pendingHint")}</p>
          </CardHeader>
          <CardContent>
            <ul className="flex flex-col divide-y">
              {pending.map(({ rescue, upTo }) => (
                <li key={rescue.id} className="flex flex-wrap items-center justify-between gap-2 py-3 first:pt-0 last:pb-0">
                  <span className="font-medium">{listingName(state.listings[rescue.listingId], t)}</span>
                  <span className="flex items-center gap-2 text-sm">
                    <StatusBadge status={rescue.status} />
                    <span className="text-muted-foreground">{t("gamification.points.upTo", { points: upTo })}</span>
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}

      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t("gamification.points.ledger")}</CardTitle>
          <p className="text-sm text-muted-foreground">{t("gamification.points.ledgerHint")}</p>
        </CardHeader>
        <CardContent>
          {!hydrated ? (
            <Skeleton className="h-24 w-full" />
          ) : summary.entries.length === 0 ? (
            <EmptyState
              icon={TrophyIcon}
              title={t("gamification.points.emptyTitle")}
              description={t("gamification.points.emptyBody")}
            />
          ) : (
            <>
              <div className="hidden md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("gamification.points.cols.when")}</TableHead>
                      <TableHead>{t("gamification.points.cols.rescue")}</TableHead>
                      <TableHead>{t("gamification.points.cols.why")}</TableHead>
                      <TableHead className="text-end">{t("gamification.points.cols.points")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {summary.entries.map((e) => (
                      <TableRow key={e.id}>
                        <TableCell className="whitespace-nowrap tabular-nums">{when(e.at)}</TableCell>
                        <TableCell className="whitespace-normal">
                          {listingName(state.listings[state.rescues[e.rescueId]?.listingId ?? ""], t)}
                        </TableCell>
                        <TableCell className="whitespace-normal text-muted-foreground">
                          {e.reasons.map((r) => t(r.key, r.vars)).join(" ")}
                        </TableCell>
                        <TableCell className="text-end font-semibold tabular-nums">+{e.points}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <ul className="flex flex-col divide-y md:hidden">
                {summary.entries.map((e) => (
                  <li key={e.id} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-medium">
                        {listingName(state.listings[state.rescues[e.rescueId]?.listingId ?? ""], t)}
                      </span>
                      <span className="font-semibold tabular-nums">+{e.points}</span>
                    </div>
                    <span className="text-sm text-muted-foreground tabular-nums">{when(e.at)}</span>
                    <span className="text-sm text-muted-foreground">{e.reasons.map((r) => t(r.key, r.vars)).join(" ")}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
