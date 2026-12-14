"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  BanIcon,
  SearchXIcon,
  CheckCircle2Icon,
  ClockIcon,
  FlaskConicalIcon,
  GaugeIcon,
  InfoIcon,
  LockIcon,
  RotateCcwIcon,
  ScaleIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
  UsersIcon,
  type LucideIcon,
} from "lucide-react";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { PageContainer } from "@/components/shared/layout";
import { SettingsButton } from "@/components/shared/settings-button";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DANSAL_POINTS,
  DEMO_DATE,
  DONORS,
  SAMPLE_LISTINGS,
  VOLUNTEERS,
  type Listing,
  type Storage,
} from "@/lib/data";
import {
  forecastSurplus,
  formatSlTime,
  getSafetyClock,
  predictDifficulty,
  rankMatches,
  SAFETY_WINDOW_HOURS,
  screenListing,
  type Explanation,
  type MatchResult,
  type SafetyStatus,
  type ScreeningLevel,
} from "@/lib/engine";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";
import { EmptyState } from "@/components/shared/empty-state";
import { LevelBadge, type Tone } from "./level-badge";
import { ScoreBreakdown } from "./score-breakdown";

/* ───────────── Inputs ───────────── */

const STORAGES: Storage[] = ["room_temp", "hot_held", "refrigerated"];
/** Slider: 17:00 on the demo Friday to 01:00 the next morning, in minutes after midnight. */
const TIME_MIN = 17 * 60;
const TIME_MAX = 25 * 60;
const TIME_DEFAULT = 20 * 60;
const DEMO_MIDNIGHT = new Date(`${DEMO_DATE}T00:00:00+05:30`).getTime();
const TOP_MATCHES = 5;

const SAFETY_TONE: Record<SafetyStatus, Tone> = { safe: "success", hurry: "warning", expired: "danger" };
const SAFETY_ICON: Record<SafetyStatus, LucideIcon> = {
  safe: ShieldCheckIcon,
  hurry: ClockIcon,
  expired: LockIcon,
};
const SCREEN_TONE: Record<ScreeningLevel, Tone> = { ok: "success", check: "warning", block: "danger" };
const SCREEN_ICON: Record<ScreeningLevel, LucideIcon> = {
  ok: CheckCircle2Icon,
  check: AlertTriangleIcon,
  block: BanIcon,
};

const volunteerById = new Map(VOLUNTEERS.map((v) => [v.id, v]));
const pointById = new Map(DANSAL_POINTS.map((p) => [p.id, p]));
const donorById = new Map(DONORS.map((d) => [d.id, d]));

/* ───────────── Small pieces ───────────── */

function Reasons({ reasons, className }: { reasons: Explanation[]; className?: string }) {
  const t = useT();
  return (
    <ul className={cn("grid list-disc gap-1 pl-5 text-sm", className)}>
      {reasons.map((r, i) => (
        <li key={`${r.key}-${i}`}>{t(r.key, r.vars)}</li>
      ))}
    </ul>
  );
}

function RuleBadge() {
  const t = useT();
  return (
    <span className="inline-flex w-fit items-center gap-1 rounded-full border border-foreground/20 px-2.5 py-0.5 text-xs font-semibold">
      <ScaleIcon aria-hidden className="size-3.5" />
      {t("lab.rule")}
    </span>
  );
}

function ResultCard({
  icon: Icon,
  title,
  badge,
  description,
  children,
  className,
}: {
  icon: LucideIcon;
  title: string;
  badge: ReactNode;
  description?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex flex-wrap items-center gap-x-2 gap-y-1 text-lg">
          <Icon aria-hidden className="size-5 text-primary" />
          {title}
        </CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
        <div>{badge}</div>
      </CardHeader>
      <CardContent className="grid gap-3">{children}</CardContent>
    </Card>
  );
}

function matchNames(m: MatchResult) {
  return { volunteer: volunteerById.get(m.volunteerId), point: pointById.get(m.pointId) };
}

/* ───────────── Page ───────────── */

/**
 * /lab: a public "how it works" page for judges. Every number comes from
 * lib/engine (pure, deterministic functions) run on lib/data seed data.
 */
export function LabView() {
  const t = useT();
  const ids = { listing: useId(), time: useId(), storage: useId(), poya: useId(), rainy: useId() };

  const [listingId, setListingId] = useState(SAMPLE_LISTINGS[0].id);
  const [minutes, setMinutes] = useState(TIME_DEFAULT);
  const [storage, setStorage] = useState<Storage>(SAMPLE_LISTINGS[0].storage);
  const [isPoya, setIsPoya] = useState(false);
  const [isRainy, setIsRainy] = useState(false);

  const base = SAMPLE_LISTINGS.find((l) => l.id === listingId) ?? SAMPLE_LISTINGS[0];
  const listing: Listing = useMemo(() => ({ ...base, storage }), [base, storage]);
  const donor = donorById.get(listing.donorId);
  const now = useMemo(() => new Date(DEMO_MIDNIGHT + minutes * 60_000), [minutes]);

  const results = useMemo(() => {
    const ranked = rankMatches(listing, VOLUNTEERS, DANSAL_POINTS, now);
    const eligible = ranked.filter((m) => m.eligible);
    return {
      clock: getSafetyClock(listing, now),
      eligible,
      excluded: ranked.filter((m) => !m.eligible),
      difficulty: donor ? predictDifficulty(listing, donor.history) : null,
      forecast: donor ? forecastSurplus(donor.surplusHistory, DEMO_DATE, { isPoya, isRainy }) : null,
      screening: screenListing(listing, now),
    };
  }, [listing, now, donor, isPoya, isRainy]);

  const { clock, eligible, excluded, difficulty, forecast, screening } = results;
  // A listing screening blocks is never offered to volunteers.
  const blocked = screening.level === "block";
  const top = eligible.slice(0, TOP_MATCHES);
  const windowMinutes = SAFETY_WINDOW_HOURS[listing.storage] * 60;
  const SafetyIcon = SAFETY_ICON[clock.status];
  const ScreenIcon = SCREEN_ICON[screening.level];

  const selectListing = (id: string) => {
    const next = SAMPLE_LISTINGS.find((l) => l.id === id);
    if (!next) return;
    setListingId(id);
    setStorage(next.storage);
  };

  const reset = () => {
    selectListing(SAMPLE_LISTINGS[0].id);
    setMinutes(TIME_DEFAULT);
    setIsPoya(false);
    setIsRainy(false);
  };

  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "-ml-2 min-w-11 gap-2 px-2")}>
            <ArrowLeftIcon aria-hidden />
            <span className="max-sm:sr-only">{t("lab.backHome")}</span>
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageSwitcher />
            <SettingsButton />
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex flex-1 py-8 lg:py-10">
        <PageContainer width="wide" title={t("lab.title")} description={t("lab.intro")}>
          <Alert>
            <InfoIcon aria-hidden />
            <AlertDescription className="text-base text-foreground">{t("lab.note")}</AlertDescription>
          </Alert>

          <div className="grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] xl:grid-cols-[20rem_minmax(0,1fr)]">
            {/* Controls */}
            <Card className="lg:sticky lg:top-[calc(var(--offline-offset)+1rem)]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FlaskConicalIcon aria-hidden className="size-5 text-primary" />
                  {t("lab.controls.title")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-6">
                <div className="grid gap-2">
                  <Label id={ids.listing}>{t("lab.controls.listing")}</Label>
                  <Select
                    value={listingId}
                    onValueChange={(v) => v && selectListing(v)}
                    items={SAMPLE_LISTINGS.map((l) => ({ value: l.id, label: t(l.title) }))}
                  >
                    <SelectTrigger aria-labelledby={ids.listing} className="h-11 w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false}>
                      {SAMPLE_LISTINGS.map((l) => (
                        <SelectItem key={l.id} value={l.id}>
                          {t(l.title)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">
                    {t("lab.listingMeta", {
                      donor: donor?.name ?? "",
                      portions: listing.portions,
                      time: formatSlTime(listing.cookedAt),
                    })}
                  </p>
                </div>

                <div className="grid gap-3">
                  <div className="flex items-baseline justify-between gap-2">
                    <Label id={ids.time}>{t("lab.controls.time")}</Label>
                    <output aria-live="polite" className="font-mono text-lg font-semibold tabular-nums">
                      {formatSlTime(now)}
                    </output>
                  </div>
                  <Slider
                    aria-labelledby={ids.time}
                    min={TIME_MIN}
                    max={TIME_MAX}
                    step={5}
                    value={minutes}
                    onValueChange={(v) => setMinutes(Array.isArray(v) ? v[0] : v)}
                    getAriaValueText={() => formatSlTime(now)}
                    className="py-3"
                  />
                  <p className="text-sm text-muted-foreground">{t("lab.controls.timeHint")}</p>
                </div>

                <div className="grid gap-2">
                  <Label id={ids.storage}>{t("lab.controls.storage")}</Label>
                  <RadioGroup
                    aria-labelledby={ids.storage}
                    value={storage}
                    onValueChange={(v) => setStorage(v as Storage)}
                    className="gap-0"
                  >
                    {STORAGES.map((s) => (
                      <Label
                        key={s}
                        className="flex min-h-11 cursor-pointer items-center gap-3 font-normal"
                      >
                        <RadioGroupItem value={s} />
                        {t(`lab.storage.${s}`)}
                      </Label>
                    ))}
                  </RadioGroup>
                </div>

                <Button variant="outline" onClick={reset}>
                  <RotateCcwIcon data-icon="inline-start" aria-hidden />
                  {t("lab.controls.reset")}
                </Button>
              </CardContent>
            </Card>

            {/* Results */}
            <div className="grid min-w-0 gap-6">
              {/* Safety Clock */}
              <ResultCard
                icon={ClockIcon}
                title={t("lab.safety.title")}
                badge={
                  <div className="flex flex-wrap items-center gap-2">
                    <LevelBadge tone={SAFETY_TONE[clock.status]}>
                      <SafetyIcon aria-hidden />
                      {t(`lab.safetyStatus.${clock.status}`)}
                    </LevelBadge>
                    <RuleBadge />
                  </div>
                }
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="text-2xl font-bold tabular-nums">
                    {clock.minutesLeft > 0
                      ? t("lab.safety.minutesLeft", { minutes: clock.minutesLeft })
                      : t("lab.safety.expiredAgo", { minutes: Math.abs(clock.minutesLeft) })}
                  </p>
                  <p className="text-muted-foreground">
                    {t("lab.safety.safeUntil", { time: formatSlTime(clock.safeUntil) })}
                  </p>
                </div>
                <Progress
                  value={Math.max(0, Math.min(100, (clock.minutesLeft / windowMinutes) * 100))}
                  aria-label={t("lab.safety.title")}
                />
                {clock.locked ? (
                  <p className="flex items-center gap-2 font-medium text-danger">
                    <LockIcon aria-hidden className="size-4" />
                    {t("lab.safety.locked")}
                  </p>
                ) : null}
                <p className="text-sm">
                  <span className="font-semibold">{t("lab.why")} </span>
                  {t(clock.explanation.key, clock.explanation.vars)}
                </p>
              </ResultCard>

              {/* Matches */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg">
                    <UsersIcon aria-hidden className="size-5 text-primary" />
                    {t("lab.matches.title")}
                  </CardTitle>
                  <CardDescription>{t("lab.matches.description")}</CardDescription>
                  <div>
                    <SimulatedBadge />
                  </div>
                </CardHeader>
                <CardContent className="grid gap-4">
                  {blocked ? (
                    <div className="flex gap-3 rounded-lg bg-muted p-4">
                      <BanIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-danger" />
                      <p className="font-semibold">{t("lab.matches.blocked")}</p>
                    </div>
                  ) : top.length === 0 ? (
                    <EmptyState
                      icon={SearchXIcon}
                      title={t("lab.matches.none")}
                      description={t("lab.matches.noneBody")}
                      className="py-6"
                    />
                  ) : (
                    <>
                      <p className="text-sm text-muted-foreground">
                        {t("lab.matches.showing", { count: top.length, total: eligible.length })}
                      </p>

                      {/* Mobile: cards */}
                      <ol className="grid gap-3 md:hidden">
                        {top.map((m, i) => {
                          const { volunteer, point } = matchNames(m);
                          return (
                            <li key={`${m.volunteerId}-${m.pointId}`} className="grid gap-3 rounded-xl p-4 ring-1 ring-foreground/10">
                              <div className="flex items-start justify-between gap-3">
                                <div className="min-w-0">
                                  <p className="text-sm text-muted-foreground">#{i + 1}</p>
                                  <p className="font-semibold">{volunteer?.name}</p>
                                  <p className="text-sm text-muted-foreground">
                                    {volunteer ? t(`lab.vehicle.${volunteer.vehicle}`) : null} → {point?.name}
                                  </p>
                                </div>
                                <p className="text-2xl font-bold tabular-nums" aria-label={t("lab.matches.scoreLabel", { score: m.score })}>
                                  {m.score}
                                </p>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                {t("lab.matches.trip", { minutes: m.tripMinutes, time: formatSlTime(m.arrivesAt) })}
                              </p>
                              <ScoreBreakdown factors={m.factors} penalty={m.fairnessPenalty} />
                              <details className="group">
                                <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-primary">
                                  {t("lab.why")}
                                </summary>
                                <Reasons reasons={m.reasons} />
                              </details>
                            </li>
                          );
                        })}
                      </ol>

                      {/* Tablet/desktop: table */}
                      <div className="hidden overflow-x-auto rounded-xl ring-1 ring-foreground/10 md:block">
                        <Table>
                          <TableCaption className="sr-only">{t("lab.matches.title")}</TableCaption>
                          <TableHeader>
                            <TableRow>
                              <TableHead className="w-12">{t("lab.matches.rank")}</TableHead>
                              <TableHead>{t("lab.matches.volunteer")}</TableHead>
                              <TableHead>{t("lab.matches.score")}</TableHead>
                              <TableHead className="w-48">{t("lab.matches.breakdown")}</TableHead>
                              <TableHead>{t("lab.why")}</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {top.map((m, i) => {
                              const { volunteer, point } = matchNames(m);
                              return (
                                <TableRow key={`${m.volunteerId}-${m.pointId}`} className="align-top">
                                  <TableCell className="font-semibold tabular-nums">{i + 1}</TableCell>
                                  <TableCell className="whitespace-normal">
                                    <p className="font-semibold">{volunteer?.name}</p>
                                    <p className="text-muted-foreground">
                                      {volunteer ? t(`lab.vehicle.${volunteer.vehicle}`) : null} → {point?.name}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                      {t("lab.matches.trip", { minutes: m.tripMinutes, time: formatSlTime(m.arrivesAt) })}
                                    </p>
                                  </TableCell>
                                  <TableCell className="text-2xl font-bold tabular-nums">
                                    <span aria-label={t("lab.matches.scoreLabel", { score: m.score })}>{m.score}</span>
                                  </TableCell>
                                  <TableCell>
                                    <ScoreBreakdown factors={m.factors} penalty={m.fairnessPenalty} />
                                  </TableCell>
                                  <TableCell className="min-w-48 whitespace-normal">
                                    <Reasons reasons={m.reasons} />
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </div>
                    </>
                  )}

                  {excluded.length && !blocked ? (
                    <details className="rounded-lg bg-muted/60 px-4">
                      <summary className="flex min-h-11 cursor-pointer items-center font-semibold">
                        {t("lab.matches.excludedTitle", { count: excluded.length })}
                      </summary>
                      <p className="pb-3 text-sm text-muted-foreground">{t("lab.matches.excludedHint")}</p>
                      <ul className="grid gap-3 pb-4">
                        {excluded.map((m) => {
                          const { volunteer, point } = matchNames(m);
                          return (
                            <li key={`${m.volunteerId}-${m.pointId}`}>
                              <p className="text-sm font-medium">
                                {volunteer?.name} → {point?.name}
                              </p>
                              <Reasons reasons={m.exclusions} className="text-muted-foreground" />
                            </li>
                          );
                        })}
                      </ul>
                    </details>
                  ) : null}
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {/* Difficulty */}
                {difficulty ? (
                  <ResultCard
                    icon={GaugeIcon}
                    title={t("lab.difficulty.title")}
                    badge={
                      <div className="flex flex-wrap items-center gap-2">
                        <LevelBadge tone={difficulty.level === "easy" ? "success" : difficulty.level === "moderate" ? "info" : "warning"}>
                          {t(`lab.difficulty.${difficulty.level}`)}
                        </LevelBadge>
                        <SimulatedBadge />
                      </div>
                    }
                  >
                    <p className="text-sm font-semibold">{t("lab.why")}</p>
                    <Reasons reasons={difficulty.reasons} />
                  </ResultCard>
                ) : null}

                {/* Forecast */}
                {forecast && donor ? (
                  <ResultCard
                    icon={TrendingUpIcon}
                    title={t("lab.forecast.title")}
                    description={t("lab.forecast.description", { donor: donor.name })}
                    badge={<SimulatedBadge />}
                  >
                    <p className="text-2xl font-bold tabular-nums">
                      {t("lab.forecast.range", { low: forecast.low, high: forecast.high })}
                    </p>
                    <div className="grid">
                      <div className="flex min-h-11 items-center justify-between gap-3">
                        <Label htmlFor={ids.poya} className="font-normal">{t("lab.forecast.poya")}</Label>
                        <Switch id={ids.poya} checked={isPoya} onCheckedChange={setIsPoya} />
                      </div>
                      <div className="flex min-h-11 items-center justify-between gap-3">
                        <Label htmlFor={ids.rainy} className="font-normal">{t("lab.forecast.rainy")}</Label>
                        <Switch id={ids.rainy} checked={isRainy} onCheckedChange={setIsRainy} />
                      </div>
                    </div>
                    <p className="text-sm">
                      <span className="font-semibold">{t("lab.why")} </span>
                      {t(forecast.method.key, forecast.method.vars)}
                    </p>
                  </ResultCard>
                ) : null}

                {/* Screening */}
                <ResultCard
                  icon={ShieldCheckIcon}
                  title={t("lab.screening.title")}
                  className="md:col-span-2 xl:col-span-1"
                  badge={
                    <div className="flex flex-wrap items-center gap-2">
                      <LevelBadge tone={SCREEN_TONE[screening.level]}>
                        <ScreenIcon aria-hidden />
                        {t(`lab.screening.${screening.level}`)}
                      </LevelBadge>
                      <RuleBadge />
                    </div>
                  }
                >
                  <Reasons reasons={screening.reasons} />
                  <p className="text-sm text-muted-foreground">{t("lab.screening.never")}</p>
                </ResultCard>
              </div>
            </div>
          </div>
        </PageContainer>
      </main>
    </>
  );
}
