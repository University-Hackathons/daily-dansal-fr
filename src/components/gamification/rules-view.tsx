"use client";

import Link from "next/link";
import { CheckIcon, ShieldAlertIcon, XIcon, type LucideIcon } from "lucide-react";
import { PublicHeader } from "@/components/recipient/public-header";
import { DemoClock } from "@/components/shared/demo-clock";
import { PageContainer } from "@/components/shared/layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { POINTS_RULES } from "@/lib/engine/points";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";

const EARNS: TranslationKey[] = [
  "community.rules.earns.volunteer",
  "community.rules.earns.volunteerOnTime",
  "community.rules.earns.donor",
  "community.rules.earns.donorOnTime",
];
const NEVER: TranslationKey[] = [
  "community.rules.never.kg",
  "community.rules.never.receiving",
  "community.rules.never.listing",
  "community.rules.never.declining",
];
const GUARDS: TranslationKey[] = [
  "community.rules.guards.host",
  "community.rules.guards.rejection",
  "community.rules.guards.checkins",
  "community.rules.guards.cap",
  "community.rules.guards.league",
];

function RuleList({ title, items, icon: Icon }: { title: string; items: TranslationKey[]; icon: LucideIcon }) {
  const t = useT();
  return (
    <Card>
      <CardHeader>
        <h2 className="text-lg font-semibold leading-snug">
          {title}
        </h2>
      </CardHeader>
      <CardContent>
        <ul className="flex flex-col gap-3">
          {items.map((key) => (
            <li key={key} className="flex items-start gap-3">
              <Icon aria-hidden className="mt-0.5 size-5 shrink-0" />
              <span>{t(key, { ...POINTS_RULES, cap: POINTS_RULES.dailyCap })}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

/** "How points work": plain rules, readable by anyone, no login. */
export function RulesView() {
  const t = useT();
  return (
    <>
      <PublicHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 py-6 lg:py-10">
        <PageContainer width="narrow" title={t("community.rules.title")} description={t("community.rules.description")}>
          <RuleList title={t("community.rules.earnsTitle")} items={EARNS} icon={CheckIcon} />
          <RuleList title={t("community.rules.neverTitle")} items={NEVER} icon={XIcon} />
          <RuleList title={t("community.rules.guardsTitle")} items={GUARDS} icon={ShieldAlertIcon} />
          <p className="max-w-prose">{t("community.rules.recipients")}</p>
          <Link href="/community" className="inline-flex min-h-11 w-fit items-center font-medium text-primary underline underline-offset-4">
            {t("community.rules.back")}
          </Link>
        </PageContainer>
      </main>
      <DemoClock />
    </>
  );
}
