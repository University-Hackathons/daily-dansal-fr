"use client";

import Link from "next/link";
import { ArrowLeftIcon, CheckIcon, InfoIcon, MinusIcon, PrinterIcon, SearchXIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { foodItemLabel, listingName } from "@/components/shared/notifications/notification-text";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DANSAL_POINTS, VOLUNTEERS, getDonor } from "@/lib/data";
import { getSafetyClock } from "@/lib/engine/safety";
import { formatSlTime, slClock } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { useRescueHydrated, type HandoverChecklist } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { Confirmation, HostCheck, useRecord } from "./record-parts";

const CHECKLIST_ITEMS: (keyof HandoverChecklist)[] = ["sealed", "withinSafeTime", "allergenLabel", "photo"];

const BackLink = ({ label }: { label: string }) => (
  <Link href="/donor/records" className={cn(buttonVariants({ variant: "ghost" }), "-ms-2 h-11 self-start px-2 print:hidden")}>
    <ArrowLeftIcon aria-hidden data-icon="inline-start" />
    {label}
  </Link>
);

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="font-medium sm:text-end">{children}</dd>
    </div>
  );
}

/**
 * One Assurance Record: what was given, the Safety Clock rule, the donor's
 * checklist, both handover confirmations and the host's check.
 * "Print / save as PDF" prints only this record (see .print-area in globals.css).
 */
export function RecordDetail({ id }: { id: string }) {
  const t = useT();
  const hydrated = useRescueHydrated();
  const record = useRecord(id);

  if (!hydrated) {
    return (
      <PageContainer>
        <Skeleton className="h-64 w-full" />
      </PageContainer>
    );
  }
  if (!record) {
    return (
      <PageContainer>
        <BackLink label={t("donor.records.back")} />
        <EmptyState icon={SearchXIcon} title={t("donor.rescue.notFound")} description={t("donor.rescue.notFoundBody")} />
      </PageContainer>
    );
  }

  const { rescue, listing, checkin, donorHandover, volunteerPickup, delivery, hostCheck } = record;
  const donor = getDonor(rescue.donorId);
  const volunteer = VOLUNTEERS.find((v) => v.id === rescue.volunteerId);
  const point = DANSAL_POINTS.find((p) => p.id === rescue.pointId);
  const rule = getSafetyClock(listing, listing.createdAt).explanation;
  const none = t("donor.rescue.none");
  const trail = [checkin, donorHandover, volunteerPickup, delivery, hostCheck].filter((l) => l !== undefined);

  return (
    <PageContainer>
      <BackLink label={t("donor.records.back")} />
      <article className="print-area flex flex-col gap-4 lg:gap-6">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium text-muted-foreground">{t("donor.records.title")}</p>
            <h2 className="text-2xl font-semibold tracking-tight">{listingName(listing, t)}</h2>
            <p className="text-muted-foreground">
              {t("donor.records.detailMeta", {
                donor: donor?.name ?? "",
                date: slClock(listing.createdAt).date,
                time: formatSlTime(listing.createdAt),
              })}
            </p>
            <StatusBadge status={rescue.status} />
          </div>
          <Button variant="outline" className="h-11 shrink-0 print:hidden" onClick={() => window.print()}>
            <PrinterIcon aria-hidden data-icon="inline-start" />
            {t("donor.records.print")}
          </Button>
        </header>

        <div className="grid gap-4 md:grid-cols-2 lg:gap-6 print:grid-cols-2">
          <Card className="print:break-inside-avoid">
            <CardHeader>
              <CardTitle className="text-base">{t("donor.records.food")}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="flex flex-col gap-3">
                <Row label={t("donor.new.draft.items")}>
                  {listing.items?.length ? listing.items.map((i) => foodItemLabel(i, t)).join(", ") : listingName(listing, t)}
                </Row>
                <Row label={t("donor.new.draft.portions")}>{listing.portions}</Row>
                <Row label={t("donor.new.draft.diet")}>
                  {listing.dietTags?.length ? listing.dietTags.map((d) => t(`data.diet.${d}`)).join(", ") : none}
                </Row>
                <Row label={t("donor.new.draft.allergens")}>
                  {listing.allergens?.length ? listing.allergens.map((a) => t(`data.allergens.${a}`)).join(", ") : none}
                </Row>
              </dl>
            </CardContent>
          </Card>

          <Card className="print:break-inside-avoid">
            <CardHeader>
              <CardTitle className="text-base">{t("safetyClock.title")}</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <dl className="flex flex-col gap-3">
                <Row label={t("donor.records.cookedAt")}>{formatSlTime(listing.cookedAt)}</Row>
                <Row label={t("donor.new.safety.storage")}>{t(`data.storage.${listing.storage}`)}</Row>
                <Row label={t("donor.records.columns.safeUntil")}>{formatSlTime(rescue.safeUntil)}</Row>
              </dl>
              <p className="text-sm text-muted-foreground">{t(rule.key, rule.vars)}</p>
            </CardContent>
          </Card>

          <Card className="print:break-inside-avoid">
            <CardHeader>
              <CardTitle className="text-base">{t("donor.rescue.handover.checklist")}</CardTitle>
            </CardHeader>
            <CardContent>
              {donorHandover?.checklist ? (
                <ul className="flex flex-col gap-2">
                  {CHECKLIST_ITEMS.map((item) => {
                    const ok = donorHandover.checklist?.[item] === true;
                    return (
                      <li key={item} className="flex items-center gap-2">
                        {ok ? (
                          <CheckIcon aria-hidden className="size-4 shrink-0 text-success" />
                        ) : (
                          <MinusIcon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                        )}
                        <span>{t(`donor.rescue.handover.items.${item}`)}</span>
                        <span className="ms-auto text-sm text-muted-foreground">
                          {ok ? t("donor.records.yes") : t("donor.records.no")}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">{t("donor.records.noChecklist")}</p>
              )}
            </CardContent>
          </Card>

          <Card className="print:break-inside-avoid">
            <CardHeader>
              <CardTitle className="text-base">{t("donor.records.confirmations")}</CardTitle>
            </CardHeader>
            <CardContent>
              <dl className="flex flex-col gap-3">
                <Row label={t("donor.records.columns.donor")}>
                  <Confirmation log={donorHandover} />
                </Row>
                <Row label={t("donor.records.volunteerNamed", { name: volunteer?.name.split(" ")[0] ?? "" })}>
                  <Confirmation log={volunteerPickup} />
                </Row>
                <Row label={t("donor.records.hostNamed", { point: point?.name ?? "" })}>
                  <HostCheck record={record} />
                </Row>
              </dl>
            </CardContent>
          </Card>
        </div>

        {trail.length > 0 ? (
          <Card className="print:break-inside-avoid">
            <CardHeader>
              <CardTitle className="text-base">{t("donor.records.trail")}</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="flex flex-col gap-2">
                {trail.map((log) => (
                  <li key={log.id} className="flex justify-between gap-4 border-b pb-2 last:border-0 last:pb-0">
                    <span>{t(`donor.records.kind.${log.kind}`)}</span>
                    <span className="tabular-nums text-muted-foreground">{formatSlTime(log.at)}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        ) : null}

        <footer className="flex flex-col gap-1 text-sm text-muted-foreground">
          <p className="flex items-start gap-2">
            <InfoIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
            {t("donor.records.note")}
          </p>
          <p className="hidden print:block">{t("donor.records.printFooter")}</p>
        </footer>
      </article>
    </PageContainer>
  );
}
