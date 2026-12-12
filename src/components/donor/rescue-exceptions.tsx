"use client";

import { useState } from "react";
import { CircleOffIcon, HourglassIcon, MegaphoneIcon, SearchIcon, XIcon } from "lucide-react";
import { toast } from "sonner";
import { FoodAlternatives } from "@/components/shared/food-alternatives";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DANSAL_POINTS } from "@/lib/data";
import { ESCALATE_BELOW_MINUTES, minutesLeft } from "@/lib/engine/escalation";
import { formatSlTime } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import { donorSearchStage, useRescueStore, type Rescue } from "@/lib/store/rescue-store";
import { ScreeningPanel, allChecksConfirmed } from "./screening-panel";

const pointName = (id?: string) => DANSAL_POINTS.find((p) => p.id === id)?.name ?? "";

/**
 * The exception paths on a donor's rescue page (usability-test scenario 2):
 * on hold by a safety rule, "Still looking…", widened search, expired, or
 * not accepted at the Point. Unsafe food is never pushed to people: the
 * only ways forward are fix, confirm, withdraw, or compost/animal feed.
 */
export function RescueExceptions({ rescue, dish }: { rescue: Rescue; dish: string }) {
  const t = useT();
  const now = useDemoNow();
  const resolveChecks = useRescueStore((s) => s.resolveChecks);
  const cancelRescue = useRescueStore((s) => s.cancelRescue);
  const escalate = useRescueStore((s) => s.escalate);
  const [confirmed, setConfirmed] = useState<string[]>([]);
  const [waiting, setWaiting] = useState(false);
  const stage = donorSearchStage(rescue, now);

  const withdraw = () => {
    if (cancelRescue(rescue.id, getDemoNow())) toast(t("exceptions.withdrawn"));
    else toast.error(t("exceptions.failed"));
  };
  const withdrawButton = (
    <Button variant="outline" size="lg" className="h-11" onClick={withdraw}>
      <XIcon aria-hidden data-icon="inline-start" />
      {t("exceptions.withdraw")}
    </Button>
  );

  if (rescue.status === "flagged" && rescue.screening) {
    const check = rescue.screening.level === "check";
    const ready = check && allChecksConfirmed(rescue.screening.reasons, confirmed);
    return (
      <Card>
        <CardContent className="flex flex-col gap-4">
          <ScreeningPanel
            screening={rescue.screening}
            confirmed={confirmed}
            onToggle={(key, on) => setConfirmed((c) => (on ? [...c, key] : c.filter((k) => k !== key)))}
          />
          <div className="flex flex-col gap-2 sm:flex-row">
            {check ? (
              <Button
                size="lg"
                className="h-11"
                disabled={!ready}
                onClick={() => {
                  if (resolveChecks(rescue.id, confirmed, getDemoNow())) {
                    toast.success(t("donor.new.live"), { description: t("exceptions.check.liveHost") });
                  } else toast.error(t("exceptions.failed"));
                }}
              >
                {t("exceptions.check.publish")}
              </Button>
            ) : null}
            {withdrawButton}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (stage === "stillLooking") {
    const escalatesAt = new Date(new Date(rescue.safeUntil).getTime() - ESCALATE_BELOW_MINUTES * 60_000);
    return (
      <Card className="ring-warning/40">
        <CardContent className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <SearchIcon aria-hidden className="size-5 motion-safe:animate-pulse" />
            {t("exceptions.looking.title")}
          </h2>
          <p>{rescue.status === "no_volunteer" ? t("exceptions.looking.noneFit") : t("exceptions.looking.noYes")}</p>
          <p className="text-sm text-muted-foreground">
            {t("exceptions.looking.auto", { time: formatSlTime(escalatesAt), minutes: ESCALATE_BELOW_MINUTES })}
          </p>
          {waiting ? (
            <p role="status" className="text-sm font-medium">{t("exceptions.looking.waiting")}</p>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
              <Button
                size="lg"
                className="h-11"
                onClick={() => {
                  if (escalate(rescue.id, getDemoNow())) toast.success(t("exceptions.looking.askedNow"));
                  else toast.error(t("exceptions.failed"));
                }}
              >
                <MegaphoneIcon aria-hidden data-icon="inline-start" />
                {t("exceptions.looking.askNow")}
              </Button>
              <Button variant="outline" size="lg" className="h-11" onClick={() => setWaiting(true)}>
                <HourglassIcon aria-hidden data-icon="inline-start" />
                {t("exceptions.looking.keepWaiting")}
              </Button>
              {withdrawButton}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  if (stage === "escalated") {
    const asked = rescue.groupOffers?.length ?? 0;
    const host = rescue.hostAsk && !rescue.hostAsk.declined ? pointName(rescue.hostAsk.pointId) : "";
    return (
      <Card>
        <CardContent className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <MegaphoneIcon aria-hidden className="size-5" />
            {t("exceptions.widened.title")}
          </h2>
          <p>
            {host
              ? t("exceptions.widened.body", { point: host, count: asked })
              : t("exceptions.widened.volunteersOnly", { count: asked })}
          </p>
          <p className="text-sm text-muted-foreground">
            {t("exceptions.widened.left", { minutes: minutesLeft(rescue.safeUntil, now) })}
          </p>
          <div>{withdrawButton}</div>
        </CardContent>
      </Card>
    );
  }

  if (rescue.status === "expired" || rescue.status === "rejected_at_hub") {
    const rejected = rescue.status === "rejected_at_hub";
    return (
      <Card>
        <CardContent className="flex flex-col gap-3">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <CircleOffIcon aria-hidden className="size-5" />
            {rejected ? t("exceptions.rejected.title") : t("exceptions.expired.title")}
          </h2>
          <p>
            {rejected
              ? t(`rescue.notify.rejectedDonor.${rescue.rejectReason ?? "other"}`, {
                  dish,
                  point: pointName(rescue.pointId),
                })
              : t("exceptions.expired.body", { time: formatSlTime(rescue.safeUntil) })}
          </p>
          {rejected ? null : <p className="text-sm font-medium">{t("exceptions.zeroPoints")}</p>}
          <FoodAlternatives />
        </CardContent>
      </Card>
    );
  }

  return null;
}
