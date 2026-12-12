"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FlameIcon, InfoIcon } from "lucide-react";
import { PublicHeader } from "@/components/recipient/public-header";
import { DemoClock } from "@/components/shared/demo-clock";
import { PageContainer } from "@/components/shared/layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { DEMO_PERSONAS, SEASON, TEAMS, VOLUNTEERS } from "@/lib/data";
import { LEAGUE_MIN_MISSIONS } from "@/lib/engine/gamification";
import { useT } from "@/lib/i18n/use-t";
import { leagueTable, neighbourhoodProgress, useRescueStore, volunteerStreak } from "@/lib/store/rescue-store";
import { areaKey } from "@/components/volunteer/labels";
import { ThisMonthHere } from "@/components/impact/this-month-here";
import { MONTH_KEYS as MONTHS } from "@/hooks/use-date-labels";
import { ProgressRing } from "./progress-ring";
const num = (n: number) => n.toLocaleString("en");

function QualifyTip() {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger
        closeOnClick={false}
        onClick={() => setOpen((v) => !v)}
        aria-label={t("community.league.whoCounts")}
        className="inline-flex size-11 items-center justify-center rounded-full hover:bg-muted"
      >
        <InfoIcon aria-hidden className="size-4" />
      </TooltipTrigger>
      <TooltipContent className="text-sm leading-snug">
        {t("community.league.qualify", { min: LEAGUE_MIN_MISSIONS })}
      </TooltipContent>
    </Tooltip>
  );
}

/**
 * Community: neighbourhood goals in host-confirmed safe meals, and a team
 * league by on-time rate per active member. No individual ranking; a
 * volunteer's streak only appears if she chose to share it.
 */
export function CommunityView() {
  const t = useT();
  const state = useRescueStore();
  const goals = useMemo(() => neighbourhoodProgress(state), [state]);
  const league = useMemo(() => leagueTable(state), [state]);
  const streak = useMemo(() => volunteerStreak(state), [state]);
  const [featured, ...others] = goals;
  const end = new Date(`${SEASON.ends}T00:00:00Z`);
  const month = t(`gamification.months.${MONTHS[end.getUTCMonth()]}`);
  const me = VOLUNTEERS.find((v) => v.id === DEMO_PERSONAS.volunteer)!;
  const myTeam = TEAMS.find((team) => team.id === me.teamId);

  const goalText = (g: (typeof goals)[number]) =>
    t("community.mission.goal", { area: t(areaKey(g.area)), meals: num(g.meals), target: num(g.targetMeals), month });

  return (
    <>
      <PublicHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 py-6 lg:py-10">
        <PageContainer title={t("community.title")} description={t("community.description")}>
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold leading-snug">
                  {t("community.mission.title")}
                </h2>
                <p className="text-sm text-muted-foreground">{t("community.mission.hint")}</p>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <div className="flex flex-col items-center gap-4 sm:flex-row">
                  <div className="relative">
                    <ProgressRing value={featured.meals / featured.targetMeals} />
                    <span className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-2xl font-bold tabular-nums">
                        {Math.round((featured.meals / featured.targetMeals) * 100)}%
                      </span>
                    </span>
                  </div>
                  <p className="text-center text-lg font-semibold sm:text-start">{goalText(featured)}</p>
                </div>
                <ul className="flex flex-col gap-3 border-t pt-4">
                  {others.map((g) => (
                    <li key={g.area} className="flex items-center gap-3">
                      <ProgressRing value={g.meals / g.targetMeals} size={44} stroke={6} />
                      <span className="text-sm">{goalText(g)}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <h2 className="flex items-center gap-1 text-lg font-semibold leading-snug">
                  {t("community.league.title")}
                  <QualifyTip />
                </h2>
                <p className="text-sm text-muted-foreground">
                  {t("community.league.hint")}{" "}
                  {t("community.league.ends", { day: end.getUTCDate(), month, year: end.getUTCFullYear() })}
                </p>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-12">{t("community.league.cols.rank")}</TableHead>
                      <TableHead>{t("community.league.cols.team")}</TableHead>
                      <TableHead className="text-end">{t("community.league.cols.active")}</TableHead>
                      <TableHead className="text-end">{t("community.league.cols.rate")}</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {league.map((row) => (
                      <TableRow key={row.team.id}>
                        <TableCell className="font-semibold tabular-nums">{row.rank ?? "–"}</TableCell>
                        <TableCell className="whitespace-normal">{row.team.name}</TableCell>
                        <TableCell className="text-end tabular-nums">{row.activeMembers}</TableCell>
                        <TableCell className="text-end tabular-nums">
                          {row.rate === null ? t("community.league.notRanked") : `${Math.round(row.rate * 100)}%`}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <p className="text-sm text-muted-foreground">{t("community.league.qualify", { min: LEAGUE_MIN_MISSIONS })}</p>
                <p className="text-sm text-muted-foreground">{t("community.league.noIndividuals")}</p>
                {state.streakPublic && myTeam ? (
                  <div className="flex flex-col gap-1 border-t pt-4">
                    <h3 className="font-semibold">{t("community.shared.title", { team: myTeam.name })}</h3>
                    <p className="flex items-center gap-2 text-sm">
                      <FlameIcon aria-hidden className="size-4 text-warning" />
                      {t("community.shared.streak", { name: me.name.split(" ")[0], count: streak })}
                    </p>
                  </div>
                ) : null}
              </CardContent>
            </Card>
          </div>
          <ThisMonthHere />
          <p className="max-w-prose text-sm text-muted-foreground">
            {t("community.recipientsNote")}{" "}
            <Link href="/community/rules" className="font-medium text-primary underline underline-offset-4">
              {t("gamification.links.rules")}
            </Link>
          </p>
        </PageContainer>
      </main>
      <DemoClock />
    </>
  );
}
