"use client";

import { Fragment, useEffect, useMemo, useRef } from "react";
import { BellOffIcon, InfoIcon } from "lucide-react";
import { toast } from "sonner";
import { DemoClock } from "@/components/shared/demo-clock";
import { PageContainer } from "@/components/shared/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { weekdayShortKey } from "@/components/volunteer/labels";
import { DANSAL_POINTS } from "@/lib/data";
import type { Weekday } from "@/lib/data/types";
import { formatSlTime, slClock } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import type { TFunction } from "@/lib/i18n/language-provider";
import { getDemoNow } from "@/lib/store/clock-store";
import { parseReply } from "@/lib/engine/sms-reply";
import { phoneThread, useRescueHydrated, useRescueStore, type PhoneThreadItem } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { KeywordList, KeywordNotes } from "./keyword-help";
import { PublicHeader } from "./public-header";
import { ReplyBox } from "./reply-box";

function dayLabel(at: string, today: string, t: TFunction): string {
  const { date, weekday } = slClock(at);
  if (date === today) return t("sms.today");
  return `${t(weekdayShortKey(weekday as Weekday))} ${Number(date.slice(8))}`;
}

function Bubble({ item }: { item: PhoneThreadItem }) {
  const t = useT();
  const sent = item.direction === "sent";
  const { length, perMessage, messages } = item.segments;
  return (
    <li className={cn("flex flex-col gap-1", sent ? "items-end" : "items-start")}>
      <p
        lang={item.locale}
        className={cn(
          "max-w-[85%] rounded-2xl px-4 py-2.5 leading-relaxed break-words whitespace-pre-wrap sm:max-w-[75%]",
          sent ? "rounded-br-sm bg-primary text-primary-foreground" : "rounded-bl-sm bg-muted text-foreground",
        )}
      >
        <span className="sr-only">{sent ? t("sms.thread.sent") : t("sms.thread.received")}: </span>
        {item.text}
      </p>
      <p className="px-1 text-xs text-muted-foreground tabular-nums">
        {formatSlTime(item.at)} · {t("sms.count", { length, limit: perMessage })}
        {messages > 1 ? ` · ${t("sms.parts", { count: messages })}` : ""}
      </p>
    </li>
  );
}

/**
 * What Kamala's shared basic phone receives, as a plain messaging page (never
 * a phone mock-up). No login, no name, no number: one thread, a reply box
 * and the keywords. Desktop: thread + "How it works" side panel. Mobile: the
 * keywords fold into a collapsible section above the reply box.
 */
export function SmsInbox() {
  const t = useT();
  const now = useDemoNow();
  const hydrated = useRescueHydrated();
  const smsMessages = useRescueStore((s) => s.smsMessages);
  const smsPhone = useRescueStore((s) => s.smsPhone);
  const reply = useRescueStore((s) => s.phoneReply);
  const thread = useMemo(() => phoneThread({ smsMessages, smsPhone }), [smsMessages, smsPhone]);
  const point = DANSAL_POINTS.find((p) => p.id === smsPhone.pointId);
  const today = slClock(now).date;
  const listRef = useRef<HTMLOListElement>(null);
  const last = thread.at(-1)?.id;

  // Keep the newest message in view (instant scroll: no motion to respect).
  useEffect(() => {
    const el = listRef.current?.closest<HTMLElement>("[role=region]");
    if (el) el.scrollTop = el.scrollHeight;
  }, [last]);

  const send = (text: string) => {
    if (!reply(text, getDemoNow())) {
      toast.error(t("sms.toast.failed"));
      return;
    }
    const cmd = parseReply(text);
    if (cmd.kind === "stop" && smsPhone.subscribed) toast(t("sms.toast.stopped", { point: point?.name ?? "" }));
    else if (cmd.kind === "start" && !smsPhone.subscribed) toast.success(t("sms.toast.started", { point: point?.name ?? "" }));
    else if (cmd.kind === "language" && smsPhone.subscribed)
      toast.success(t("sms.toast.language", { language: t(`settings.languages.${cmd.locale}`) }));
    else if (cmd.kind === "bath" && smsPhone.subscribed) toast.success(t("sms.toast.bath", { plates: cmd.plates }));
  };

  return (
    <>
      <PublicHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 py-6 lg:py-10">
        <PageContainer title={t("sms.title")} description={t("sms.description")}>
          <p className="flex items-start gap-3 rounded-xl border border-primary/30 bg-primary/5 p-4 text-sm">
            <InfoIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" />
            <span>{t("sms.banner")}</span>
          </p>

          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <Card className="gap-0 py-0" data-tour="sms-thread">
              <CardHeader className="flex flex-wrap items-center justify-between gap-2 border-b py-4">
                <CardTitle className="text-base">{t("sms.thread.title", { point: point?.name ?? "" })}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  {t("sms.thread.phoneLanguage", { language: t(`settings.languages.${smsPhone.locale}`) })}
                </p>
              </CardHeader>
              <CardContent className="flex flex-col gap-0 px-0">
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={t("sms.thread.label")}
                  className="px-4 py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:px-6 lg:max-h-[34rem] lg:overflow-y-auto"
                >
                  {!hydrated ? (
                    <div role="status" className="flex flex-col gap-3">
                      <span className="sr-only">{t("sms.thread.loading")}</span>
                      <Skeleton className="h-14 w-3/4" />
                      <Skeleton className="ms-auto h-10 w-1/3" />
                      <Skeleton className="h-14 w-2/3" />
                    </div>
                  ) : (
                    <div role="log" aria-live="polite">
                      <ol ref={listRef} className="flex flex-col gap-4">
                        {thread.map((item, i) => {
                          const day = dayLabel(item.at, today, t);
                          const newDay = i === 0 || dayLabel(thread[i - 1].at, today, t) !== day;
                          return (
                            <Fragment key={item.id}>
                              {newDay ? (
                                <li aria-hidden className="text-center text-xs font-medium text-muted-foreground">
                                  {day}
                                </li>
                              ) : null}
                              <Bubble item={item} />
                            </Fragment>
                          );
                        })}
                      </ol>
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-4 border-t px-4 py-4 sm:px-6">
                  {hydrated && !smsPhone.subscribed ? (
                    <div className="flex flex-col gap-3 rounded-lg bg-muted p-3 sm:flex-row sm:items-center sm:justify-between">
                      <p className="flex items-center gap-2 text-sm">
                        <BellOffIcon aria-hidden className="size-4 shrink-0" />
                        {t("sms.unsubscribed", { point: point?.name ?? "" })}
                      </p>
                      <Button className="h-11" onClick={() => send("START")}>
                        {t("sms.subscribeAgain")}
                      </Button>
                    </div>
                  ) : null}

                  {/* Mobile and tablet: keywords fold away above the reply box. */}
                  <details className="rounded-lg border lg:hidden">
                    <summary className="flex min-h-11 cursor-pointer items-center px-3 font-medium">
                      {t("sms.help.title")}
                    </summary>
                    <div className="flex flex-col gap-4 border-t p-3">
                      <KeywordList />
                      <KeywordNotes />
                    </div>
                  </details>

                  <ReplyBox onSend={send} disabled={!hydrated} />
                </div>
              </CardContent>
            </Card>

            <aside aria-labelledby="sms-how" className="hidden lg:sticky lg:top-6 lg:block">
              <Card>
                <CardHeader>
                  <CardTitle id="sms-how" className="text-base">
                    {t("sms.help.title")}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col gap-5">
                  <p className="text-sm">{t("sms.help.intro")}</p>
                  <KeywordList />
                  <KeywordNotes />
                </CardContent>
              </Card>
            </aside>
          </div>
        </PageContainer>
      </main>
      <DemoClock />
    </>
  );
}
