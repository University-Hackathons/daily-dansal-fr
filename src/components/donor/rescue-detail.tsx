"use client";

import { useMemo } from "react";
import Link from "next/link";
import { RescueExceptions } from "./rescue-exceptions";
import { ArrowLeftIcon, BikeIcon, ClockIcon, HeartHandshakeIcon, MapPinnedIcon, SearchXIcon, SparklesIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { foodItemLabel, listingName } from "@/components/shared/notifications/notification-text";
import { SafetyClock } from "@/components/shared/safety-clock";
import { StatusBadge } from "@/components/shared/status-badge";
import { SvgMap } from "@/components/shared/svg-map";
import { WhyThisMatch } from "@/components/shared/why-this-match";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DANSAL_POINTS, VOLUNTEERS, getDonor } from "@/lib/data";
import { formatSlTime } from "@/lib/engine/time";
import type { TFunction } from "@/lib/i18n/language-provider";
import { useT } from "@/lib/i18n/use-t";
import {
  assuranceRecord,
  rescueTimeline,
  useRescueHydrated,
  useRescueStore,
  type Rescue,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { HandoverPanel } from "./rescue/handover-panel";
import { MessageDialog } from "./rescue/message-dialog";
import { StatusTimeline } from "./rescue/status-timeline";

const findVolunteer = (id?: string) => VOLUNTEERS.find((v) => v.id === id);
const findPoint = (id?: string) => DANSAL_POINTS.find((p) => p.id === id);
const firstName = (name = "") => name.split(" ")[0];

function headline(rescue: Rescue, t: TFunction): string {
  const volunteer = firstName(findVolunteer(rescue.volunteerId ?? rescue.offer?.volunteerId)?.name);
  const point = findPoint(rescue.pointId)?.name ?? "";
  switch (rescue.status) {
    case "listed":
      return rescue.offer
        ? t("donor.rescue.headline.offered", { volunteer })
        : t("donor.rescue.headline.listed");
    case "matched":
      return t("donor.rescue.headline.matched", { volunteer, eta: rescue.pickupEta ? formatSlTime(rescue.pickupEta) : "" });
    case "picked_up":
      return t("donor.rescue.headline.picked_up", { volunteer, time: rescue.pickedUpAt ? formatSlTime(rescue.pickedUpAt) : "" });
    case "delivered":
      return t("donor.rescue.headline.delivered", { point });
    case "confirmed":
      return t("donor.rescue.headline.confirmed", { point, meals: rescue.servings ?? 0 });
    case "rejected_at_hub":
      return t("donor.rescue.headline.rejected_at_hub", { point });
    default:
      return t(`donor.rescue.headline.${rescue.status}`);
  }
}

const BackLink = ({ label }: { label: string }) => (
  <Link href="/donor" className={cn(buttonVariants({ variant: "ghost" }), "-ms-2 h-11 self-start px-2")}>
    <ArrowLeftIcon aria-hidden data-icon="inline-start" />
    {label}
  </Link>
);

/**
 * One rescue, donor view.
 * Phones: Safety Clock, status, timeline, then match details (volunteer,
 * Point, "Why this match?" collapsible), map and what was listed.
 * From 1024px: main column (Safety Clock, timeline, map, details) and a side
 * panel (volunteer card, destination Point, "Why this match?" always open).
 */
export function DonorRescueDetail({ id }: { id: string }) {
  const t = useT();
  const hydrated = useRescueHydrated();
  const rescues = useRescueStore((s) => s.rescues);
  const listings = useRescueStore((s) => s.listings);
  const handoverLogs = useRescueStore((s) => s.handoverLogs);
  const eventLog = useRescueStore((s) => s.eventLog);
  const record = useMemo(
    () => assuranceRecord({ rescues, listings, handoverLogs }, id),
    [rescues, listings, handoverLogs, id],
  );
  const timeline = useMemo(() => rescueTimeline({ rescues, eventLog }, id), [rescues, eventLog, id]);

  if (!hydrated) {
    return (
      <PageContainer>
        <div role="status" className="flex flex-col gap-4">
          <span className="sr-only">{t("donor.rescue.loading")}</span>
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-40 w-full" />
        </div>
      </PageContainer>
    );
  }

  if (!record) {
    return (
      <PageContainer>
        <BackLink label={t("donor.rescue.back")} />
        <EmptyState icon={SearchXIcon} title={t("donor.rescue.notFound")} description={t("donor.rescue.notFoundBody")} />
      </PageContainer>
    );
  }

  const { rescue, listing, checkin, donorHandover, volunteerPickup } = record;
  const offer = rescue.offer;
  const volunteer = findVolunteer(rescue.volunteerId ?? offer?.volunteerId);
  const point = findPoint(rescue.pointId ?? offer?.pointId);
  const donor = getDonor(rescue.donorId);
  const assigned = rescue.volunteerId !== undefined;
  const volunteerFirst = firstName(volunteer?.name);
  const none = t("donor.rescue.none");
  const showHandover = rescue.status === "matched" && checkin !== undefined;

  const notes = {
    matched: [
      checkin ? t("donor.rescue.timeline.checkin", { volunteer: volunteerFirst, time: formatSlTime(checkin.at) }) : null,
      donorHandover ? t("donor.rescue.timeline.handover", { time: formatSlTime(donorHandover.at) }) : null,
    ].filter((n): n is string => n !== null),
    picked_up: volunteerPickup ? [t("donor.rescue.timeline.scanned", { volunteer: volunteerFirst })] : [],
  };

  const aside = (
    <div className="flex min-w-0 flex-col gap-4">
      {volunteer ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">
              {assigned ? t("donor.rescue.volunteer.title") : t("donor.rescue.volunteer.offeredTitle")}
            </CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="flex size-11 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary"
              >
                {volunteerFirst.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="font-semibold">{volunteerFirst}</p>
                <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <BikeIcon aria-hidden className="size-4" />
                  {t(`lab.vehicle.${volunteer.vehicle}`)}
                </p>
              </div>
            </div>
            <p className="flex items-center gap-2 text-sm">
              <ClockIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              {rescue.pickedUpAt
                ? t("donor.rescue.volunteer.collected", { time: formatSlTime(rescue.pickedUpAt) })
                : assigned
                  ? t("donor.rescue.volunteer.eta", { time: rescue.pickupEta ? formatSlTime(rescue.pickupEta) : "" })
                  : t("donor.rescue.volunteer.offered", { time: offer ? formatSlTime(offer.pickupEta) : "" })}
            </p>
            {assigned && !rescue.deliveredAt ? <MessageDialog volunteerName={volunteerFirst} /> : null}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent>
            <p className="text-sm text-muted-foreground">{t("donor.rescue.match.waiting")}</p>
          </CardContent>
        </Card>
      )}

      {point ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("donor.rescue.point.title")}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2 text-sm">
            <p className="flex items-center gap-2 font-semibold">
              <MapPinnedIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
              {point.name}
            </p>
            {rescue.deliveredAt ? (
              <p>{t("donor.rescue.point.delivered", { time: formatSlTime(rescue.deliveredAt) })}</p>
            ) : rescue.arrivesAt || offer?.arrivesAt ? (
              <p>{t("donor.rescue.point.arrives", { time: formatSlTime(rescue.arrivesAt ?? offer?.arrivesAt ?? "") })}</p>
            ) : null}
            <p className="flex items-start gap-2 text-muted-foreground">
              <HeartHandshakeIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
              {t("donor.rescue.point.openToAll")}
            </p>
          </CardContent>
        </Card>
      ) : null}

      {volunteer ? (
        <div data-tour="why-match">
          <WhyThisMatch
            score={rescue.matchScore ?? offer?.score}
            factors={rescue.matchFactors ?? offer?.factors}
            reasons={rescue.matchReasons ?? offer?.reasons ?? []}
          />
        </div>
      ) : null}
    </div>
  );

  return (
    <PageContainer
      title={listingName(listing, t)}
      description={t("donor.rescue.listedAt", { time: formatSlTime(listing.createdAt), portions: listing.portions })}
    >
      <BackLink label={t("donor.rescue.back")} />
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_22rem] lg:grid-rows-[repeat(7,auto)_1fr] lg:gap-6">
        <div className="min-w-0 lg:col-start-1" data-tour="safety-clock">
          <SafetyClock cookedAt={listing.cookedAt} storage={listing.storage} size="lg" headingLevel="h2" />
        </div>

        <Card className="lg:col-start-1">
          <CardContent className="flex flex-col gap-2">
            <StatusBadge status={rescue.status} />
            <p role="status" className="text-lg font-medium">
              {headline(rescue, t)}
            </p>
            {rescue.status === "confirmed" ? (
              <Link
                href={`/donor/impact/${rescue.id}`}
                className={cn(buttonVariants({ size: "lg" }), "mt-2 h-11 self-start")}
              >
                <SparklesIcon aria-hidden data-icon="inline-start" />
                {t("impact.seeImpactCard")}
              </Link>
            ) : null}
          </CardContent>
        </Card>

        <div className="min-w-0 lg:col-start-1 empty:hidden">
          <RescueExceptions rescue={rescue} dish={listingName(listing, t)} />
        </div>

        {showHandover && checkin ? (
          <div className="min-w-0 lg:col-start-1">
            <HandoverPanel
              rescue={rescue}
              listing={listing}
              volunteerName={volunteerFirst}
              checkin={checkin}
              donorHandover={donorHandover}
            />
          </div>
        ) : null}

        <div className="min-w-0 lg:col-start-1">
          <StatusTimeline steps={timeline} notes={notes} />
        </div>

        <aside aria-label={t("donor.rescue.match.panel")} className="min-w-0 lg:col-start-2 lg:row-span-8 lg:row-start-1">
          {aside}
        </aside>

        {donor && point ? (
          <section aria-label={t("map.title")} className="min-w-0 lg:col-start-1">
            <SvgMap
              donor={{ location: donor.location, label: donor.name }}
              point={{ location: point.location, label: point.name }}
              route={volunteer?.route}
            />
          </section>
        ) : null}

        <Card className="lg:col-start-1">
          <CardHeader>
            <CardTitle className="text-base">{t("donor.rescue.details")}</CardTitle>
          </CardHeader>
          <CardContent>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <dt className="text-sm text-muted-foreground">{t("donor.new.draft.items")}</dt>
                <dd className="mt-1 flex flex-wrap gap-2">
                  {listing.items?.length
                    ? listing.items.map((item, index) => (
                        <Badge key={index} variant="secondary">
                          {foodItemLabel(item, t)}
                        </Badge>
                      ))
                    : listingName(listing, t)}
                </dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">{t("donor.new.draft.portions")}</dt>
                <dd className="font-medium tabular-nums">{listing.portions}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">{t("donor.new.safety.storage")}</dt>
                <dd className="font-medium">{t(`data.storage.${listing.storage}`)}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">{t("donor.new.draft.diet")}</dt>
                <dd>{listing.dietTags?.length ? listing.dietTags.map((d) => t(`data.diet.${d}`)).join(", ") : none}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">{t("donor.new.draft.allergens")}</dt>
                <dd>
                  {listing.allergens?.length ? listing.allergens.map((a) => t(`data.allergens.${a}`)).join(", ") : none}
                </dd>
              </div>
              {listing.notes ? (
                <div className="sm:col-span-2">
                  <dt className="text-sm text-muted-foreground">{t("donor.new.safety.notes")}</dt>
                  <dd>{listing.notes}</dd>
                </div>
              ) : null}
            </dl>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
