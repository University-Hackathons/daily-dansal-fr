"use client";

import { useMemo } from "react";
import Link from "next/link";
import { CalendarHeartIcon, RepeatIcon } from "lucide-react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DANSAL_POINTS, DEMO_PERSONAS, getDonor } from "@/lib/data";
import { nearestPoint } from "@/lib/engine/volunteer";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import {
  adoptionsFor,
  useRescueHydrated,
  useRescueStore,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { formatClock12 } from "./format";
import { weekdayPluralKey } from "./labels";

/** Hashini's adopted weekly slots. Cards: 1 column on phones, 2 from 768px, 3 from 1024px. */
export function AdoptedSlots() {
  const t = useT();
  const hydrated = useRescueHydrated();
  const adoptions = useRescueStore((s) => s.adoptions);
  const release = useRescueStore((s) => s.releaseSlot);
  const slots = useMemo(
    () => adoptionsFor({ adoptions }, DEMO_PERSONAS.volunteer),
    [adoptions],
  );

  return (
    <PageContainer
      title={t("volunteer.adopted.title")}
      description={t("volunteer.adopted.description")}
    >
      {!hydrated ? (
        <div role="status">
          <span className="sr-only">{t("volunteer.missions.loading")}</span>
          <Skeleton className="h-40 w-full" />
        </div>
      ) : slots.length === 0 ? (
        <EmptyState
          icon={CalendarHeartIcon}
          title={t("volunteer.adopted.empty")}
          description={t("volunteer.adopted.emptyBody")}
          action={
            <Link
              href="/volunteer"
              className={cn(buttonVariants({ variant: "outline" }), "h-11")}
            >
              {t("volunteer.active.findMissions")}
            </Link>
          }
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {slots.map((slot) => {
            const donor = getDonor(slot.donorId);
            const point = donor
              ? nearestPoint(donor, DANSAL_POINTS)
              : undefined;
            const when = t("volunteer.adopted.when", {
              days: t(weekdayPluralKey(slot.weekday)),
              time: formatClock12(slot.time),
            });
            return (
              <li key={slot.id}>
                <Card className="h-full">
                  <CardHeader className="gap-1">
                    <CardTitle className="flex items-center gap-2 text-base">
                      <RepeatIcon
                        aria-hidden
                        className="size-4 shrink-0 text-primary"
                      />
                      {when}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {donor?.name}
                    </p>
                  </CardHeader>
                  <CardContent className="text-sm">
                    {point ? (
                      <p>
                        {t("volunteer.adopted.usualPoint", {
                          point: point.name,
                        })}
                      </p>
                    ) : null}
                    <p className="text-muted-foreground">
                      {t("volunteer.adopted.howItWorks")}
                    </p>
                  </CardContent>
                  <CardFooter>
                    <Button
                      variant="outline"
                      className="h-11"
                      onClick={() => {
                        if (release(slot.id, getDemoNow()))
                          toast(t("volunteer.adopted.released", { when }));
                      }}
                    >
                      {t("volunteer.adopted.release")}
                    </Button>
                  </CardFooter>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </PageContainer>
  );
}
