"use client";

import Link from "next/link";
import { ActivityIcon, AwardIcon, HeartHandshakeIcon, PackagePlusIcon, UtensilsIcon } from "lucide-react";
import { PageContainer } from "@/components/shared/layout";
import { StatTile } from "@/components/shared/stat-tile";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DEMO_PERSONAS, getDonor } from "@/lib/data";
import { useT } from "@/lib/i18n/use-t";
import { ROLE_PERSONAS } from "@/lib/navigation";
import {
  donorActiveRescues,
  donorMealsServed,
  donorRecords,
  pointsBalance,
  useRescueStore,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { ActiveRescues } from "./active-rescues";
import { ForecastCard } from "./forecast-card";

/**
 * Ruwan's home. Phones: one column (call to action, active rescues,
 * forecast, stats). From 1024px: left = call to action + active rescues,
 * right = forecast + quick stats.
 */
export function DonorDashboard() {
  const t = useT();
  const donor = getDonor(DEMO_PERSONAS.donor);
  const active = useRescueStore((s) => donorActiveRescues(s).length);
  const meals = useRescueStore((s) => donorMealsServed(s));
  const points = useRescueStore((s) => pointsBalance(s, DEMO_PERSONAS.donor));
  const completed = useRescueStore(
    (s) => donorRecords(s).filter((r) => r.status === "confirmed").length,
  );
  const persona = ROLE_PERSONAS.donor;

  return (
    <PageContainer
      title={t("workspace.nav.home")}
      description={`${t("workspace.viewingAs")} ${t(persona.name)} · ${t(persona.detail)}`}
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="flex min-w-0 flex-col gap-6">
          <Card className="@container bg-primary/5">
            <CardContent className="flex flex-col gap-4 @lg:flex-row @lg:items-center">
              <PackagePlusIcon aria-hidden className="size-10 shrink-0 text-primary" />
              <div className="flex-1">
                <h3 className="text-xl font-semibold">{t("donor.dashboard.cta.title")}</h3>
                <p className="max-w-prose text-muted-foreground">{t("donor.dashboard.cta.body")}</p>
              </div>
              <Link href="/donor/new" data-tour="donor-new" className={cn(buttonVariants({ size: "lg" }), "h-12 self-start px-6 text-base @lg:self-auto")}>
                {t("donor.dashboard.cta.button")}
              </Link>
            </CardContent>
          </Card>

          <ActiveRescues />
        </div>

        <aside className="flex min-w-0 flex-col gap-6">
          <ForecastCard />
          <section aria-labelledby="donor-stats" className="flex flex-col gap-3">
            <h3 id="donor-stats" className="text-base font-semibold">
              {t("donor.dashboard.stats.title")}
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <StatTile icon={ActivityIcon} label={t("donor.dashboard.stats.active")} value={active} />
              <StatTile icon={UtensilsIcon} label={t("donor.dashboard.stats.meals")} value={meals} />
              <StatTile icon={AwardIcon} label={t("donor.dashboard.stats.points")} value={points} />
              <StatTile
                icon={HeartHandshakeIcon}
                label={t("donor.dashboard.stats.rescues")}
                value={(donor?.history.completedRescues ?? 0) + completed}
              />
            </div>
          </section>
        </aside>
      </div>
    </PageContainer>
  );
}
