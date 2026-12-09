"use client";

import Link from "next/link";
import { ChevronRightIcon, FileCheck2Icon, InfoIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { listingName } from "@/components/shared/notifications/notification-text";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { useRescueHydrated } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { Confirmation, HostCheck, recordHref, useDonorRecords } from "./record-parts";

/** Ruwan's Assurance Record: cards on phones, a table once there's room (container query). */
export function RecordsList() {
  const t = useT();
  const hydrated = useRescueHydrated();
  const records = useDonorRecords();

  return (
    <PageContainer title={t("donor.records.title")} description={t("donor.records.description")}>
      <p className="flex items-start gap-2 text-sm text-muted-foreground">
        <InfoIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
        {t("donor.records.note")}
      </p>

      {!hydrated ? (
        <Skeleton className="h-48 w-full" />
      ) : records.length === 0 ? (
        <EmptyState
          icon={FileCheck2Icon}
          title={t("donor.records.emptyTitle")}
          description={t("donor.records.emptyBody")}
        />
      ) : (
        <div className="@container">
          <ul className="flex flex-col gap-3 @4xl:hidden">
            {records.map((record) => {
              const { rescue, listing } = record;
              return (
                <li key={rescue.id}>
                  <Link
                    href={recordHref(rescue.id)}
                    className="block rounded-xl bg-card p-4 ring-1 ring-foreground/10 transition-colors hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none motion-reduce:transition-none"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 flex-col gap-1">
                        <StatusBadge status={rescue.status} />
                        <p className="font-semibold">{listingName(listing, t)}</p>
                        <p className="text-sm text-muted-foreground">
                          {t("donor.records.cardMeta", {
                            time: formatSlTime(listing.createdAt),
                            portions: listing.portions,
                            storage: t(`data.storage.${listing.storage}`),
                            safeUntil: formatSlTime(rescue.safeUntil),
                          })}
                        </p>
                      </div>
                      <ChevronRightIcon aria-hidden className="mt-1 size-5 shrink-0 text-muted-foreground" />
                    </div>
                    <dl className="mt-3 grid gap-1.5 text-sm">
                      <div className="flex flex-wrap justify-between gap-x-3">
                        <dt className="text-muted-foreground">{t("donor.records.columns.donor")}</dt>
                        <dd><Confirmation log={record.donorHandover} /></dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-x-3">
                        <dt className="text-muted-foreground">{t("donor.records.columns.volunteer")}</dt>
                        <dd><Confirmation log={record.volunteerPickup} /></dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-x-3">
                        <dt className="text-muted-foreground">{t("donor.records.columns.host")}</dt>
                        <dd><HostCheck record={record} /></dd>
                      </div>
                    </dl>
                  </Link>
                </li>
              );
            })}
          </ul>

          <Card className="hidden py-0 @4xl:block">
            <CardContent className="px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="ps-4">{t("donor.records.columns.time")}</TableHead>
                    <TableHead>{t("donor.records.columns.items")}</TableHead>
                    <TableHead className="text-end">{t("donor.records.columns.portions")}</TableHead>
                    <TableHead>{t("donor.records.columns.storage")}</TableHead>
                    <TableHead>{t("donor.records.columns.safeUntil")}</TableHead>
                    <TableHead>{t("donor.records.columns.donor")}</TableHead>
                    <TableHead>{t("donor.records.columns.volunteer")}</TableHead>
                    <TableHead>{t("donor.records.columns.host")}</TableHead>
                    <TableHead className="pe-4">
                      <span className="sr-only">{t("donor.records.columns.open")}</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {records.map((record) => {
                    const { rescue, listing } = record;
                    const name = listingName(listing, t);
                    return (
                      <TableRow key={rescue.id}>
                        <TableCell className="ps-4 tabular-nums">{formatSlTime(listing.createdAt)}</TableCell>
                        <TableCell className="max-w-48 whitespace-normal">
                          <span className="font-medium">{name}</span>
                          <div className="mt-1">
                            <StatusBadge status={rescue.status} />
                          </div>
                        </TableCell>
                        <TableCell className="text-end tabular-nums">{listing.portions}</TableCell>
                        <TableCell>{t(`data.storage.${listing.storage}`)}</TableCell>
                        <TableCell className="tabular-nums">{formatSlTime(rescue.safeUntil)}</TableCell>
                        <TableCell><Confirmation log={record.donorHandover} /></TableCell>
                        <TableCell><Confirmation log={record.volunteerPickup} /></TableCell>
                        <TableCell className="whitespace-normal"><HostCheck record={record} /></TableCell>
                        <TableCell className="pe-4">
                          <Link
                            href={recordHref(rescue.id)}
                            className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9")}
                            aria-label={t("donor.records.viewOne", { item: name })}
                          >
                            {t("donor.records.view")}
                            <ChevronRightIcon aria-hidden data-icon="inline-end" />
                          </Link>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      )}
    </PageContainer>
  );
}
