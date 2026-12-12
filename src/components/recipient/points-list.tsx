"use client";

import { useMemo } from "react";
import { listingName } from "@/components/shared/notifications/notification-text";
import { DemoClock } from "@/components/shared/demo-clock";
import { PageContainer } from "@/components/shared/layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { DANSAL_POINTS } from "@/lib/data";
import type { DansalPoint } from "@/lib/data/types";
import { clockToMinutes, slClock } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { pointFoodTonight, useRescueHydrated, useRescueStore } from "@/lib/store/rescue-store";
import { PublicHeader } from "./public-header";

type OpenState = "open" | "later" | "closed";

function openState(point: DansalPoint, minutes: number): OpenState {
  const start = clockToMinutes(point.hours.start);
  const end = clockToMinutes(point.hours.end);
  if (minutes < start) return "later";
  return minutes < end ? "open" : "closed";
}

/**
 * Tonight's Dansal Points, public and text-first: no login, no map tiles,
 * no images, no location request and no tracking. Works in low-data mode
 * and large text; one heading per Point for screen readers.
 */
export function PointsList() {
  const t = useT();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const rescues = useRescueStore((s) => s.rescues);
  const listings = useRescueStore((s) => s.listings);
  const smsMessages = useRescueStore((s) => s.smsMessages);
  const minutes = slClock(now).minutes;
  const foods = useMemo(
    () => pointFoodTonight({ rescues, listings, smsMessages }, now),
    [rescues, listings, smsMessages, now],
  );

  return (
    <>
      <PublicHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 py-6 lg:py-10">
        <PageContainer title={t("publicPoints.title")} description={t("publicPoints.description")}>
          <p className="max-w-prose rounded-xl border border-primary/30 bg-primary/5 p-4 text-base font-medium">
            {t("publicPoints.welcome")}
          </p>
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {DANSAL_POINTS.map((point) => {
              const state = openState(point, minutes);
              const food = foods[point.id];
              const names = food
                ? [...new Set([...food.listings.map((l) => listingName(l, t)), ...food.keys.map((k) => t(`data.foodItems.${k}`))])]
                : [];
              return (
                <li key={point.id}>
                  <Card className="h-full">
                    <CardHeader>
                      <h2 className="text-lg leading-snug font-semibold">{point.name}</h2>
                      <p className="text-muted-foreground">{t(`publicPoints.kinds.${point.kind}`)}</p>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                      <p className="font-semibold">{t("publicPoints.openToAll")}</p>
                      <dl className="grid gap-x-4 gap-y-3 sm:grid-cols-[auto_1fr]">
                        <dt className="text-muted-foreground">{t("publicPoints.when")}</dt>
                        <dd>
                          {t("publicPoints.hours", { from: point.hours.start, until: point.hours.end })}
                          <span className="block text-sm font-medium">{t(`publicPoints.state.${state}`, { from: point.hours.start })}</span>
                        </dd>
                        <dt className="text-muted-foreground">{t("publicPoints.where")}</dt>
                        <dd>{point.address}</dd>
                        <dt className="text-muted-foreground">{t("publicPoints.food")}</dt>
                        <dd>
                          {!hydrated
                            ? t("publicPoints.loading")
                            : names.length > 0
                              ? names.join(", ")
                              : t("publicPoints.foodBySms")}
                          {point.dietaryNeeds.length > 0 ? (
                            <span className="block text-sm text-muted-foreground">
                              {point.dietaryNeeds.map((d) => t(`publicPoints.diet.${d}`)).join(" · ")}
                            </span>
                          ) : null}
                        </dd>
                      </dl>
                    </CardContent>
                  </Card>
                </li>
              );
            })}
          </ul>
          <section aria-labelledby="points-sms" className="flex max-w-prose flex-col gap-2">
            <h2 id="points-sms" className="text-lg font-semibold">
              {t("publicPoints.smsTitle")}
            </h2>
            <p className="text-muted-foreground">{t("publicPoints.smsBody")}</p>
            <p className="text-sm text-muted-foreground">{t("publicPoints.privacy")}</p>
          </section>
        </PageContainer>
      </main>
      <DemoClock />
    </>
  );
}
