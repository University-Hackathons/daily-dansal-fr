"use client";

import Link from "next/link";
import { ArrowLeftIcon, SearchXIcon, SparklesIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { foodItemLabel, listingName } from "@/components/shared/notifications/notification-text";
import { SafetyClock } from "@/components/shared/safety-clock";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDemoNow } from "@/hooks/use-demo-now";
import { DANSAL_POINTS, VOLUNTEERS } from "@/lib/data";
import { formatSlTime } from "@/lib/engine/time";
import type { TFunction } from "@/lib/i18n/language-provider";
import { useT } from "@/lib/i18n/use-t";
import { useRescueHydrated, useRescueStore, type Rescue } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

const volunteerName = (id?: string) => VOLUNTEERS.find((v) => v.id === id)?.name ?? "";
const pointName = (id?: string) => DANSAL_POINTS.find((p) => p.id === id)?.name ?? "";
const firstName = (name: string) => name.split(" ")[0];

function headline(rescue: Rescue, t: TFunction): string {
  const volunteer = firstName(volunteerName(rescue.volunteerId ?? rescue.offer?.volunteerId));
  const point = pointName(rescue.pointId);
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

const backLink = (label: string) => (
  <Link href="/donor" className={cn(buttonVariants({ variant: "ghost" }), "-ml-2 h-11 self-start px-2")}>
    <ArrowLeftIcon aria-hidden data-icon="inline-start" />
    {label}
  </Link>
);

/**
 * One rescue from the donor's side: status, Safety Clock and what was listed;
 * from 1024px a side panel explains the (simulated) match.
 */
export function DonorRescueDetail({ id }: { id: string }) {
  const t = useT();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const rescue = useRescueStore((s) => s.rescues[id]);
  const listing = useRescueStore((s) => (rescue ? s.listings[rescue.listingId] : undefined));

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

  if (!rescue || !listing) {
    return (
      <PageContainer>
        {backLink(t("donor.rescue.back"))}
        <EmptyState icon={SearchXIcon} title={t("donor.rescue.notFound")} description={t("donor.rescue.notFoundBody")} />
      </PageContainer>
    );
  }

  const offer = rescue.offer;
  const matchVolunteer = rescue.volunteerId ?? offer?.volunteerId;
  const matchPoint = rescue.pointId ?? offer?.pointId;
  const matchScore = rescue.matchScore ?? offer?.score;
  const matchReasons = rescue.matchReasons ?? offer?.reasons ?? [];
  const none = t("donor.rescue.none");

  return (
    <PageContainer
      title={listingName(listing, t)}
      description={t("donor.rescue.listedAt", { time: formatSlTime(listing.createdAt), portions: listing.portions })}
    >
      {backLink(t("donor.rescue.back"))}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-6">
          <Card>
            <CardContent className="flex flex-col gap-3">
              <StatusBadge status={rescue.status} />
              <p role="status" className="text-lg font-medium">
                {headline(rescue, t)}
              </p>
            </CardContent>
          </Card>

          <SafetyClock cookedAt={listing.cookedAt} storage={listing.storage} now={now} />

          <Card>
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

        <aside aria-labelledby="match-title">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle id="match-title" className="flex items-center gap-2 text-base">
                  <SparklesIcon aria-hidden className="size-4 text-primary" />
                  {t("donor.rescue.match.title")}
                </CardTitle>
                <SimulatedBadge />
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3 text-sm">
              {matchVolunteer ? (
                <>
                  <dl className="grid gap-2">
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-foreground">{t("donor.rescue.match.volunteer")}</dt>
                      <dd className="font-medium">{volunteerName(matchVolunteer)}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-muted-foreground">{t("donor.rescue.match.point")}</dt>
                      <dd className="text-right font-medium">{pointName(matchPoint)}</dd>
                    </div>
                  </dl>
                  {matchScore !== undefined ? (
                    <p className="font-semibold">{t("donor.rescue.match.score", { score: Math.round(matchScore) })}</p>
                  ) : null}
                  <ul className="list-disc space-y-1 ps-5 text-muted-foreground">
                    {matchReasons.map((reason, index) => (
                      <li key={`${reason.key}-${index}`}>{t(reason.key, reason.vars)}</li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="text-muted-foreground">{t("donor.rescue.match.waiting")}</p>
              )}
            </CardContent>
          </Card>
        </aside>
      </div>
    </PageContainer>
  );
}
