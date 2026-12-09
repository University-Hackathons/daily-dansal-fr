"use client";

import { CalendarCheckIcon, CheckIcon, InfoIcon, TrendingUpIcon } from "lucide-react";
import { toast } from "sonner";
import { ResponsivePopover } from "@/components/shared/responsive-popover";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useDemoNow } from "@/hooks/use-demo-now";
import { DEMO_PERSONAS, POYA_DATES, RAINY_DATES, getDonor } from "@/lib/data";
import { forecastSurplus } from "@/lib/engine/forecast";
import { slClock } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { tonightHold, useRescueStore } from "@/lib/store/rescue-store";

/**
 * Tonight's surplus forecast (engine.forecastSurplus over 8 weeks of the same
 * weekday) plus the "Hold a volunteer for tonight" standing request.
 */
export function ForecastCard() {
  const t = useT();
  const now = useDemoNow();
  const donor = getDonor(DEMO_PERSONAS.donor);
  const date = slClock(now).date;
  const isPoya = POYA_DATES.includes(date);
  const isRainy = RAINY_DATES.includes(date);
  const forecast = forecastSurplus(donor?.surplusHistory ?? [], date, { isPoya, isRainy });
  const hold = useRescueStore((s) => tonightHold(s, now));
  const holdVolunteer = useRescueStore((s) => s.holdVolunteer);
  const readyAround = donor?.hours.end ?? "20:30";

  const onHold = () => {
    const id = holdVolunteer(DEMO_PERSONAS.donor, forecast.expected);
    if (id) toast.success(t("donor.dashboard.hold.toast", { time: readyAround }));
    else toast.info(t("donor.dashboard.hold.already"));
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUpIcon aria-hidden className="size-4 text-muted-foreground" />
            {t("donor.dashboard.forecast.title")}
          </CardTitle>
          <SimulatedBadge />
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <p className="text-2xl leading-tight font-semibold">
          {forecast.sampleSize > 0
            ? t("donor.dashboard.forecast.range", { low: forecast.low, high: forecast.high })
            : t("donor.dashboard.forecast.none")}
        </p>

        <ResponsivePopover
          title={t("donor.dashboard.forecast.howTitle")}
          trigger={
            <Button variant="link" className="h-11 self-start px-0">
              <InfoIcon aria-hidden data-icon="inline-start" />
              {t("donor.dashboard.forecast.how")}
            </Button>
          }
        >
          <div className="flex flex-col gap-2">
            <p>{t(forecast.method.key, forecast.method.vars)}</p>
            {isPoya ? <p>{t("donor.dashboard.forecast.poya")}</p> : null}
            {isRainy ? <p>{t("donor.dashboard.forecast.rainy")}</p> : null}
            <p>{t("donor.dashboard.forecast.disclaimer")}</p>
          </div>
        </ResponsivePopover>

        {hold ? (
          <div className="flex items-start gap-2 rounded-lg bg-success/10 p-3 text-sm">
            <CheckIcon aria-hidden className="mt-0.5 size-4 shrink-0 text-success" />
            <div>
              <p className="font-medium">{t("donor.dashboard.hold.held")}</p>
              <p className="text-muted-foreground">
                {t("donor.dashboard.hold.heldHint", { time: hold.readyAround, portions: hold.expectedPortions })}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            <Button variant="outline" className="h-11" onClick={onHold}>
              <CalendarCheckIcon aria-hidden data-icon="inline-start" />
              {t("donor.dashboard.hold.button")}
            </Button>
            <p className="text-sm text-muted-foreground">
              {t("donor.dashboard.hold.hint", { time: readyAround, portions: forecast.expected })}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
