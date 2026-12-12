"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { FlaskConicalIcon, MousePointerClickIcon, SmartphoneIcon, type LucideIcon } from "lucide-react";
import { GUIDED_DEMO_HREF, POINTS_HREF, landingSectionIds } from "@/components/landing/sections";
import { StatusBadge, type RescueStatus } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";

const PREVIEW_STEPS: { label: TranslationKey; status: RescueStatus }[] = [
  { label: "landing.hero.previewListed", status: "listed" },
  { label: "landing.hero.previewMatched", status: "matched" },
  { label: "landing.hero.previewPicked", status: "picked_up" },
  { label: "landing.hero.previewConfirmed", status: "confirmed" },
];

/** One donation end to end, no login, synthetic data: what reviewers need first. */
function ReviewerNote() {
  const t = useT();
  const line = (Icon: LucideIcon, children: ReactNode) => (
    <li className="flex gap-2.5">
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
      <span>{children}</span>
    </li>
  );
  return (
    <section
      aria-labelledby="reviewer-note-title"
      className="max-w-prose rounded-xl border border-border bg-muted/50 p-4"
    >
      <h2 id="reviewer-note-title" className="mb-2 text-sm font-semibold text-foreground">
        {t("landing.hero.reviewerTitle")}
      </h2>
      <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
        {line(
          MousePointerClickIcon,
          <>
            {t("landing.hero.reviewerStart")}{" "}
            <Link
              href={`#${landingSectionIds.roles}`}
              className="font-medium text-primary underline underline-offset-4"
            >
              {t("landing.hero.reviewerRole")}
            </Link>
          </>,
        )}
        {line(SmartphoneIcon, t("landing.hero.reviewerNoLogin"))}
        {line(FlaskConicalIcon, t("landing.hero.reviewerSynthetic"))}
      </ul>
    </section>
  );
}

export const Hero = () => {
  const t = useT();

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto w-full max-w-6xl px-4 pt-24 pb-12 sm:px-6 md:pt-28 lg:px-8 lg:pb-16"
    >
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-6">
          <p className="w-fit rounded-full border border-border bg-muted px-3 py-1 text-sm font-medium text-muted-foreground">
            {t("landing.hero.eyebrow")}
          </p>
          <h1
            id="hero-title"
            className="text-3xl font-bold tracking-tight text-balance break-words text-foreground sm:text-4xl lg:text-5xl"
          >
            {t("landing.hero.title")}
          </h1>
          <p className="max-w-prose text-lg text-muted-foreground">
            {t("landing.hero.description")}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={GUIDED_DEMO_HREF}
              className={cn(buttonVariants({ size: "lg" }), "w-full rounded-full shadow-lg sm:w-auto")}
            >
              {t("landing.hero.primary")}
            </Link>
            <Link
              href={`#${landingSectionIds.howItWorks}`}
              className={cn(
                buttonVariants({ size: "lg", variant: "outline" }),
                "w-full rounded-full sm:w-auto",
              )}
            >
              {t("landing.hero.secondary")}
            </Link>
          </div>
          <p className="text-base">
            <Link
              href={POINTS_HREF}
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-primary underline underline-offset-4"
            >
              {t("landing.hero.pointsLink")}
            </Link>
          </p>
          <ReviewerNote />
        </div>

        <div className="relative hidden w-full items-center justify-center sm:mx-auto sm:flex sm:max-w-[420px] md:mx-0 md:max-w-full">
          <Card className="w-full max-w-md gap-0 rounded-3xl bg-card p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-foreground">{t("landing.hero.previewTitle")}</h2>
            <ol className="mt-5 space-y-3">
              {PREVIEW_STEPS.map(({ label, status }) => (
                <li
                  key={label}
                  className="flex flex-wrap items-center gap-x-3 gap-y-2 rounded-xl border border-border bg-background p-3"
                >
                  <span className="min-w-0 flex-1 text-sm font-medium text-foreground">
                    {t(label)}
                  </span>
                  <StatusBadge status={status} />
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    </section>
  );
};
