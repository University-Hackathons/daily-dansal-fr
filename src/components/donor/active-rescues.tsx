"use client";

import Link from "next/link";
import { ChevronRightIcon, InboxIcon } from "lucide-react";
import { EmptyState } from "@/components/shared/empty-state";
import { listingName } from "@/components/shared/notifications/notification-text";
import { StatusBadge } from "@/components/shared/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useDemoNow } from "@/hooks/use-demo-now";
import { formatSlTime, minutesBetween } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { donorActiveRescues, useRescueSelector, useRescueStore, type Rescue } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

export const rescueHref = (id: string) => `/donor/rescue/${id}`;

/** Ruwan's unfinished rescues: cards in a narrow column, a table once the card is ≥ 36rem wide (container query). */
export function ActiveRescues() {
  const t = useT();
  const now = useDemoNow();
  const rescues = useRescueSelector((s) => donorActiveRescues(s));
  const listings = useRescueStore((s) => s.listings);

  const timeLeft = (rescue: Rescue) => {
    const minutes = minutesBetween(now, rescue.safeUntil);
    return minutes > 0
      ? t("donor.dashboard.active.minutesLeft", { minutes })
      : t("donor.dashboard.active.expired");
  };
  const rows = rescues.map((rescue) => {
    const listing = listings[rescue.listingId];
    return { rescue, name: listingName(listing, t), portions: listing?.portions ?? 0 };
  });

  return (
    <Card className="@container">
      <CardHeader>
        <CardTitle className="text-base">{t("donor.dashboard.active.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        {rows.length === 0 ? (
          <EmptyState
            icon={InboxIcon}
            title={t("donor.dashboard.active.empty")}
            description={t("donor.dashboard.active.emptyBody")}
          />
        ) : (
          <>
            <ul className="flex flex-col gap-3 @xl:hidden">
              {rows.map(({ rescue, name, portions }) => (
                <li key={rescue.id}>
                  <Link
                    href={rescueHref(rescue.id)}
                    aria-label={t("donor.dashboard.active.viewLabel", { items: name })}
                    className="flex items-center gap-3 rounded-lg p-3 text-foreground no-underline ring-1 ring-foreground/10 outline-none hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                      <StatusBadge status={rescue.status} />
                      <p className="font-medium">{name}</p>
                      <p className="text-sm text-muted-foreground">
                        {t("donor.dashboard.active.portionsCount", { count: portions })} ·{" "}
                        {t("safetyClock.safeUntil", { time: formatSlTime(rescue.safeUntil) })} · {timeLeft(rescue)}
                      </p>
                    </div>
                    <ChevronRightIcon aria-hidden className="size-5 shrink-0 text-muted-foreground" />
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden @xl:block">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("donor.dashboard.active.status")}</TableHead>
                    <TableHead>{t("donor.dashboard.active.items")}</TableHead>
                    <TableHead className="text-right">{t("donor.dashboard.active.portions")}</TableHead>
                    <TableHead>{t("donor.dashboard.active.safeUntil")}</TableHead>
                    <TableHead>
                      <span className="sr-only">{t("donor.dashboard.active.details")}</span>
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {rows.map(({ rescue, name, portions }) => (
                    <TableRow key={rescue.id}>
                      <TableCell>
                        <StatusBadge status={rescue.status} />
                      </TableCell>
                      <TableCell className="max-w-56 whitespace-normal font-medium">{name}</TableCell>
                      <TableCell className="text-right tabular-nums">{portions}</TableCell>
                      <TableCell className="tabular-nums">
                        {formatSlTime(rescue.safeUntil)}
                        <span className="block text-xs text-muted-foreground">{timeLeft(rescue)}</span>
                      </TableCell>
                      <TableCell className="text-right">
                        <Link
                          href={rescueHref(rescue.id)}
                          aria-label={t("donor.dashboard.active.viewLabel", { items: name })}
                          className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-9")}
                        >
                          {t("donor.dashboard.active.view")}
                          <ChevronRightIcon aria-hidden data-icon="inline-end" />
                        </Link>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
