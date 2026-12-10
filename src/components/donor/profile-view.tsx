"use client";

import { BadgeGrid, CommunityLinks, PointsPanel } from "@/components/gamification";
import { PageContainer } from "@/components/shared/layout";
import { Card, CardContent } from "@/components/ui/card";
import { DEMO_PERSONAS, getDonor } from "@/lib/data";
import { useT } from "@/lib/i18n/use-t";

/** Ruwan's profile: Sunrise Bakery, points (released only after host confirmation) and badges. */
export function DonorProfileView() {
  const t = useT();
  const donor = getDonor(DEMO_PERSONAS.donor)!;
  return (
    <PageContainer title={donor.name} description={t("gamification.donorProfile.description")}>
      <Card className="max-w-2xl">
        <CardContent>
          <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-[auto_1fr]">
            <dt className="text-muted-foreground">{t("gamification.donorProfile.owner")}</dt>
            <dd className="font-medium">{donor.owner}</dd>
            <dt className="text-muted-foreground">{t("gamification.donorProfile.address")}</dt>
            <dd className="font-medium">{donor.address}</dd>
          </dl>
        </CardContent>
      </Card>
      <PointsPanel personId={donor.id} role="donor" />
      <BadgeGrid personId={donor.id} role="donor" />
      <CommunityLinks />
    </PageContainer>
  );
}
