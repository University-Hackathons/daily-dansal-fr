"use client";

import { PageContainer } from "@/components/shared/layout";
import { Skeleton } from "@/components/ui/skeleton";
import { useT } from "@/lib/i18n/use-t";
import {
  needsVolunteerSetup,
  useRescueHydrated,
  useRescueStore,
} from "@/lib/store/rescue-store";
import { VolunteerSetupForm } from "./setup-form";

/** Centred max-w-2xl card from 768px; full width with a sticky action bar on phones. */
export function VolunteerSetupPage() {
  const t = useT();
  const hydrated = useRescueHydrated();
  const firstVisit = useRescueStore(needsVolunteerSetup);
  return (
    <PageContainer width="narrow">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            {firstVisit
              ? t("volunteer.setup.welcomeTitle")
              : t("volunteer.setup.title")}
          </h1>
          <p className="max-w-prose text-muted-foreground">
            {t("volunteer.setup.description")}
          </p>
        </header>
        {hydrated ? (
          <VolunteerSetupForm firstVisit={firstVisit} />
        ) : (
          <div role="status" className="flex flex-col gap-4">
            <span className="sr-only">{t("volunteer.missions.loading")}</span>
            <Skeleton className="h-96 w-full" />
          </div>
        )}
      </div>
    </PageContainer>
  );
}
