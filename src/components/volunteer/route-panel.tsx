"use client";

import Link from "next/link";
import { BellRingIcon, MoonIcon, SettingsIcon } from "lucide-react";
import { SvgMap } from "@/components/shared/svg-map";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Area, GridPoint } from "@/lib/data/types";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";
import { formatClock12 } from "./format";
import { areaKey } from "./labels";

export interface RoutePanelProps {
  route: GridPoint[];
  ends: { start: Area; end: Area };
  offers: { used: number; cap: number };
  quiet: { start: string; end: string };
  className?: string;
}

/** Desktop side panel on Missions: usual route on the SVG map, weekly offers used, quiet hours. */
export function RoutePanel({
  route,
  ends,
  offers,
  quiet,
  className,
}: RoutePanelProps) {
  const t = useT();
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="text-base">
          {t("volunteer.missions.panel.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <SvgMap
          route={route}
          routeEnds={{
            start: t(areaKey(ends.start)),
            end: t(areaKey(ends.end)),
          }}
        />
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 text-sm">
            <span className="inline-flex items-center gap-2 font-medium">
              <BellRingIcon
                aria-hidden
                className="size-4 text-muted-foreground"
              />
              {t("volunteer.missions.panel.offers")}
            </span>
            <span className="tabular-nums">
              {t("volunteer.missions.panel.offersValue", offers)}
            </span>
          </div>
          <Progress
            value={(offers.used / offers.cap) * 100}
            aria-label={t("volunteer.missions.offersUsed", offers)}
          />
          <p className="text-sm text-muted-foreground">
            {t("volunteer.missions.panel.offersHint")}
          </p>
        </div>
        <p className="flex items-center gap-2 text-sm">
          <MoonIcon aria-hidden className="size-4 text-muted-foreground" />
          {t("volunteer.missions.quiet", {
            start: formatClock12(quiet.start),
            end: formatClock12(quiet.end),
          })}
        </p>
        <Link
          href="/volunteer/setup"
          className={cn(buttonVariants({ variant: "outline" }), "h-11")}
        >
          <SettingsIcon aria-hidden data-icon="inline-start" />
          {t("volunteer.missions.changeAvailability")}
        </Link>
      </CardContent>
    </Card>
  );
}
