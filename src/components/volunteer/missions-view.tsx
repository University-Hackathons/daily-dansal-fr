"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CalendarClockIcon, MoonIcon } from "lucide-react";
import { toast } from "sonner";
import { useNetworkAction } from "@/hooks/use-network";
import { useConnectionStore } from "@/lib/store/connection";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { DEMO_PERSONAS, DONORS } from "@/lib/data";
import { slClock } from "@/lib/engine/time";
import { suggestAdoption } from "@/lib/engine/volunteer";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import {
  adoptionsFor,
  needsVolunteerSetup,
  personaVolunteer,
  quietHours,
  useRescueHydrated,
  useRescueStore,
  volunteerOffers,
  weeklyOffers,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { AdoptCard } from "./adopt-card";
import { formatClock12 } from "./format";
import { MissionCard } from "./mission-card";
import { RoutePanel } from "./route-panel";

const ME = DEMO_PERSONAS.volunteer;

/**
 * Missions on your way (Hashini). Phones: a list of mission cards, then the
 * Adopt-a-Rescue suggestion. From 1024px: two-column card grid and a side
 * panel with her route and this week's offers.
 */
export function MissionsView() {
  const t = useT();
  const router = useRouter();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const network = useNetworkAction();
  const [sending, setSending] = useState<string | null>(null);
  const outbox = useConnectionStore((s) => s.outbox);
  const declineOffer = useRescueStore((s) => s.declineOffer);
  const adoptSlot = useRescueStore((s) => s.adoptSlot);
  const [dismissed, setDismissed] = useState(false);

  const offers = useMemo(() => volunteerOffers(state, ME), [state]);
  const me = useMemo(() => personaVolunteer(state), [state]);
  const weekly = useMemo(() => weeklyOffers(state), [state]);
  const quiet = quietHours(state);
  const weekday = slClock(now).weekday;
  const suggestion = useMemo(
    () =>
      suggestAdoption(me, DONORS, {
        taken: adoptionsFor(state, ME),
        preferWeekday: weekday,
      }),
    [me, state, weekday],
  );
  const firstVisit = hydrated && needsVolunteerSetup(state);

  useEffect(() => {
    if (firstVisit) router.replace("/volunteer/setup");
  }, [firstVisit, router]);

  if (!hydrated || firstVisit) {
    return (
      <PageContainer>
        <div role="status" className="flex flex-col gap-4">
          <span className="sr-only">{t("volunteer.missions.loading")}</span>
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-64 w-full" />
        </div>
      </PageContainer>
    );
  }

  const ends = state.volunteerProfile
    ? {
        start: state.volunteerProfile.routeStart,
        end: state.volunteerProfile.routeEnd,
      }
    : { start: "Katubedda" as const, end: "Dehiwala" as const };
  const quietText = t("volunteer.missions.quiet", {
    start: formatClock12(quiet.start),
    end: formatClock12(quiet.end),
  });

  const accept = async (id: string) => {
    setSending(id);
    const result = await network.perform({ kind: "accept", rescueId: id, at: getDemoNow().toISOString() });
    setSending(null);
    if (result === "queued") return;
    if (result === "done") {
      toast.success(t("volunteer.missions.accepted"));
      router.push(`/volunteer/active/${id}`);
    } else {
      toast.error(t("volunteer.missions.acceptFailed"));
    }
  };
  const decline = (id: string) => {
    if (declineOffer(id, ME, getDemoNow()))
      toast(t("volunteer.missions.declined"));
    else toast.error(t("volunteer.missions.declineFailed"));
  };
  const adopt = () => {
    if (!suggestion) return;
    const id = adoptSlot(
      ME,
      suggestion.donorId,
      suggestion.weekday,
      suggestion.time,
      getDemoNow(),
    );
    if (id) {
      // One suggestion per visit: don't follow an adoption with another ask.
      setDismissed(true);
      toast.success(t("volunteer.adopt.done"), {
        action: {
          label: t("volunteer.adopt.view"),
          onClick: () => router.push("/volunteer/adopted"),
        },
      });
    } else toast.error(t("volunteer.adopt.failed"));
  };

  return (
    <PageContainer
      title={t("volunteer.missions.title")}
      description={t("volunteer.missions.description")}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-6">
          {offers.length > 0 ? (
            <section
              aria-label={t("volunteer.missions.listLabel")}
              className="grid gap-4 xl:grid-cols-2"
            >
              {offers.map((rescue) => (
                <MissionCard
                  key={rescue.id}
                  rescue={rescue}
                  listing={state.listings[rescue.listingId]}
                  now={now}
                  onAccept={() => void accept(rescue.id)}
                  pending={
                    sending === rescue.id
                      ? "sending"
                      : outbox.some((o) => o.kind === "accept" && o.rescueId === rescue.id)
                        ? "queued"
                        : undefined
                  }
                  onDecline={() => decline(rescue.id)}
                />
              ))}
            </section>
          ) : (
            <EmptyState
              icon={CalendarClockIcon}
              title={t("volunteer.missions.empty.title")}
              description={t("volunteer.missions.empty.body")}
              action={
                <Link
                  href="/volunteer/setup"
                  className={cn(buttonVariants({ variant: "outline" }), "h-11")}
                >
                  {t("volunteer.missions.changeAvailability")}
                </Link>
              }
            />
          )}

          {suggestion && !dismissed ? (
            <AdoptCard
              suggestion={suggestion}
              onAdopt={adopt}
              onDismiss={() => setDismissed(true)}
            />
          ) : null}

          <p className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t pt-4 text-sm text-muted-foreground">
            <MoonIcon aria-hidden className="size-4" />
            {t("volunteer.missions.offersUsed", weekly)} · {quietText}
            <Link
              href="/volunteer/setup"
              className="inline-flex min-h-11 items-center font-medium text-foreground underline underline-offset-4"
            >
              {t("volunteer.missions.change")}
            </Link>
          </p>
        </div>
        <RoutePanel
          route={me.route}
          ends={ends}
          offers={weekly}
          quiet={quiet}
          className="hidden self-start lg:sticky lg:top-20 lg:flex"
        />
      </div>
    </PageContainer>
  );
}
