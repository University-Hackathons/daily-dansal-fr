"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BikeIcon,
  CircleCheckIcon,
  FlameIcon,
  HourglassIcon,
  MapPinIcon,
  NotebookPenIcon,
  SearchXIcon,
  StarIcon,
} from "lucide-react";
import { toast } from "sonner";
import { QueuedNote, SendingLabel } from "@/components/shared/pending-sync";
import { useNetworkAction, useQueued } from "@/hooks/use-network";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { listingName } from "@/components/shared/notifications/notification-text";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { SafetyClock } from "@/components/shared/safety-clock";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { StatusBadge } from "@/components/shared/status-badge";
import { StepIndicator } from "@/components/shared/step-indicator";
import { StickyActionBar } from "@/components/shared/sticky-action-bar";
import { SvgMap } from "@/components/shared/svg-map";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DANSAL_POINTS, DEMO_PERSONAS, getDonor } from "@/lib/data";
import { predictDifficulty } from "@/lib/engine/difficulty";
import { getSafetyClock } from "@/lib/engine/safety";
import { formatSlTime, minutesBetween } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import type { TFunction } from "@/lib/i18n/language-provider";
import { getDemoNow } from "@/lib/store/clock-store";
import {
  MISSION_STEPS,
  REQUIRED_CHECKLIST,
  missionState,
  pendingVolunteerPoints,
  personaVolunteer,
  useRescueHydrated,
  useRescueStore,
  volunteerActive,
  volunteerAwaitingHost,
  volunteerStreak,
  type Rescue,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { CodeCheckIn } from "./mission/code-check-in";
import { HurryBanner } from "./mission/hurry-banner";
import { PickupChecklist, type ManualTicks } from "./mission/pickup-checklist";

const ME = DEMO_PERSONAS.volunteer;
const findPoint = (id?: string) => DANSAL_POINTS.find((p) => p.id === id);
const stepLabels = (t: TFunction) =>
  MISSION_STEPS.map((s) => t(`volunteer.mission.steps.${s}`));

const Loading = ({ label }: { label: string }) => (
  <PageContainer>
    <div role="status" className="flex flex-col gap-4">
      <span className="sr-only">{label}</span>
      <Skeleton className="h-8 w-2/3" />
      <Skeleton className="h-48 w-full" />
    </div>
  </PageContainer>
);

const BackLink = ({ label }: { label: string }) => (
  <Link
    href="/volunteer/active"
    className={cn(
      buttonVariants({ variant: "ghost" }),
      "-ms-2 h-11 self-start px-2",
    )}
  >
    <ArrowLeftIcon aria-hidden data-icon="inline-start" />
    {label}
  </Link>
);

function Route({ rescue, t }: { rescue: Rescue; t: TFunction }) {
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      {getDonor(rescue.donorId)?.name}
      <ArrowRightIcon
        aria-label={t("volunteer.missions.to")}
        className="size-4 shrink-0"
      />
      {findPoint(rescue.pointId)?.name}
    </span>
  );
}

/* ───────────────────────── /volunteer/active ───────────────────────── */

/** The current mission(s), and deliveries still waiting for the host. */
export function ActiveMissions() {
  const t = useT();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const active = useMemo(() => volunteerActive(state, ME), [state]);
  const waiting = useMemo(() => volunteerAwaitingHost(state, ME), [state]);
  if (!hydrated) return <Loading label={t("volunteer.missions.loading")} />;

  const row = (r: Rescue, detail: string) => (
    <li key={r.id}>
      <Link
        href={`/volunteer/active/${r.id}`}
        className="flex min-h-11 flex-col gap-1 rounded-xl p-4 ring-1 ring-foreground/10 transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
      >
        <span className="font-medium">
          <Route rescue={r} t={t} />
        </span>
        <span className="text-sm text-muted-foreground">
          {listingName(state.listings[r.listingId], t)} · {detail}
        </span>
      </Link>
    </li>
  );

  return (
    <PageContainer
      title={t("volunteer.active.title")}
      description={t("volunteer.active.description")}
    >
      {active.length === 0 && waiting.length === 0 ? (
        <EmptyState
          icon={BikeIcon}
          title={t("volunteer.active.empty")}
          description={t("volunteer.active.emptyBody")}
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
        <div className="flex flex-col gap-6">
          {active.length > 0 ? (
            <section
              aria-labelledby="active-now"
              className="flex flex-col gap-2"
            >
              <h3 id="active-now" className="font-semibold">
                {t("volunteer.active.current")}
              </h3>
              <ul className="grid gap-3 md:grid-cols-2">
                {active.map((r) => {
                  const ms = missionState(state, r.id, ME);
                  const labels = stepLabels(t);
                  return row(
                    r,
                    ms
                      ? `${t("donor.new.steps.stepOf", { current: ms.index + 1, total: labels.length })} · ${labels[ms.index]}`
                      : "",
                  );
                })}
              </ul>
            </section>
          ) : null}
          {waiting.length > 0 ? (
            <section
              aria-labelledby="active-waiting"
              className="flex flex-col gap-2"
            >
              <h3 id="active-waiting" className="font-semibold">
                {t("volunteer.active.waitingHost")}
              </h3>
              <ul className="grid gap-3 md:grid-cols-2">
                {waiting.map((r) =>
                  row(
                    r,
                    t("volunteer.active.deliveredAt", {
                      time: formatSlTime(r.deliveredAt ?? r.updatedAt),
                    }),
                  ),
                )}
              </ul>
            </section>
          ) : null}
        </div>
      )}
    </PageContainer>
  );
}

/* ───────────────────────── /volunteer/active/[id] ───────────────────────── */

/**
 * One mission in four steps: go to donor → check-in & handover → deliver to
 * the Point → done. The step comes from the persisted store, so a refresh
 * returns to it. Phones: compact "Step 2 of 4", a small Safety Clock and a
 * sticky action bar. From 1024px: step content in the main column, Safety
 * Clock and mission summary in a side panel.
 */
export function ActiveMission({ id }: { id: string }) {
  const t = useT();
  const hintId = useId();
  const router = useRouter();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const arrive = useRescueStore((s) => s.volunteerArrive);
  const network = useNetworkAction();
  const pickupQueued = useQueued(id, "pickup");
  const handToHost = useRescueStore((s) => s.volunteerHandToHost);
  const withdraw = useRescueStore((s) => s.volunteerWithdraw);
  const [ticks, setTicks] = useState<ManualTicks>({
    sealed: false,
    allergenLabel: false,
    photo: false,
  });
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const me = useMemo(() => personaVolunteer(state), [state]);
  const mission = useMemo(() => missionState(state, id, ME), [state, id]);

  if (!hydrated) return <Loading label={t("volunteer.missions.loading")} />;

  const rescue = state.rescues[id];
  if (!rescue || !mission) {
    const handedBack = rescue?.withdrawnBy?.includes(ME);
    return (
      <PageContainer>
        <BackLink label={t("volunteer.active.backList")} />
        <EmptyState
          icon={SearchXIcon}
          title={
            handedBack
              ? t("volunteer.mission.handedBack")
              : t("volunteer.active.notFound")
          }
          description={
            handedBack ? t("volunteer.mission.handedBackBody") : undefined
          }
          action={
            <Link
              href="/volunteer"
              className={cn(buttonVariants({ variant: "outline" }), "h-11")}
            >
              {t("volunteer.active.findMissions")}
            </Link>
          }
        />
      </PageContainer>
    );
  }

  const listing = state.listings[rescue.listingId];
  const donor = getDonor(rescue.donorId)!;
  const point = findPoint(rescue.pointId)!;
  const clock = getSafetyClock(listing, now);
  const done = mission.step === "done";
  const labels = stepLabels(t);
  const difficulty = predictDifficulty(listing, donor.history);
  const checklist = { ...ticks, withinSafeTime: !clock.locked };
  const ready = REQUIRED_CHECKLIST.every((k) => checklist[k]);
  const personaDonor = rescue.donorId === DEMO_PERSONAS.donor;
  const dish = listingName(listing, t);

  const run = (ok: boolean, success: string) => {
    if (ok) toast.success(success);
    else toast.error(t("volunteer.mission.failed"));
  };

  const map = (route: "donor" | "point") => (
    <SvgMap
      donor={{ location: donor.location, label: donor.name }}
      point={{ location: point.location, label: point.name }}
      route={route === "donor" ? me.route : undefined}
      className="max-w-xl"
    />
  );

  const fact = (icon: ReactNode, label: string, value: ReactNode) => (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 text-muted-foreground">{icon}</span>
      <div>
        <dt className="text-sm text-muted-foreground">{label}</dt>
        <dd className="font-medium">{value}</dd>
      </div>
    </div>
  );

  let body: ReactNode;
  let action: ReactNode = null;

  if (mission.step === "toDonor") {
    const eta = rescue.pickupEta ?? now.toISOString();
    const inMinutes = Math.max(0, minutesBetween(now, eta));
    body = (
      <>
        {map("donor")}
        <dl className="grid gap-4 sm:grid-cols-2">
          {fact(
            <HourglassIcon aria-hidden className="size-4" />,
            t("volunteer.mission.toDonor.eta"),
            t("volunteer.mission.toDonor.etaValue", {
              time: formatSlTime(eta),
              minutes: inMinutes,
            }),
          )}
          {fact(
            <MapPinIcon aria-hidden className="size-4" />,
            t("volunteer.mission.address"),
            donor.address,
          )}
          {fact(
            <NotebookPenIcon aria-hidden className="size-4" />,
            t("volunteer.mission.toDonor.notes"),
            listing.notes?.trim()
              ? listing.notes
              : t("volunteer.mission.toDonor.noNotes"),
          )}
        </dl>
        <section
          aria-label={t("lab.difficulty.title")}
          className="flex flex-col gap-2 rounded-lg bg-muted/50 p-3"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium">
              {t("lab.difficulty.title")}:{" "}
              {t(`lab.difficulty.${difficulty.level}`)}
            </span>
            <SimulatedBadge className="ms-auto" />
          </div>
          <ul className="list-disc ps-5 text-sm text-muted-foreground">
            {difficulty.reasons.map((r) => (
              <li key={r.key}>{t(r.key, r.vars)}</li>
            ))}
          </ul>
        </section>
      </>
    );
    action = (
      <Button
        size="lg"
        className="h-11 max-md:flex-1"
        onClick={() =>
          run(
            arrive(id, ME, "donor", getDemoNow()),
            t("volunteer.mission.toDonor.arrived", { donor: donor.name }),
          )
        }
      >
        {t("volunteer.mission.toDonor.arrive")}
      </Button>
    );
  } else if (mission.step === "handover") {
    if (!mission.checkedIn) {
      body = (
        <>
          <p className="text-muted-foreground">
            {t("volunteer.mission.handover.checkinIntro", {
              donor: donor.name,
            })}
          </p>
          <CodeCheckIn rescueId={id} place="donor" placeName={donor.name} />
        </>
      );
    } else if (!mission.donorConfirmed) {
      body = (
        <Card className="bg-muted/40">
          <CardContent className="flex flex-col gap-3">
            <p className="font-semibold">
              {t("volunteer.mission.handover.waitingDonor", {
                donor: donor.name,
              })}
            </p>
            <p className="text-sm text-muted-foreground">
              {t("volunteer.mission.handover.waitingDonorBody")}
            </p>
            {personaDonor ? (
              <Link
                href={`/donor/rescue/${id}`}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 self-start",
                )}
              >
                {t("volunteer.mission.handover.openAsDonor")}
              </Link>
            ) : null}
          </CardContent>
        </Card>
      );
    } else {
      body = (
        <>
          <p className="text-muted-foreground">
            {t("volunteer.mission.handover.checkIntro", { donor: donor.name })}
          </p>
          <PickupChecklist
            ticks={ticks}
            onChange={setTicks}
            withinSafeTime={!clock.locked}
            minutesLeft={Math.max(0, clock.minutesLeft)}
            hintId={hintId}
            hint={
              ready
                ? t("volunteer.mission.handover.ready")
                : t("donor.rescue.handover.requiredHint")
            }
          />
        </>
      );
      action = (
        <Button
          size="lg"
          className="h-11 max-md:flex-1"
          disabled={!ready || network.busy || pickupQueued}
          aria-describedby={hintId}
          onClick={async () => {
            const result = await network.perform({ kind: "pickup", rescueId: id, at: getDemoNow().toISOString(), checklist });
            if (result !== "queued") run(result === "done", t("volunteer.mission.handover.pickedUp", { point: point.name }));
          }}
        >
          {network.busy ? <SendingLabel /> : t("volunteer.mission.handover.confirm")}
        </Button>
      );
    }
  } else if (mission.step === "toPoint") {
    const bigClock = (
      <SafetyClock
        cookedAt={listing.cookedAt}
        storage={listing.storage}
        now={now}
        size="lg"
        className="lg:hidden"
      />
    );
    if (mission.pointPhase === "travel") {
      body = (
        <>
          {bigClock}
          {map("point")}
          <dl className="grid gap-4 sm:grid-cols-2">
            {fact(
              <HourglassIcon aria-hidden className="size-4" />,
              t("volunteer.missions.deliverByLabel"),
              t("volunteer.missions.deliverBy", {
                time: formatSlTime(rescue.safeUntil),
              }),
            )}
            {fact(
              <MapPinIcon aria-hidden className="size-4" />,
              t("volunteer.mission.address"),
              point.address,
            )}
          </dl>
        </>
      );
      action = (
        <Button
          size="lg"
          className="h-11 max-md:flex-1"
          onClick={() =>
            run(
              arrive(id, ME, "point", getDemoNow()),
              t("volunteer.mission.toPoint.arrived", { point: point.name }),
            )
          }
        >
          {t("volunteer.mission.toPoint.arrive")}
        </Button>
      );
    } else if (mission.pointPhase === "checkin") {
      body = (
        <>
          {bigClock}
          <p className="text-muted-foreground">
            {t("volunteer.mission.toPoint.checkinIntro", { point: point.name })}
          </p>
          <CodeCheckIn rescueId={id} place="point" placeName={point.name} />
        </>
      );
    } else {
      body = (
        <>
          {bigClock}
          <p className="max-w-prose">
            {t("volunteer.mission.toPoint.handoverIntro", {
              point: point.name,
            })}
          </p>
        </>
      );
      action = (
        <Button
          size="lg"
          className="h-11 max-md:flex-1"
          onClick={() =>
            run(
              handToHost(id, ME, getDemoNow()),
              t("volunteer.mission.toPoint.delivered", { point: point.name }),
            )
          }
        >
          {t("volunteer.mission.toPoint.handover")}
        </Button>
      );
    }
  } else {
    const pending = pendingVolunteerPoints(state, id);
    const streak = volunteerStreak(state, ME);
    const earned = state.pointsLedger.find(
      (e) => e.rescueId === id && e.personId === ME,
    );
    body = (
      <Card className="bg-success/10 ring-success/40">
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <CircleCheckIcon
              aria-hidden
              className="size-8 shrink-0 text-success"
            />
            <div>
              <p className="text-xl font-semibold" role="status">
                {rescue.status === "delivered"
                  ? t("volunteer.mission.done.waiting", { point: point.name })
                  : rescue.status === "confirmed"
                    ? t("volunteer.mission.done.confirmed", {
                        point: point.name,
                      })
                    : t("volunteer.mission.done.rejected", {
                        point: point.name,
                      })}
              </p>
              <p className="text-sm text-muted-foreground">
                {t("volunteer.mission.done.release")}
              </p>
            </div>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {fact(
              <StarIcon aria-hidden className="size-4" />,
              t("volunteer.mission.done.points"),
              rescue.status === "delivered"
                ? t("volunteer.mission.done.pending", { points: pending })
                : t("volunteer.mission.done.earned", {
                    points: earned?.points ?? 0,
                  }),
            )}
            {fact(
              <FlameIcon aria-hidden className="size-4" />,
              t("volunteer.mission.done.streak"),
              t("volunteer.mission.done.streakValue", { count: streak }),
            )}
          </dl>
        </CardContent>
      </Card>
    );
    action = (
      <Link
        href="/volunteer"
        className={cn(buttonVariants({ size: "lg" }), "h-11 max-md:flex-1")}
      >
        {t("volunteer.mission.done.next")}
      </Link>
    );
  }

  const summary = (
    <dl className="flex flex-col gap-3 text-sm">
      <div>
        <dt className="text-muted-foreground">
          {t("volunteer.mission.summary.food")}
        </dt>
        <dd className="font-medium">
          {dish} ·{" "}
          {t("volunteer.missions.portions", { count: listing.portions })}
        </dd>
      </div>
      <div>
        <dt className="text-muted-foreground">
          {t("volunteer.mission.summary.pickup")}
        </dt>
        <dd className="font-medium">{donor.name}</dd>
        <dd>{donor.address}</dd>
      </div>
      <div>
        <dt className="text-muted-foreground">
          {t("volunteer.mission.summary.dropoff")}
        </dt>
        <dd className="font-medium">{point.name}</dd>
        <dd>{point.address}</dd>
      </div>
      <div>
        <dt className="text-muted-foreground">
          {t("volunteer.missions.deliverByLabel")}
        </dt>
        <dd className="font-medium">{formatSlTime(rescue.safeUntil)}</dd>
      </div>
    </dl>
  );

  return (
    <PageContainer>
      <BackLink label={t("volunteer.active.backList")} />
      <header className="flex flex-col gap-2" data-tour="mission-header">
        <h2 className="text-2xl font-semibold tracking-tight">
          <Route rescue={rescue} t={t} />
        </h2>
        <div>
          <StatusBadge status={rescue.status} />
        </div>
      </header>
      <StepIndicator
        steps={labels}
        current={mission.index}
        label={t("volunteer.mission.steps.label")}
      />

      {!done && clock.status === "hurry" ? (
        <HurryBanner
          minutesLeft={clock.minutesLeft}
          hostName={point.name}
          hostPhone={point.phone}
          onCall={() =>
            toast(
              t("volunteer.mission.hurry.calling", {
                host: point.name,
                phone: point.phone,
              }),
            )
          }
          onCantMakeIt={() => setWithdrawOpen(true)}
        />
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
        <section
          aria-labelledby={`${hintId}-step`}
          className="flex min-w-0 flex-col gap-5"
        >
          {!done && mission.step !== "toPoint" ? (
            <SafetyClock
              cookedAt={listing.cookedAt}
              storage={listing.storage}
              now={now}
              size="sm"
              className="lg:hidden"
            />
          ) : null}
          <h3 id={`${hintId}-step`} className="text-lg font-semibold">
            {labels[mission.index]}
          </h3>
          {body}
        </section>
        <aside className="hidden flex-col gap-4 self-start lg:sticky lg:top-20 lg:flex">
          {!done ? (
            <SafetyClock
              cookedAt={listing.cookedAt}
              storage={listing.storage}
              now={now}
              size="lg"
            />
          ) : null}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">
                {t("volunteer.mission.summary.title")}
              </CardTitle>
            </CardHeader>
            <CardContent>{summary}</CardContent>
          </Card>
        </aside>
      </div>

      <details className="rounded-xl ring-1 ring-foreground/10 lg:hidden">
        <summary className="flex min-h-11 cursor-pointer items-center px-4 font-medium">
          {t("volunteer.mission.summary.title")}
        </summary>
        <div className="px-4 pb-4">{summary}</div>
      </details>

      {pickupQueued && mission.step === "handover" ? <QueuedNote /> : null}
      {action ? (
        <StickyActionBar className="max-md:flex-row">{action}</StickyActionBar>
      ) : null}

      <ResponsiveDialog
        open={withdrawOpen}
        onOpenChange={setWithdrawOpen}
        title={t("volunteer.mission.withdraw.title")}
        description={t("volunteer.mission.withdraw.body")}
        footer={
          <>
            <Button
              variant="outline"
              className="h-11"
              onClick={() => setWithdrawOpen(false)}
            >
              {t("volunteer.mission.withdraw.keep")}
            </Button>
            <Button
              className="h-11"
              onClick={() => {
                setWithdrawOpen(false);
                if (withdraw(id, ME, getDemoNow())) {
                  toast(t("volunteer.mission.withdraw.done"), {
                    description: t("volunteer.mission.withdraw.noPenalty"),
                  });
                  router.push("/volunteer");
                } else toast.error(t("volunteer.mission.failed"));
              }}
            >
              {t("volunteer.mission.withdraw.confirm")}
            </Button>
          </>
        }
      >
        <p className="text-sm text-muted-foreground">
          {t("volunteer.mission.withdraw.noPenalty")}
        </p>
      </ResponsiveDialog>
    </PageContainer>
  );
}
