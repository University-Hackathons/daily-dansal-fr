"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  LaptopIcon,
  PanelLeftIcon,
  SmartphoneIcon,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { StickyActionBar } from "@/components/shared/sticky-action-bar";
import { StatusBadge, type RescueStatus } from "@/components/shared/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { cn } from "@/lib/utils";
import { DocSection } from "./sections";

function Subheading({ children }: { children: React.ReactNode }) {
  return <h3 className="text-xl font-semibold">{children}</h3>;
}

const BREAKPOINTS: { icon: LucideIcon; label: TranslationKey; range: string; body: TranslationKey }[] = [
  { icon: SmartphoneIcon, label: "designSystem.layout.breakpointMobile", range: "< 768px", body: "designSystem.layout.appShellMobile" },
  { icon: PanelLeftIcon, label: "designSystem.layout.breakpointTablet", range: "768–1023px", body: "designSystem.layout.appShellTablet" },
  { icon: LaptopIcon, label: "designSystem.layout.breakpointDesktop", range: "≥ 1024px", body: "designSystem.layout.appShellDesktop" },
];

const CONTAINER_WIDTHS: { className: string; label: TranslationKey }[] = [
  { className: "max-w-[50%]", label: "designSystem.layout.pageContainerNarrow" },
  { className: "max-w-[75%]", label: "designSystem.layout.pageContainerDefault" },
  { className: "max-w-[90%]", label: "designSystem.layout.pageContainerWide" },
];

/** Synthetic example rows; real records come from lib/data in later steps. */
const SAMPLE_ROWS: { id: string; food: TranslationKey; donor: string; safeUntil: string; status: RescueStatus }[] = [
  { id: "r1", food: "designSystem.layout.sampleRice", donor: "Sunrise Bakery", safeUntil: "21:30", status: "matched" },
  { id: "r2", food: "designSystem.layout.sampleBread", donor: "Lake Road Café", safeUntil: "22:05", status: "listed" },
  { id: "r3", food: "designSystem.layout.sampleKottu", donor: "Galle Road Kitchen", safeUntil: "20:40", status: "confirmed" },
];

export function LayoutSection() {
  const t = useT();
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <DocSection id="layout" title="designSystem.layout.title" description="designSystem.layout.description">
      {/* AppShell */}
      <div className="space-y-4">
        <Subheading>{t("designSystem.layout.appShellTitle")}</Subheading>
        <p className="max-w-prose text-muted-foreground">{t("designSystem.layout.appShellBody")}</p>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {BREAKPOINTS.map(({ icon: Icon, label, range, body }) => (
            <Card key={label} size="sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Icon aria-hidden className="size-5 text-primary" />
                  {t(label)}
                  <span className="font-mono text-sm font-normal text-muted-foreground">{range}</span>
                </CardTitle>
                <CardDescription className="text-base">{t(body)}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Link href="/volunteer" className={buttonVariants({ variant: "outline" })}>
          {t("designSystem.layout.appShellLive")}
          <ArrowRightIcon data-icon="inline-end" aria-hidden />
        </Link>
      </div>

      {/* PageContainer */}
      <div className="space-y-4">
        <Subheading>{t("designSystem.layout.pageContainerTitle")}</Subheading>
        <p className="max-w-prose text-muted-foreground">{t("designSystem.layout.pageContainerBody")}</p>
        <div className="space-y-2 rounded-xl bg-muted p-3" aria-hidden>
          {CONTAINER_WIDTHS.map(({ className, label }) => (
            <div
              key={label}
              className={cn(
                "mx-auto rounded-lg border border-dashed border-foreground/30 bg-background px-3 py-2 text-center text-sm text-muted-foreground",
                className,
              )}
            >
              {t(label)}
            </div>
          ))}
        </div>
      </div>

      {/* Cards → table */}
      <div className="space-y-4">
        <Subheading>{t("designSystem.layout.tableTitle")}</Subheading>
        <p className="max-w-prose text-muted-foreground">{t("designSystem.layout.tableBody")}</p>
        <ul className="grid gap-3 md:hidden" aria-label={t("designSystem.layout.tableCaption")}>
          {SAMPLE_ROWS.map((row) => (
            <li key={row.id}>
              <Card size="sm">
                <CardContent className="grid gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-medium">{t(row.food)}</p>
                    <StatusBadge status={row.status} />
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {row.donor} · {t("designSystem.layout.colSafeUntil")} {row.safeUntil}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
        <ScrollArea className="hidden rounded-xl ring-1 ring-foreground/10 md:block">
          <Table>
            <TableCaption className="sr-only">{t("designSystem.layout.tableCaption")}</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>{t("designSystem.layout.colFood")}</TableHead>
                <TableHead>{t("designSystem.layout.colDonor")}</TableHead>
                <TableHead>{t("designSystem.layout.colSafeUntil")}</TableHead>
                <TableHead>{t("designSystem.layout.colStatus")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SAMPLE_ROWS.map((row) => (
                <TableRow key={row.id}>
                  <TableCell className="font-medium">{t(row.food)}</TableCell>
                  <TableCell>{row.donor}</TableCell>
                  <TableCell className="tabular-nums">{row.safeUntil}</TableCell>
                  <TableCell>
                    <StatusBadge status={row.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* ResponsiveDialog */}
      <div className="space-y-4">
        <Subheading>{t("designSystem.layout.dialogTitle")}</Subheading>
        <p className="max-w-prose text-muted-foreground">{t("designSystem.layout.dialogBody")}</p>
        <ResponsiveDialog
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          trigger={<Button variant="outline">{t("designSystem.layout.dialogOpen")}</Button>}
          title={t("designSystem.layout.dialogExampleTitle")}
          description={t("designSystem.layout.dialogExampleDescription")}
          footer={
            <>
              <Button variant="outline" onClick={() => setDialogOpen(false)}>
                {t("designSystem.layout.dialogCancel")}
              </Button>
              <Button
                onClick={() => {
                  setDialogOpen(false);
                  toast.success(t("designSystem.layout.dialogConfirmed"));
                }}
              >
                {t("designSystem.layout.dialogConfirm")}
              </Button>
            </>
          }
        >
          <p className="text-base">{t("designSystem.layout.dialogExampleBody")}</p>
        </ResponsiveDialog>
      </div>

      {/* StickyActionBar */}
      <div className="space-y-4">
        <Subheading>{t("designSystem.layout.stickyTitle")}</Subheading>
        <p className="max-w-prose text-muted-foreground">{t("designSystem.layout.stickyBody")}</p>
        <div className="rounded-xl px-4 pt-4 ring-1 ring-foreground/10 sm:px-6 md:pb-4">
          <div className="grid gap-3 pb-4">
            <p className="text-muted-foreground">{t("designSystem.layout.stickyFiller")}</p>
            <div aria-hidden className="h-24 rounded-lg bg-muted" />
            <div aria-hidden className="h-24 rounded-lg bg-muted" />
          </div>
          <StickyActionBar className="max-md:rounded-b-xl">
            <Button variant="outline">{t("designSystem.layout.stickySecondary")}</Button>
            <Button>{t("designSystem.layout.stickyPrimary")}</Button>
          </StickyActionBar>
        </div>
      </div>
    </DocSection>
  );
}
