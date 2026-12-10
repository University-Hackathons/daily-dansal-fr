"use client";

import { useId, useMemo } from "react";
import { FlameIcon, SnowflakeIcon } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { FREEZES_PER_MONTH, canFreeze, upcomingWeeks, weekStart } from "@/lib/engine/gamification";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import { freezesLeft, useRescueHydrated, useRescueStore, volunteerStreakInfo } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"] as const;

/**
 * Hashini's kept-promise streak: +1 per on-time mission the host confirmed;
 * a no-show breaks it, declining never does. She can freeze up to 2 exam or
 * holiday weeks a month. Private unless she chooses to show it.
 */
export function StreakCard() {
  const t = useT();
  const id = useId();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const state = useRescueStore();
  const freeze = useRescueStore((s) => s.freezeWeek);
  const unfreeze = useRescueStore((s) => s.unfreezeWeek);
  const setPublic = useRescueStore((s) => s.setStreakPublic);
  const info = useMemo(() => volunteerStreakInfo(state), [state]);
  const weeks = upcomingWeeks(now, 4);
  const thisWeek = weekStart(now);
  const left = freezesLeft(state, now);

  const label = (week: string) => {
    const d = new Date(`${week}T00:00:00Z`);
    const end = new Date(d);
    end.setUTCDate(d.getUTCDate() + 6);
    const fmt = (x: Date) => `${x.getUTCDate()} ${t(`gamification.months.${MONTHS[x.getUTCMonth()]}`)}`;
    return `${fmt(d)} – ${fmt(end)}`;
  };

  const toggle = (week: string, frozen: boolean) => {
    if (frozen) {
      if (unfreeze(week, getDemoNow())) toast(t("gamification.streak.unfrozen", { week: label(week) }));
      return;
    }
    const why = canFreeze(state.streakFreezes, week, getDemoNow());
    if (why) {
      toast.error(t(`gamification.streak.refused.${why}`, { max: FREEZES_PER_MONTH }));
      return;
    }
    if (freeze(week, getDemoNow())) toast.success(t("gamification.streak.frozen", { week: label(week) }));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <FlameIcon aria-hidden className="size-5 text-warning" />
          {t("gamification.streak.title")}
        </CardTitle>
        <p className="text-sm text-muted-foreground">{t("gamification.streak.private")}</p>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <p className="flex items-baseline gap-2">
          <span className="text-4xl font-bold tabular-nums">{hydrated ? info.streak : "–"}</span>
          <span className="text-muted-foreground">{t("gamification.streak.unit", { count: info.streak })}</span>
        </p>
        <ul className="flex list-disc flex-col gap-1 ps-5 text-sm">
          <li>{t("gamification.streak.rules.onTime")}</li>
          <li>{t("gamification.streak.rules.noShow")}</li>
          <li>{t("gamification.streak.rules.decline")}</li>
        </ul>
        {hydrated && info.forgiven > 0 ? (
          <p className="text-sm text-muted-foreground">{t("gamification.streak.forgiven", { count: info.forgiven })}</p>
        ) : null}

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 font-medium">{t("gamification.streak.freezeTitle")}</legend>
          <p className="text-sm text-muted-foreground">
            {t("gamification.streak.freezeHint", { max: FREEZES_PER_MONTH, left })}
          </p>
          <ul className="grid gap-2 sm:grid-cols-2">
            {weeks.map((week) => {
              const frozen = state.streakFreezes.includes(week);
              return (
                <li key={week}>
                  <Button
                    variant={frozen ? "default" : "outline"}
                    aria-pressed={frozen}
                    disabled={!hydrated}
                    className={cn("h-auto min-h-11 w-full justify-start py-2 text-start whitespace-normal")}
                    onClick={() => toggle(week, frozen)}
                  >
                    <SnowflakeIcon aria-hidden data-icon="inline-start" />
                    <span className="flex flex-col">
                      <span>{label(week)}</span>
                      <span className="text-xs font-normal">
                        {week === thisWeek ? `${t("gamification.streak.thisWeek")} · ` : ""}
                        {frozen ? t("gamification.streak.frozenState") : t("gamification.streak.freeze")}
                      </span>
                    </span>
                  </Button>
                </li>
              );
            })}
          </ul>
          {hydrated && state.streakFreezes.includes(thisWeek) ? (
            <p className="text-sm font-medium">{t("gamification.streak.noOffers")}</p>
          ) : null}
        </fieldset>

        <div className="flex items-center justify-between gap-4 border-t pt-4">
          <label htmlFor={`${id}-public`} className="flex flex-col gap-0.5">
            <span className="font-medium">{t("gamification.streak.showLabel")}</span>
            <span className="text-sm text-muted-foreground">{t("gamification.streak.showHint")}</span>
          </label>
          <Switch
            id={`${id}-public`}
            checked={state.streakPublic}
            disabled={!hydrated}
            onCheckedChange={(on) => {
              setPublic(on, getDemoNow());
              toast.success(on ? t("gamification.streak.nowPublic") : t("gamification.streak.nowPrivate"));
            }}
          />
        </div>
      </CardContent>
    </Card>
  );
}
