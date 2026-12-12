"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { format } from "date-fns";
import {
  ArrowLeftIcon,
  DownloadIcon,
  ShieldCheckIcon,
  TableIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";
import { PublicHeader } from "@/components/recipient/public-header";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useT } from "@/lib/i18n/use-t";
import type { TFunction } from "@/lib/i18n/language-provider";
import { useUsabilityStore } from "@/lib/store/usability-store";
import {
  resultsCsv,
  sessionSummary,
  type TestSession,
} from "@/lib/usability/session";
import { cn } from "@/lib/utils";

const when = (ms: number) => format(ms, "yyyy-MM-dd HH:mm");
const minutes = (ms: number) =>
  `${Math.floor(ms / 60000)}:${String(Math.round((ms % 60000) / 1000)).padStart(2, "0")}`;

/** T1 ✓ T2 ✗ …: what happened to each task, as text (not colour alone). */
function TaskChips({ session, t }: { session: TestSession; t: TFunction }) {
  return (
    <ul
      className="flex flex-wrap gap-1"
      aria-label={t("usability.results.cols.tasks")}
    >
      {session.tasks.map((task, i) => {
        const state = task.outcome ?? "not_reached";
        return (
          <li
            key={`${task.scenario}-${task.taskId}-${i}`}
            className={cn(
              "rounded px-1.5 py-0.5 font-mono text-xs ring-1",
              task.completed
                ? "bg-primary/10 ring-primary/40"
                : "ring-foreground/15 text-muted-foreground",
            )}
          >
            {task.taskId} {t(`usability.results.outcome.${state}`)}
          </li>
        );
      })}
    </ul>
  );
}

/** /test/results: every session on this device, CSV export (one row per task) and clear. */
export function ResultsView() {
  const t = useT();
  const sessions = useUsabilityStore((s) => s.sessions);
  const clear = useUsabilityStore((s) => s.clearResults);
  const [confirming, setConfirming] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    void Promise.resolve(useUsabilityStore.persist.rehydrate()).then(() =>
      setHydrated(true),
    );
  }, []);

  const exportCsv = () => {
    const blob = new Blob([resultsCsv(sessions)], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `daily-dansal-usability-${format(Date.now(), "yyyy-MM-dd")}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t("usability.results.exported", { count: sessions.length }));
  };

  const rows = [...sessions].sort((a, b) => b.createdAt - a.createdAt);
  const status = (s: TestSession) => t(`usability.results.phase.${s.phase}`);

  return (
    <>
      <PublicHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col py-6 lg:py-10">
        <PageContainer
          width="wide"
          title={t("usability.results.title")}
          description={t("usability.results.hint")}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Badge
              variant="outline"
              className="h-auto gap-1.5 self-start px-3 py-1.5 text-sm whitespace-normal"
            >
              <ShieldCheckIcon aria-hidden />
              {t("usability.results.label")}
            </Badge>
            <div className="flex flex-col gap-2 sm:ms-auto sm:flex-row">
              <Link
                href="/test"
                className={cn(buttonVariants({ variant: "ghost" }), "h-11")}
              >
                <ArrowLeftIcon aria-hidden data-icon="inline-start" />
                {t("usability.feedback.backToTest")}
              </Link>
              <Button
                className="h-11"
                onClick={exportCsv}
                disabled={sessions.length === 0}
              >
                <DownloadIcon aria-hidden data-icon="inline-start" />
                {t("usability.results.export")}
              </Button>
              <Button
                variant="outline"
                className="h-11"
                onClick={() => setConfirming(true)}
                disabled={sessions.length === 0}
              >
                <Trash2Icon aria-hidden data-icon="inline-start" />
                {t("usability.results.clear")}
              </Button>
            </div>
          </div>

          {!hydrated ? null : rows.length === 0 ? (
            <EmptyState
              icon={TableIcon}
              title={t("usability.results.empty")}
              description={t("usability.results.emptyBody")}
            />
          ) : (
            <>
              {/* Phones and tablets: one card per session. */}
              <ul className="grid gap-3 md:grid-cols-2 lg:hidden">
                {rows.map((s) => {
                  const sum = sessionSummary(s);
                  return (
                    <li key={s.id}>
                      <Card>
                        <CardContent className="flex flex-col gap-2 text-sm">
                          <p className="flex items-center justify-between gap-2">
                            <span className="font-mono text-base font-semibold">
                              {s.participant}
                            </span>
                            <span className="text-muted-foreground">
                              {when(s.createdAt)}
                            </span>
                          </p>
                          <p>
                            {t(`usability.roles.${s.role}`)} ·{" "}
                            {t(`usability.devices.${s.device}`)} ·{" "}
                            {t(`usability.scenarios.${s.exception}.title`)}
                          </p>
                          <p>
                            {t("usability.results.summary", {
                              done: sum.completed,
                              total: sum.total,
                              time: minutes(sum.totalMs),
                              errors: sum.errors,
                              stuck: sum.stuck,
                            })}
                          </p>
                          <p>
                            {t("usability.results.cols.ease")}:{" "}
                            {s.feedback?.ease ?? "–"} · {t("usability.results.cols.sus")}: {sum.sus ?? "–"} ·{" "}
                            {status(s)}
                          </p>
                          <TaskChips session={s} t={t} />
                        </CardContent>
                      </Card>
                    </li>
                  );
                })}
              </ul>

              {/* Desktop: a table for scanning. */}
              <ScrollArea className="hidden lg:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>
                        {t("usability.results.cols.participant")}
                      </TableHead>
                      <TableHead>{t("usability.results.cols.date")}</TableHead>
                      <TableHead>{t("usability.results.cols.role")}</TableHead>
                      <TableHead>
                        {t("usability.results.cols.device")}
                      </TableHead>
                      <TableHead>
                        {t("usability.results.cols.scenario")}
                      </TableHead>
                      <TableHead>{t("usability.results.cols.tasks")}</TableHead>
                      <TableHead className="text-end">
                        {t("usability.results.cols.time")}
                      </TableHead>
                      <TableHead className="text-end">
                        {t("usability.results.cols.errors")}
                      </TableHead>
                      <TableHead className="text-end">
                        {t("usability.results.cols.stuck")}
                      </TableHead>
                      <TableHead className="text-end">
                        {t("usability.results.cols.ease")}
                      </TableHead>
                      <TableHead className="text-end">{t("usability.results.cols.sus")}</TableHead>
                      <TableHead>
                        {t("usability.results.cols.status")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rows.map((s) => {
                      const sum = sessionSummary(s);
                      return (
                        <TableRow key={s.id}>
                          <TableCell className="font-mono font-semibold">
                            {s.participant}
                          </TableCell>
                          <TableCell className="whitespace-nowrap">
                            {when(s.createdAt)}
                          </TableCell>
                          <TableCell>
                            {t(`usability.roles.${s.role}`)}
                          </TableCell>
                          <TableCell>
                            {t(`usability.devices.${s.device}`)}
                          </TableCell>
                          <TableCell>
                            {t(`usability.scenarios.${s.exception}.title`)}
                          </TableCell>
                          <TableCell className="min-w-56 whitespace-normal">
                            <TaskChips session={s} t={t} />
                          </TableCell>
                          <TableCell className="text-end tabular-nums">
                            {minutes(sum.totalMs)}
                          </TableCell>
                          <TableCell className="text-end tabular-nums">
                            {sum.errors}
                          </TableCell>
                          <TableCell className="text-end tabular-nums">
                            {sum.stuck}
                          </TableCell>
                          <TableCell className="text-end tabular-nums">
                            {s.feedback?.ease ?? "–"}
                          </TableCell>
                          <TableCell className="text-end tabular-nums">
                            {sum.sus ?? "–"}
                          </TableCell>
                          <TableCell>{status(s)}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </>
          )}
        </PageContainer>
      </main>

      <ResponsiveDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={t("usability.results.clearTitle")}
        description={t("usability.results.clearBody", {
          count: sessions.length,
        })}
        footer={
          <>
            <Button
              variant="outline"
              className="h-11"
              onClick={() => setConfirming(false)}
            >
              {t("settings.demo.cancel")}
            </Button>
            <Button
              variant="destructive"
              className="h-11"
              onClick={() => {
                clear();
                setConfirming(false);
                toast.success(t("usability.results.cleared"));
              }}
            >
              {t("usability.results.clearConfirm")}
            </Button>
          </>
        }
      />
    </>
  );
}
