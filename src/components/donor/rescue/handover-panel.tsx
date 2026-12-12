"use client";

import { useId, useState } from "react";
import dynamic from "next/dynamic";
import { DoorOpenIcon, QrCodeIcon, ScanLineIcon } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Skeleton } from "@/components/ui/skeleton";
import { useDemoNow } from "@/hooks/use-demo-now";
import { getSafetyClock } from "@/lib/engine/safety";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import {
  REQUIRED_CHECKLIST,
  useRescueStore,
  type HandoverChecklist,
  type HandoverLog,
  type Rescue,
  type StoredListing,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

// The QR library only loads when a check-in code is shown.
const QRCodeSVG = dynamic(() => import("qrcode.react").then((m) => m.QRCodeSVG), {
  ssr: false,
  loading: () => <Skeleton className="size-40" />,
});

/** What the volunteer's phone scans. Synthetic: it only names the rescue and check-in. */
export const handoverCode = (rescueId: string, checkinAt: string) => `DAILYDANSAL:HANDOVER:${rescueId}:${checkinAt}`;

export interface HandoverPanelProps {
  rescue: Rescue;
  listing: StoredListing;
  volunteerName: string;
  checkin: HandoverLog;
  donorHandover?: HandoverLog;
}

/**
 * Shown once the volunteer has checked in at the donor. The donor ticks the
 * checklist ("still within safe time" comes from the Safety Clock and can't
 * be ticked by hand), shows a QR code for the volunteer to scan, and
 * confirms. Both confirmations land in handoverLogs.
 */
export function HandoverPanel({ rescue, listing, volunteerName, checkin, donorHandover }: HandoverPanelProps) {
  const t = useT();
  const id = useId();
  const now = useDemoNow();
  const confirm = useRescueStore((s) => s.donorConfirmHandover);
  const [open, setOpen] = useState(false);
  const [ticks, setTicks] = useState({ sealed: false, allergenLabel: false, photo: false });

  const clock = getSafetyClock(listing, now);
  const checklist: HandoverChecklist = { ...ticks, withinSafeTime: !clock.locked };
  const ready = REQUIRED_CHECKLIST.every((item) => checklist[item]);
  const done = donorHandover !== undefined;
  /** After confirming, show what was actually confirmed. */
  const shown: HandoverChecklist = donorHandover?.checklist ?? checklist;

  const submit = () => {
    if (!ready) return;
    if (confirm(rescue.id, checklist, getDemoNow())) {
      toast.success(t("donor.rescue.handover.done", { name: volunteerName }));
    } else {
      toast.error(t("donor.rescue.handover.failed"));
    }
  };

  const item = (key: keyof typeof ticks, label: string) => (
    <label className="flex min-h-11 cursor-pointer items-center gap-3">
      <Checkbox
        checked={shown[key]}
        disabled={done}
        onCheckedChange={(value) => setTicks((s) => ({ ...s, [key]: value === true }))}
      />
      {label}
    </label>
  );

  const qr = (
    <figure className="flex flex-col items-center gap-2">
      <div className="rounded-xl bg-card p-3 text-card-foreground ring-1 ring-foreground/10 dark:bg-foreground dark:text-background">
        <QRCodeSVG
          value={handoverCode(rescue.id, checkin.at)}
          size={160}
          fgColor="currentColor"
          bgColor="transparent"
          title={t("donor.rescue.handover.qrAlt")}
        />
      </div>
      <figcaption className="flex items-center gap-1.5 text-center text-sm text-muted-foreground">
        <ScanLineIcon aria-hidden className="size-4 shrink-0" />
        {t("donor.rescue.handover.qr", { name: volunteerName })}
      </figcaption>
    </figure>
  );

  return (
    <Card className="bg-primary/5 ring-primary/40">
      <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <DoorOpenIcon aria-hidden className="size-8 shrink-0 text-primary" />
        <div className="flex-1">
          <p className="font-semibold">
            {done
              ? t("donor.rescue.handover.waiting", { name: volunteerName })
              : t("donor.rescue.handover.bannerTitle", { name: volunteerName })}
          </p>
          <p className="text-sm text-muted-foreground">
            {done ? t("donor.rescue.handover.waitingBody") : t("donor.rescue.handover.bannerBody")}
          </p>
        </div>
        <ResponsiveDialog
          open={open}
          onOpenChange={setOpen}
          trigger={
            <Button className="h-11 shrink-0" variant={done ? "outline" : "default"}>
              <QrCodeIcon aria-hidden data-icon="inline-start" />
              {done ? t("donor.rescue.handover.showCode") : t("donor.rescue.handover.open")}
            </Button>
          }
          title={t("donor.rescue.handover.title", { name: volunteerName })}
          description={done ? t("donor.rescue.handover.waitingBody") : t("donor.rescue.handover.description", { name: volunteerName })}
          footer={
            done ? (
              <Button variant="outline" className="h-11" onClick={() => setOpen(false)}>
                {t("donor.rescue.handover.close")}
              </Button>
            ) : (
              <Button className="h-11" disabled={!ready} onClick={submit} aria-describedby={`${id}-hint`}>
                {t("donor.rescue.handover.confirm")}
              </Button>
            )
          }
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <fieldset className="flex flex-1 flex-col gap-1">
              <legend className="mb-1 text-sm font-medium">{t("donor.rescue.handover.checklist")}</legend>
              {item("sealed", t("donor.rescue.handover.items.sealed"))}
              <div className="flex flex-col">
                <label className="flex min-h-11 items-center gap-3">
                  <Checkbox checked={shown.withinSafeTime} disabled aria-describedby={`${id}-clock`} />
                  {t("donor.rescue.handover.items.withinSafeTime")}
                </label>
                {!done ? (
                <p
                  id={`${id}-clock`}
                  className={cn("ms-8 text-sm", clock.locked ? "font-medium text-danger" : "text-muted-foreground")}
                >
                  {clock.locked
                    ? t("donor.rescue.handover.expiredHint")
                    : t("donor.rescue.handover.withinHint", { minutes: clock.minutesLeft })}
                </p>
                ) : null}
              </div>
              {item("allergenLabel", t("donor.rescue.handover.items.allergenLabel"))}
              {item("photo", t("donor.rescue.handover.items.photo"))}
              {!done ? (
                <p id={`${id}-hint`} className="mt-1 text-sm text-muted-foreground">
                  {ready ? t("donor.rescue.handover.readyHint") : t("donor.rescue.handover.requiredHint")}
                </p>
              ) : null}
            </fieldset>
            {qr}
          </div>
        </ResponsiveDialog>
      </CardContent>
    </Card>
  );
}
