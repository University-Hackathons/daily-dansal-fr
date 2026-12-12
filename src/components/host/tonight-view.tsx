"use client";

import dynamic from "next/dynamic";
import { useMemo, useState, type ReactNode } from "react";
import { MessageSquareTextIcon, PackageIcon, TruckIcon, UtensilsIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { listingName } from "@/components/shared/notifications/notification-text";
import { SafetyClock } from "@/components/shared/safety-clock";
import { StatTile } from "@/components/shared/stat-tile";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DANSAL_POINTS, DEMO_PERSONAS, VOLUNTEERS, getDonor } from "@/lib/data";
import { formatSlTime } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import type { TFunction } from "@/lib/i18n/language-provider";
import { hostStats, hostTonight, useRescueHydrated, useRescueStore, type Rescue, type StoredListing } from "@/lib/store/rescue-store";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getDemoNow } from "@/lib/store/clock-store";
import { ArrivalCheck } from "./arrival-check";
import { CollectRequests } from "./collect-requests";
import { allergenLabels, dietLabels } from "./listing-tags";
import { PrivacyNote } from "./privacy-note";

// Loaded on first use: most visits never accept food.
const Confetti = dynamic(() => import("./confetti").then((m) => m.Confetti), { ssr: false });

const POINT_ID = DEMO_PERSONAS.host;
const firstName = (name?: string) => name?.split(" ")[0] ?? "";

function Chips({ items, none, tone }: { items: string[]; none: string; tone?: "warn" }) {
  if (items.length === 0) return <span className="text-muted-foreground">{none}</span>;
  return (
    <ul className="flex flex-wrap gap-1">
      {items.map((item) => (
        <li key={item}>
          <Badge variant="outline" className={tone === "warn" ? "bg-warning/15 ring-1 ring-warning/40" : undefined}>
            {item}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

/** "⚠ Check on arrival", with the items the donor confirmed (allergens, time out of the fridge...). */
function ScreeningFlag({ rescue, t }: { rescue: Rescue; t: TFunction }) {
  if (rescue.screening?.level !== "check") return null;
  return (
    <span className="inline-flex flex-col gap-0.5 rounded-md bg-warning/15 px-2 py-1 text-xs ring-1 ring-warning/40">
      <span className="font-medium">{t("host.tonight.checkOnArrival")}</span>
      {rescue.checkOnArrival?.map((r) => (
        <span key={r.key}>{t(r.key, r.vars)}</span>
      ))}
    </span>
  );
}

/** "Arrived 20:12" (waiting for the check) or "ETA 20:40". */
function when(rescue: Rescue, t: TFunction) {
  return rescue.status === "delivered"
    ? t("host.tonight.arrived", { time: formatSlTime(rescue.deliveredAt ?? rescue.updatedAt) })
    : t("host.tonight.eta", { time: rescue.arrivesAt ? formatSlTime(rescue.arrivesAt) : "—" });
}

/**
 * Tonight at St. Anne's Hall. Desktop-first: four stat tiles, then a table of
 * incoming rescues. Below 1024px: tiles in two columns, then cards. Demand
 * is an anonymous count from SMS replies, never names or numbers.
 */
export function TonightView() {
  const t = useT();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const [burst, setBurst] = useState(0);
  const collected = useRescueStore((s) => s.hostCollected);
  const rows = useMemo(() => hostTonight(state, POINT_ID), [state]);
  const stats = useMemo(() => hostStats(state, POINT_ID), [state]);
  const point = DANSAL_POINTS.find((p) => p.id === POINT_ID)!;
  const none = t("host.tonight.none");

  const parts = (rescue: Rescue) => {
    const listing: StoredListing = state.listings[rescue.listingId];
    const donor = getDonor(rescue.donorId)?.name ?? "";
    const volunteer = VOLUNTEERS.find((v) => v.id === rescue.volunteerId)?.name;
    const action: ReactNode =
      rescue.collector === "host" && rescue.status === "matched" ? (
        <Button
          className="h-11"
          onClick={() => {
            if (collected(rescue.id, POINT_ID, getDemoNow())) toast.success(t("exceptions.collect.backDone"));
            else toast.error(t("exceptions.failed"));
          }}
        >
          {t("exceptions.collect.back")}
        </Button>
      ) : rescue.status === "delivered" ? (
        <ArrivalCheck
          rescue={rescue}
          listing={listing}
          donorName={donor}
          volunteerName={firstName(volunteer)}
          onAccepted={() => setBurst((b) => b + 1)}
        />
      ) : (
        <StatusBadge status={rescue.status} />
      );
    return { listing, donor, action };
  };

  return (
    <PageContainer
      width="wide"
      title={t("host.tonight.title", { point: point.name })}
      description={t("host.tonight.description", { until: point.hours.end })}
    >
      <Confetti burst={burst} />
      <section aria-label={t("host.tonight.summary")} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatTile icon={TruckIcon} value={hydrated ? stats.arrivals : "–"} label={t("host.tonight.stats.arrivals")} />
        <StatTile icon={PackageIcon} value={hydrated ? stats.portions : "–"} label={t("host.tonight.stats.portions")} />
        <StatTile
          icon={MessageSquareTextIcon}
          value={stats.peopleExpected}
          label={t("host.tonight.stats.people")}
          estimate={t("host.tonight.stats.peopleHow")}
        />
        <StatTile icon={UtensilsIcon} value={hydrated ? stats.servedTonight : "–"} label={t("host.tonight.stats.served")} />
      </section>

      <CollectRequests />

      <section aria-labelledby="host-incoming" className="flex flex-col gap-3" data-tour="host-incoming">
        <h3 id="host-incoming" className="text-lg font-semibold">
          {t("host.tonight.incoming")}
        </h3>
        {!hydrated ? (
          <div role="status">
            <span className="sr-only">{t("host.tonight.loading")}</span>
            <Skeleton className="h-48 w-full" />
          </div>
        ) : rows.length === 0 ? (
          <EmptyState icon={TruckIcon} title={t("host.tonight.empty")} description={t("host.tonight.emptyBody")} />
        ) : (
          <>
            {/* Desktop: table for scanning. */}
            <div className="hidden xl:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("host.tonight.cols.when")}</TableHead>
                    <TableHead>{t("host.tonight.cols.donor")}</TableHead>
                    <TableHead>{t("host.tonight.cols.items")}</TableHead>
                    <TableHead className="text-end">{t("host.tonight.cols.portions")}</TableHead>
                    <TableHead>{t("host.tonight.cols.diet")}</TableHead>
                    <TableHead>{t("host.tonight.cols.allergens")}</TableHead>
                    <TableHead>{t("host.tonight.cols.safety")}</TableHead>
                    <TableHead>
                      <span className="sr-only">{t("host.tonight.cols.action")}</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map((rescue) => {
                    const { listing, donor, action } = parts(rescue);
                    return (
                      <TableRow key={rescue.id} className={rescue.status === "delivered" ? "bg-primary/5" : undefined}>
                        <TableCell className="font-medium whitespace-nowrap">{when(rescue, t)}</TableCell>
                        <TableCell>{donor}</TableCell>
                        <TableCell className="max-w-48 whitespace-normal">
                          <div className="flex flex-col items-start gap-1">
                            {listingName(listing, t)}
                            <ScreeningFlag rescue={rescue} t={t} />
                          </div>
                        </TableCell>
                        <TableCell className="text-end tabular-nums">{listing.portions}</TableCell>
                        <TableCell className="whitespace-normal">
                          <Chips items={dietLabels(listing, t)} none={none} />
                        </TableCell>
                        <TableCell className="whitespace-normal">
                          <Chips items={allergenLabels(listing, t)} none={none} tone="warn" />
                        </TableCell>
                        <TableCell className="min-w-56 whitespace-normal">
                          <SafetyClock cookedAt={listing.cookedAt} storage={listing.storage} now={now} size="sm" />
                        </TableCell>
                        <TableCell className="text-end">{action}</TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>

            {/* Below 1280px (sidebar takes room): cards. */}
            <ul className="grid gap-3 md:grid-cols-2 xl:hidden">
              {rows.map((rescue) => {
                const { listing, donor, action } = parts(rescue);
                return (
                  <li key={rescue.id}>
                    <Card className={rescue.status === "delivered" ? "h-full ring-primary/40" : "h-full"}>
                      <CardContent className="flex flex-col gap-3">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-semibold">{when(rescue, t)}</p>
                          <p className="text-sm text-muted-foreground">{donor}</p>
                        </div>
                        <p>
                          {listingName(listing, t)} · {t("volunteer.missions.portions", { count: listing.portions })}
                        </p>
                        <ScreeningFlag rescue={rescue} t={t} />
                        <dl className="grid grid-cols-[auto_1fr] items-start gap-x-3 gap-y-2 text-sm">
                          <dt className="text-muted-foreground">{t("host.tonight.cols.diet")}</dt>
                          <dd>
                            <Chips items={dietLabels(listing, t)} none={none} />
                          </dd>
                          <dt className="text-muted-foreground">{t("host.tonight.cols.allergens")}</dt>
                          <dd>
                            <Chips items={allergenLabels(listing, t)} none={none} tone="warn" />
                          </dd>
                        </dl>
                        <SafetyClock cookedAt={listing.cookedAt} storage={listing.storage} now={now} size="sm" />
                        <div className="flex justify-end">{action}</div>
                      </CardContent>
                    </Card>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </section>
      <PrivacyNote />
    </PageContainer>
  );
}
