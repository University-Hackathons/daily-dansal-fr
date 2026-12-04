"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRightIcon, ClipboardListIcon, HandHeartIcon, HandshakeIcon, TimerIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
} from "@/components/ui/timeline";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MEDIA } from "@/lib/design/breakpoints";
import { useT } from "@/lib/i18n/use-t";

interface Step {
  title: string;
  description: string;
  link: string;
  href: string;
  icon: LucideIcon;
}

/**
 * List → Safety Clock → Match → Served & seen, on the shared Timeline.
 * Vertical on phones and tablets, horizontal from `lg`. Each step's card
 * links to the workspace screen where that step happens.
 */
export function HowItWorks() {
  const t = useT();
  const isDesktop = useMediaQuery(MEDIA.lg);
  const steps: Step[] = [
    {
      title: t("landing.howItWorks.listTitle"),
      description: t("landing.howItWorks.listDescription"),
      link: t("landing.howItWorks.listLink"),
      href: "/donor/new",
      icon: ClipboardListIcon,
    },
    {
      title: t("landing.howItWorks.clockTitle"),
      description: t("landing.howItWorks.clockDescription"),
      link: t("landing.howItWorks.clockLink"),
      href: "/donor/listings",
      icon: TimerIcon,
    },
    {
      title: t("landing.howItWorks.matchTitle"),
      description: t("landing.howItWorks.matchDescription"),
      link: t("landing.howItWorks.matchLink"),
      href: "/volunteer/missions",
      icon: HandshakeIcon,
    },
    {
      title: t("landing.howItWorks.servedTitle"),
      description: t("landing.howItWorks.servedDescription"),
      link: t("landing.howItWorks.servedLink"),
      href: "/host/impact",
      icon: HandHeartIcon,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-2xl">
        <h2 className="mb-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {t("landing.howItWorks.title")}
        </h2>
        <p className="text-lg text-muted-foreground">{t("landing.howItWorks.description")}</p>
      </div>

      <Timeline
        value={steps.length}
        orientation={isDesktop ? "horizontal" : "vertical"}
        className="ms-2 lg:ms-0"
      >
        {steps.map(({ title, description, link, href, icon: Icon }, index) => (
          <TimelineItem key={href} step={index + 1}>
            <TimelineHeader>
              <TimelineSeparator />
              <TimelineDate>{t("landing.howItWorks.step", { n: index + 1 })}</TimelineDate>
              <TimelineIndicator />
            </TimelineHeader>
            <TimelineContent className="h-full">
              <Card className="relative h-full gap-0 bg-card p-5 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none">
                <span className="mb-4 flex size-11 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Icon aria-hidden className="size-5" />
                </span>
                <TimelineTitle className="text-lg">{title}</TimelineTitle>
                <p className="mt-2 text-base text-muted-foreground">{description}</p>
                <Link
                  href={href}
                  className="mt-auto inline-flex min-h-11 w-fit items-center gap-1.5 pt-3 text-sm font-semibold text-primary underline-offset-4 outline-none after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                >
                  {link}
                  <span className="sr-only">: {title}</span>
                  <ArrowRightIcon aria-hidden className="size-4" />
                </Link>
              </Card>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  );
}
