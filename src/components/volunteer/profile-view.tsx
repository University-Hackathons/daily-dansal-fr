"use client";

import { useMemo } from "react";
import Link from "next/link";
import { SettingsIcon } from "lucide-react";
import { BadgeGrid, CommunityLinks, PointsPanel, StreakCard } from "@/components/gamification";
import { PageContainer } from "@/components/shared/layout";
import { DEMO_PERSONAS } from "@/lib/data";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useT } from "@/lib/i18n/use-t";
import {
  personaVolunteer,
  quietHours,
  useRescueHydrated,
  useRescueStore,
  weeklyOffers,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { WEEK_ORDER } from "@/lib/validation/volunteer";
import { formatClock12 } from "./format";
import { areaKey, vehicleKey, weekdayShortKey } from "./labels";

/** Hashini's profile: what matching uses, with a link to change it. */
export function VolunteerProfileView() {
  const t = useT();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const me = useMemo(() => personaVolunteer(state), [state]);
  const weekly = useMemo(() => weeklyOffers(state), [state]);
  const quiet = quietHours(state);
  const profile = state.volunteerProfile;
  const window = me.availability[0];
  const days = WEEK_ORDER.filter((d) => window?.days.includes(d))
    .map((d) => t(weekdayShortKey(d)))
    .join(", ");

  const rows: [string, string][] = [
    [t("volunteer.setup.vehicle"), t(vehicleKey(me.vehicle))],
    [
      t("volunteer.setup.capacity"),
      t("volunteer.missions.portions", { count: me.capacity }),
    ],
    [
      t("volunteer.setup.route"),
      profile
        ? `${t(areaKey(profile.routeStart))} → ${t(areaKey(profile.routeEnd))}`
        : `${t(areaKey("Katubedda"))} → ${t(areaKey("Dehiwala"))}`,
    ],
    [
      t("volunteer.setup.free"),
      window
        ? `${days} · ${formatClock12(window.start)}–${formatClock12(window.end)}`
        : "—",
    ],
    [t("volunteer.setup.cap"), t("volunteer.missions.offersUsed", weekly)],
    [
      t("volunteer.setup.quiet"),
      `${formatClock12(quiet.start)}–${formatClock12(quiet.end)}`,
    ],
  ];

  return (
    <PageContainer
      title={me.name}
      description={t("volunteer.profile.description")}
    >
      <Card className="max-w-2xl">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3">
          <CardTitle className="text-base">
            {t("volunteer.profile.setupTitle")}
          </CardTitle>
          <Link
            href="/volunteer/setup"
            className={cn(buttonVariants({ variant: "outline" }), "h-11")}
          >
            <SettingsIcon aria-hidden data-icon="inline-start" />
            {t("volunteer.profile.edit")}
          </Link>
        </CardHeader>
        <CardContent>
          {hydrated ? (
            <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[auto_1fr]">
              {rows.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-medium max-sm:mb-1">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <Skeleton className="h-40 w-full" />
          )}
          {hydrated && !profile ? (
            <p className="mt-4 text-sm text-muted-foreground">
              {t("volunteer.profile.notSet")}
            </p>
          ) : null}
        </CardContent>
      </Card>
      <PointsPanel personId={DEMO_PERSONAS.volunteer} role="volunteer" />
      <div className="max-w-2xl">
        <StreakCard />
      </div>
      <BadgeGrid personId={DEMO_PERSONAS.volunteer} role="volunteer" />
      <CommunityLinks />
    </PageContainer>
  );
}
