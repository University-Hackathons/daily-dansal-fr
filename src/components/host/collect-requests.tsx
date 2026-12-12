"use client";

import { useMemo } from "react";
import { TruckIcon } from "lucide-react";
import { toast } from "sonner";
import { listingName } from "@/components/shared/notifications/notification-text";
import { SafetyClock } from "@/components/shared/safety-clock";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DEMO_PERSONAS, getDonor } from "@/lib/data";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import { hostCollectRequests, useRescueStore } from "@/lib/store/rescue-store";

const POINT_ID = DEMO_PERSONAS.host;

/**
 * Escalation reaches the host: "Can you collect?" for food nobody else can
 * take in time. Yes → the Point's own team collects it (then the usual
 * arrival check). Not tonight → the volunteers asked can still say yes.
 */
export function CollectRequests() {
  const t = useT();
  const now = useDemoNow();
  const state = useRescueStore();
  const requests = useMemo(() => hostCollectRequests(state, POINT_ID), [state]);
  const collect = useRescueStore((s) => s.hostCollect);
  const decline = useRescueStore((s) => s.hostDeclineCollect);
  if (requests.length === 0) return null;

  return (
    <section aria-labelledby="collect-requests" className="flex flex-col gap-3">
      <h3 id="collect-requests" className="text-lg font-semibold">
        {t("exceptions.collect.title")}
      </h3>
      <ul className="grid gap-3 md:grid-cols-2">
        {requests.map((r) => {
          const listing = state.listings[r.listingId];
          const donor = getDonor(r.donorId)?.name ?? "";
          return (
            <li key={r.id}>
              <Card className="ring-2 ring-warning/50">
                <CardContent className="flex flex-col gap-3">
                  <p className="flex items-center gap-2 font-semibold">
                    <TruckIcon aria-hidden className="size-5" />
                    {t("exceptions.collect.ask", { portions: listing.portions, dish: listingName(listing, t), donor })}
                  </p>
                  <SafetyClock cookedAt={listing.cookedAt} storage={listing.storage} now={now} />
                  <p className="text-sm text-muted-foreground">{t("exceptions.collect.hint")}</p>
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <Button
                      size="lg"
                      className="h-11"
                      onClick={() => {
                        if (collect(r.id, POINT_ID, getDemoNow())) toast.success(t("exceptions.collect.yesDone", { donor }));
                        else toast.error(t("exceptions.failed"));
                      }}
                    >
                      {t("exceptions.collect.yes")}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="h-11"
                      onClick={() => {
                        if (decline(r.id, POINT_ID, getDemoNow())) toast(t("exceptions.collect.noDone"));
                      }}
                    >
                      {t("exceptions.collect.no")}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
