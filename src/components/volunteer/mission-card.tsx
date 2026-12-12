"use client";

import {
  ArrowRightIcon,
  ClockIcon,
  RouteIcon,
  UtensilsIcon,
} from "lucide-react";
import { SafetyClock } from "@/components/shared/safety-clock";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { WhyThisMatch } from "@/components/shared/why-this-match";
import { listingName } from "@/components/shared/notifications/notification-text";
import { QueuedNote, SendingLabel } from "@/components/shared/pending-sync";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DANSAL_POINTS, DEMO_PERSONAS, getDonor } from "@/lib/data";
import { predictDifficulty, type Difficulty } from "@/lib/engine/difficulty";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { offerFor, type Rescue, type StoredListing } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

const DIFFICULTY_TONE: Record<Difficulty, string> = {
  easy: "bg-success/15 text-foreground ring-success/40",
  moderate: "bg-warning/15 text-foreground ring-warning/40",
  heavy: "bg-danger/15 text-foreground ring-danger/40",
  new_donor: "bg-primary/10 text-foreground ring-primary/30",
};

export interface MissionCardProps {
  rescue: Rescue;
  listing: StoredListing;
  now: Date;
  onAccept: () => void;
  onDecline: () => void;
  /** Poor connection: "sending"; offline: "queued" in the outbox. */
  pending?: "sending" | "queued";
}

/**
 * One offer on Hashini's way: donor → Point, detour, portions, the simulated
 * difficulty with its reasons, deliver-by time with a small Safety Clock, and
 * a collapsible "Why this match?". Accept is primary; "Not tonight" never
 * counts against her.
 */
export function MissionCard({
  rescue,
  listing,
  now,
  onAccept,
  pending,
  onDecline,
}: MissionCardProps) {
  const t = useT();
  // Her own offer, or her place in an escalation's group offer (first yes wins).
  const offer = offerFor(rescue, DEMO_PERSONAS.volunteer)!;
  const donor = getDonor(rescue.donorId);
  const point = DANSAL_POINTS.find((p) => p.id === offer.pointId);
  const difficulty = donor ? predictDifficulty(listing, donor.history) : null;
  const titleId = `mission-${rescue.id}`;

  return (
    <Card aria-labelledby={titleId} className="@container" data-tour="mission-offer">
      <CardHeader className="gap-2">
        <CardTitle
          id={titleId}
          className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base leading-snug"
        >
          <span>{donor?.name}</span>
          <ArrowRightIcon
            aria-label={t("volunteer.missions.to")}
            className="size-4 shrink-0 text-muted-foreground"
          />
          <span>{point?.name}</span>
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          {listingName(listing, t)}
        </p>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-4 @sm:flex-row @sm:items-start @sm:justify-between">
          <dl className="grid grid-cols-1 gap-2 text-sm">
            {offer.detourMinutes !== undefined ? (
              <div className="flex items-center gap-2">
                <RouteIcon
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground"
                />
                <dt className="sr-only">
                  {t("volunteer.missions.detourLabel")}
                </dt>
                <dd className="font-medium">
                  {t("volunteer.missions.detour", {
                    minutes: offer.detourMinutes,
                  })}
                </dd>
              </div>
            ) : null}
            <div className="flex items-center gap-2">
              <UtensilsIcon
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground"
              />
              <dt className="sr-only">
                {t("volunteer.missions.portionsLabel")}
              </dt>
              <dd>
                {t("volunteer.missions.portions", { count: listing.portions })}
              </dd>
            </div>
            <div className="flex items-center gap-2">
              <ClockIcon
                aria-hidden
                className="size-4 shrink-0 text-muted-foreground"
              />
              <dt className="sr-only">
                {t("volunteer.missions.deliverByLabel")}
              </dt>
              <dd>
                {t("volunteer.missions.deliverBy", {
                  time: formatSlTime(rescue.safeUntil),
                })}
                <span className="text-muted-foreground">
                  {" · "}
                  {t("volunteer.missions.pickup", {
                    time: formatSlTime(offer.pickupEta),
                  })}
                </span>
              </dd>
            </div>
          </dl>
          <SafetyClock
            cookedAt={listing.cookedAt}
            storage={listing.storage}
            now={now}
            size="sm"
          />
        </div>

        {difficulty ? (
          <section
            aria-label={t("lab.difficulty.title")}
            className="flex flex-col gap-2 rounded-lg bg-muted/50 p-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium">
                {t("lab.difficulty.title")}
              </span>
              <Badge
                variant="outline"
                className={cn("ring-1", DIFFICULTY_TONE[difficulty.level])}
              >
                {t(`lab.difficulty.${difficulty.level}`)}
              </Badge>
              <SimulatedBadge className="ms-auto" />
            </div>
            <ul className="list-disc ps-5 text-sm text-muted-foreground">
              {difficulty.reasons.map((reason) => (
                <li key={reason.key}>{t(reason.key, reason.vars)}</li>
              ))}
            </ul>
          </section>
        ) : null}

        <WhyThisMatch
          score={offer.score}
          factors={offer.factors}
          reasons={offer.reasons}
          collapsible
          bare
        />
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2 max-[359px]:flex-col">
        {pending === "queued" ? <QueuedNote className="w-full" /> : null}
        <Button
          variant="outline"
          size="lg"
          className="h-11 flex-1"
          onClick={onDecline}
          disabled={!!pending}
        >
          {t("volunteer.missions.decline")}
        </Button>
        <Button size="lg" className="h-11 flex-1" onClick={onAccept} disabled={!!pending}>
          {pending === "sending" ? <SendingLabel /> : t("volunteer.missions.accept")}
        </Button>
      </CardFooter>
    </Card>
  );
}
