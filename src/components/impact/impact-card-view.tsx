"use client";

import { forwardRef, useMemo, useRef } from "react";
import Link from "next/link";
import { ArrowLeftIcon, LeafIcon, QuoteIcon, SearchXIcon, UtensilsIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { BrandMark } from "@/components/shared/layout/brand-mark";
import { PageContainer } from "@/components/shared/layout";
import { listingName } from "@/components/shared/notifications/notification-text";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useDateLabels } from "@/hooks/use-date-labels";
import { getDonor } from "@/lib/data";
import { slClock } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { rescueImpact, useRescueHydrated, useRescueStore } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { EstimateHelp } from "./estimate-help";
import { formatKg as kg } from "./format";
import { PrototypeDataBadge } from "./prototype-data-badge";
import { ShareActions } from "./share-actions";


const BackLink = ({ label }: { label: string }) => (
  <Link href="/donor/impact" className={cn(buttonVariants({ variant: "ghost" }), "-ms-2 h-11 self-start px-2")}>
    <ArrowLeftIcon aria-hidden data-icon="inline-start" />
    {label}
  </Link>
);

type Impact = NonNullable<ReturnType<typeof rescueImpact>>;

/**
 * The shareable card itself (what "Download image" captures). Plain,
 * self-contained and readable on its own: meals are counted by the host;
 * kg and CO2e are labelled estimates. Never names or pictures anyone who ate.
 */
const ShareCard = forwardRef<HTMLDivElement, { impact: Impact; donorName: string }>(function ShareCard(
  { impact, donorName },
  ref,
) {
  const t = useT();
  const labels = useDateLabels();
  const point = impact.point?.name ?? "";
  const date = slClock(impact.rescue.confirmedAt ?? impact.rescue.updatedAt).date;

  return (
    <div
      ref={ref}
      data-slot="impact-share-card"
      className="flex flex-col gap-5 rounded-2xl bg-card p-5 text-card-foreground ring-1 ring-foreground/10 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2 font-semibold">
          <BrandMark className="size-8" />
          {t("common.appName")}
        </span>
        <PrototypeDataBadge />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-sm text-muted-foreground">
          {t("impact.card.eyebrow", { date: `${labels.day(date)} ${date.slice(0, 4)}` })}
        </p>
        <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl">
          {t("impact.card.headline", { meals: impact.meals, point })}
        </h1>
        <p className="text-muted-foreground">
          {t("impact.card.dish", { dish: listingName(impact.listing, t), donor: donorName })}
        </p>
      </div>

      <dl className="grid gap-3 sm:grid-cols-2">
        {[
          { icon: UtensilsIcon, label: t("impact.card.kg"), value: t("impact.card.kgValue", { kg: kg(impact.kgFood) }) },
          { icon: LeafIcon, label: t("impact.card.co2"), value: t("impact.card.co2Value", { kg: kg(impact.kgCo2e) }) },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex flex-col gap-1 rounded-xl bg-muted p-4">
            <dt className="flex items-center gap-2 text-sm text-muted-foreground">
              <Icon aria-hidden className="size-4" />
              {label}
            </dt>
            <dd className="text-2xl font-semibold tabular-nums">
              <span aria-hidden>≈ </span>
              {value}
            </dd>
            <dd className="text-xs font-semibold">{t("stat.estimate")}</dd>
          </div>
        ))}
      </dl>

      <figure className="flex flex-col gap-2 rounded-xl bg-primary/10 p-4">
        <QuoteIcon aria-hidden className="size-5 text-primary" />
        <blockquote className="text-lg leading-snug">{t(`impact.thanks.${impact.thanks}`)}</blockquote>
        <figcaption className="text-sm text-muted-foreground">{t("impact.card.thanksFrom", { point })}</figcaption>
      </figure>

      <p className="text-xs text-muted-foreground">{t("impact.card.footer")}</p>
    </div>
  );
});

/**
 * /donor/impact/[rescueId]: the Impact card for one host-confirmed rescue.
 * Phones: card, then actions and notes stacked. From 1024px: card beside a
 * side panel with share actions, the estimate explainer and links.
 */
export function ImpactCardView({ id }: { id: string }) {
  const t = useT();
  const hydrated = useRescueHydrated();
  const rescues = useRescueStore((s) => s.rescues);
  const listings = useRescueStore((s) => s.listings);
  const impact = useMemo(() => rescueImpact({ rescues, listings }, id), [rescues, listings, id]);
  const cardRef = useRef<HTMLDivElement>(null);

  if (!hydrated) {
    return (
      <PageContainer>
        <div role="status" className="flex flex-col gap-4">
          <span className="sr-only">{t("impact.card.loading")}</span>
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-96 w-full max-w-2xl" />
        </div>
      </PageContainer>
    );
  }

  if (!impact) {
    return (
      <PageContainer>
        <BackLink label={t("impact.card.back")} />
        <EmptyState icon={SearchXIcon} title={t("impact.card.notFound")} description={t("impact.card.notFoundBody")} />
      </PageContainer>
    );
  }

  const donorName = getDonor(impact.rescue.donorId)?.name ?? "";
  const point = impact.point?.name ?? "";

  return (
    <PageContainer>
      <BackLink label={t("impact.card.back")} />
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div data-tour="impact-card" className="min-w-0">
          <ShareCard ref={cardRef} impact={impact} donorName={donorName} />
        </div>
        <Card>
          <CardContent className="flex flex-col gap-4">
            <h2 className="font-semibold">{t("impact.card.shareTitle")}</h2>
            <p className="text-sm text-muted-foreground">{t("impact.card.shareHint")}</p>
            <ShareActions
              target={cardRef}
              className="lg:flex-col"
              fileName={`daily-dansal-impact-${impact.rescue.id}.png`}
              shareTitle={t("impact.card.title")}
              shareText={t("impact.card.shareText", { meals: impact.meals, donor: donorName, point })}
            />
            <EstimateHelp />
            <p className="text-sm text-muted-foreground">{t("impact.card.anonymous")}</p>
            <Link
              href={`/donor/rescue/${impact.rescue.id}`}
              className={cn(buttonVariants({ variant: "outline" }), "h-11")}
            >
              {t("impact.card.viewRescue")}
            </Link>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
