"use client";

import { useId, useState } from "react";
import { KeyboardIcon, ScanLineIcon } from "lucide-react";
import { toast } from "sonner";
import { QueuedNote, SendingLabel } from "@/components/shared/pending-sync";
import { useNetworkAction, useQueued } from "@/hooks/use-network";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import { handoverPin, type MissionPlace } from "@/lib/store/rescue-store";

export interface CodeCheckInProps {
  rescueId: string;
  place: MissionPlace;
  /** Donor or Point name, for the texts. */
  placeName: string;
  onDone?: () => void;
}

/**
 * Check-in at the donor or the Point: "Scan QR" opens a simulated camera
 * with a "Simulate scan" button; or type the 4-digit code shown on their
 * screen. The demo code is shown as a hint (no real camera in the prototype).
 */
export function CodeCheckIn({
  rescueId,
  place,
  placeName,
  onDone,
}: CodeCheckInProps) {
  const t = useT();
  const id = useId();
  const network = useNetworkAction();
  const queued = useQueued(rescueId, "scan");
  const pin = handoverPin(rescueId, place);
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = async (value: string, via: "qr" | "code") => {
    // The code is checked on the phone, so a typo is caught even offline.
    if (value !== pin) {
      setError(t("volunteer.mission.checkin.wrongCode"));
      toast.error(t("volunteer.mission.checkin.wrongCode"));
      return;
    }
    const result = await network.perform({ kind: "scan", rescueId, at: getDemoNow().toISOString(), place, code: value });
    if (result === "queued") {
      setOpen(false);
      return;
    }
    if (result === "done") {
      setOpen(false);
      toast.success(
        t(`volunteer.mission.checkin.done.${place}`, { name: placeName }),
      );
      onDone?.();
    } else if (via === "code") {
      setError(t("volunteer.mission.checkin.wrongCode"));
      toast.error(t("volunteer.mission.checkin.wrongCode"));
    } else {
      toast.error(t("volunteer.mission.checkin.failed"));
    }
  };

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {queued ? <QueuedNote className="md:col-span-2" /> : null}
      <div className="flex flex-col gap-2 rounded-xl p-4 ring-1 ring-foreground/10">
        <p className="font-medium">
          {t("volunteer.mission.checkin.scanTitle")}
        </p>
        <p className="text-sm text-muted-foreground">
          {t(`volunteer.mission.checkin.scanBody.${place}`, {
            name: placeName,
          })}
        </p>
        <ResponsiveDialog
          open={open}
          onOpenChange={setOpen}
          trigger={
            <Button className="mt-auto h-11 self-start">
              <ScanLineIcon aria-hidden data-icon="inline-start" />
              {t("volunteer.mission.checkin.scan")}
            </Button>
          }
          title={t("volunteer.mission.checkin.scannerTitle")}
          description={t("volunteer.mission.checkin.scannerBody", {
            name: placeName,
          })}
          footer={
            <Button className="h-11" disabled={network.busy || queued} onClick={() => void submit(pin, "qr")}>
              {network.busy ? <SendingLabel /> : t("volunteer.mission.checkin.simulate")}
            </Button>
          }
        >
          {/* Camera-style area: no camera is used in the prototype. */}
          <div
            role="img"
            aria-label={t("volunteer.mission.checkin.cameraAlt")}
            className="relative mx-auto aspect-square w-full max-w-64 overflow-hidden rounded-2xl bg-foreground/90"
          >
            <span
              aria-hidden
              className="absolute inset-8 rounded-lg border-2 border-dashed border-background/70"
            />
            <span
              aria-hidden
              className="absolute inset-x-8 top-1/2 h-0.5 bg-primary shadow-[0_0_12px] shadow-primary motion-safe:animate-pulse"
            />
            <span className="absolute inset-x-0 bottom-3 text-center text-xs text-background/80">
              {t("volunteer.mission.checkin.cameraHint")}
            </span>
          </div>
        </ResponsiveDialog>
      </div>

      <form
        noValidate
        className="flex flex-col gap-2 rounded-xl p-4 ring-1 ring-foreground/10"
        onSubmit={(event) => {
          event.preventDefault();
          if (!/^\d{4}$/.test(code)) {
            setError(t("volunteer.mission.checkin.codeFormat"));
            return;
          }
          void submit(code, "code");
        }}
      >
        <Label htmlFor={`${id}-code`} className="font-medium">
          {t("volunteer.mission.checkin.codeTitle")}
        </Label>
        <p id={`${id}-hint`} className="text-sm text-muted-foreground">
          {t("volunteer.mission.checkin.demoCode", { code: pin })}
        </p>
        <div className="mt-auto flex gap-2">
          <Input
            id={`${id}-code`}
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={4}
            value={code}
            onChange={(e) => {
              setCode(e.target.value.replace(/\D/g, "").slice(0, 4));
              setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={[`${id}-hint`, error ? `${id}-error` : ""]
              .filter(Boolean)
              .join(" ")}
            className="w-28 text-center font-mono tracking-[0.3em]"
            placeholder="0000"
          />
          <Button type="submit" variant="outline" className="h-11" disabled={network.busy || queued}>
            {network.busy ? (
              <SendingLabel />
            ) : (
              <>
                <KeyboardIcon aria-hidden data-icon="inline-start" />
                {t("volunteer.mission.checkin.submitCode")}
              </>
            )}
          </Button>
        </div>
        {error ? (
          <p
            id={`${id}-error`}
            className="text-sm font-medium text-destructive"
          >
            {error}
          </p>
        ) : null}
      </form>
    </div>
  );
}
