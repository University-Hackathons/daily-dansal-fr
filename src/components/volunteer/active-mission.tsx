"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BikeIcon,
  ConstructionIcon,
  SearchXIcon,
} from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { listingName } from "@/components/shared/notifications/notification-text";
import { SafetyClock } from "@/components/shared/safety-clock";
import { StatusBadge } from "@/components/shared/status-badge";
import { SvgMap } from "@/components/shared/svg-map";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DANSAL_POINTS, DEMO_PERSONAS, getDonor } from "@/lib/data";
import { formatSlTime } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import {
  personaVolunteer,
  useRescueHydrated,
  useRescueStore,
  volunteerActive,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

const Loading = ({ label }: { label: string }) => (
  <PageContainer>
    <div role="status" className="flex flex-col gap-4">
      <span className="sr-only">{label}</span>
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-48 w-full" />
    </div>
  </PageContainer>
);

/** List of Hashini's accepted missions (matched or picked up). */
export function ActiveMissions() {
  const t = useT();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const listings = state.listings;
  const active = useMemo(
    () => volunteerActive(state, DEMO_PERSONAS.volunteer),
    [state],
  );
  if (!hydrated) return <Loading label={t("volunteer.missions.loading")} />;
  return (
    <PageContainer
      title={t("volunteer.active.title")}
      description={t("volunteer.active.description")}
    >
      {active.length === 0 ? (
        <EmptyState
          icon={BikeIcon}
          title={t("volunteer.active.empty")}
          action={
            <Link
              href="/volunteer"
              className={cn(buttonVariants({ variant: "outline" }), "h-11")}
            >
              {t("volunteer.active.findMissions")}
            </Link>
          }
        />
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {active.map((r) => {
            const point = DANSAL_POINTS.find((p) => p.id === r.pointId);
            return (
              <li key={r.id}>
                <Link
                  href={`/volunteer/active/${r.id}`}
                  className="flex min-h-11 flex-col gap-1 rounded-xl p-4 ring-1 ring-foreground/10 transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <span className="flex flex-wrap items-center gap-2 font-medium">
                    {getDonor(r.donorId)?.name}
                    <ArrowRightIcon
                      aria-label={t("volunteer.missions.to")}
                      className="size-4"
                    />
                    {point?.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {listingName(listings[r.listingId], t)} ·{" "}
                    {t("volunteer.missions.deliverBy", {
                      time: formatSlTime(r.safeUntil),
                    })}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </PageContainer>
  );
}

/** One accepted mission: placeholder until F08 adds check-in, pickup and delivery. */
export function ActiveMission({ id }: { id: string }) {
  const t = useT();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const rescue = state.rescues[id];
  const me = useMemo(() => personaVolunteer(state), [state]);

  if (!hydrated) return <Loading label={t("volunteer.missions.loading")} />;
  const back = (
    <Link
      href="/volunteer"
      className={cn(
        buttonVariants({ variant: "ghost" }),
        "-ms-2 h-11 self-start px-2",
      )}
    >
      <ArrowLeftIcon aria-hidden data-icon="inline-start" />
      {t("volunteer.active.back")}
    </Link>
  );
  if (!rescue || rescue.volunteerId !== DEMO_PERSONAS.volunteer) {
    return (
      <PageContainer>
        {back}
        <EmptyState icon={SearchXIcon} title={t("volunteer.active.notFound")} />
      </PageContainer>
    );
  }
  const listing = state.listings[rescue.listingId];
  const donor = getDonor(rescue.donorId);
  const point = DANSAL_POINTS.find((p) => p.id === rescue.pointId);

  return (
    <PageContainer>
      {back}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-4">
          <header className="flex flex-col gap-2">
            <h2 className="flex flex-wrap items-center gap-2 text-2xl font-semibold tracking-tight">
              {donor?.name}
              <ArrowRightIcon
                aria-label={t("volunteer.missions.to")}
                className="size-5"
              />
              {point?.name}
            </h2>
            <div>
              <StatusBadge status={rescue.status} />
            </div>
          </header>
          <SafetyClock
            cookedAt={listing.cookedAt}
            storage={listing.storage}
            now={now}
            size="lg"
          />
          <EmptyState
            icon={ConstructionIcon}
            title={t("volunteer.active.placeholderTitle")}
            description={t("volunteer.active.placeholderBody")}
          />
        </div>
        <Card className="self-start">
          <CardHeader>
            <CardTitle className="text-base">
              {t("volunteer.active.plan")}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 text-sm">
            <p>
              {listingName(listing, t)} ·{" "}
              {t("volunteer.missions.portions", { count: listing.portions })}
            </p>
            {rescue.pickupEta ? (
              <p>
                {t("volunteer.missions.pickup", {
                  time: formatSlTime(rescue.pickupEta),
                })}
              </p>
            ) : null}
            <p>
              {t("volunteer.missions.deliverBy", {
                time: formatSlTime(rescue.safeUntil),
              })}
            </p>
            {donor && point ? (
              <SvgMap
                donor={{ location: donor.location, label: donor.name }}
                point={{ location: point.location, label: point.name }}
                route={me.route}
              />
            ) : null}
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
