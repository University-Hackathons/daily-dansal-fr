"use client";

import { useId, useState } from "react";
import { useFormik } from "formik";
import { ClipboardCheckIcon } from "lucide-react";
import { toast } from "sonner";
import { toFormikValidate } from "zod-formik-adapter";
import { FormField } from "@/components/auth/form-field";
import { listingName } from "@/components/shared/notifications/notification-text";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { DEFAULT_THANKS, THANKS_NOTES, type ThanksNote } from "@/lib/engine/impact";
import { getSafetyClock } from "@/lib/engine/safety";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { getDemoNow } from "@/lib/store/clock-store";
import {
  useRescueStore,
  type HostChecks,
  type RejectReason,
  type Rescue,
  type StoredListing,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import { servingsSchema, type ServingsValues } from "@/lib/validation/host";

/** Reasons offered at the Point ("time" = expired). */
export const HOST_REJECT_REASONS: RejectReason[] = ["time", "packaging", "not_as_listed", "other"];
type ManualChecks = Omit<HostChecks, "withinSafeTime">;
const MANUAL: (keyof ManualChecks)[] = ["packagingIntact", "looksNormal", "matchesListing"];
const NONE: ManualChecks = { packagingIntact: false, looksNormal: false, matchesListing: false };

export interface ArrivalCheckProps {
  rescue: Rescue;
  listing: StoredListing;
  donorName: string;
  volunteerName: string;
  /** After "Accept & serve" (the page plays the confetti). */
  onAccepted?: () => void;
}

/**
 * Arrival check for a delivered rescue: Dialog on desktop, bottom sheet on
 * phones. "Still within safe time" is decided by the Safety Clock. Accept
 * releases points to donor and volunteer; "Can't accept" gives 0 points to
 * everyone and flags it for review.
 */
export function ArrivalCheck({ rescue, listing, donorName, volunteerName, onAccepted }: ArrivalCheckProps) {
  const t = useT();
  const id = useId();
  const now = useDemoNow();
  const confirm = useRescueStore((s) => s.hostConfirm);
  const reject = useRescueStore((s) => s.hostReject);
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<"check" | "reject">("check");
  const [checks, setChecks] = useState<ManualChecks>(NONE);
  const [reason, setReason] = useState<RejectReason | "">("");
  const [thanks, setThanks] = useState<ThanksNote>(DEFAULT_THANKS);

  const clock = getSafetyClock(listing, now);
  const withinSafeTime = !clock.locked;
  const allChecks: HostChecks = { ...checks, withinSafeTime };
  const checksPass = withinSafeTime && MANUAL.every((k) => checks[k]);
  const dish = listingName(listing, t);

  const formik = useFormik<ServingsValues>({
    initialValues: { servings: listing.portions },
    validate: toFormikValidate(servingsSchema(listing.portions)),
    onSubmit: ({ servings }) => {
      if (!checksPass || servings === "") return;
      if (confirm(rescue.id, servings, getDemoNow(), allChecks, thanks)) {
        setOpen(false);
        toast.success(t("host.check.accepted", { meals: servings }), {
          description: t("host.check.acceptedBody", { donor: donorName, volunteer: volunteerName }),
        });
        onAccepted?.();
      } else {
        toast.error(t("host.check.failed"));
      }
    },
  });
  const servingsError =
    formik.touched.servings && typeof formik.errors.servings === "string"
      ? t(formik.errors.servings as TranslationKey)
      : undefined;

  const reset = (next: boolean) => {
    setOpen(next);
    if (next) {
      setMode("check");
      setChecks(NONE);
      setReason(clock.locked ? "time" : "");
      formik.resetForm();
    }
  };

  const submitReject = () => {
    if (!reason) return;
    if (reject(rescue.id, reason, getDemoNow(), allChecks)) {
      setOpen(false);
      toast(t("host.check.rejected"), { description: t("host.check.rejectedBody", { donor: donorName }) });
    } else {
      toast.error(t("host.check.failed"));
    }
  };

  const footer =
    mode === "check" ? (
      <>
        <Button variant="outline" className="h-11" onClick={() => setMode("reject")}>
          {t("host.check.cantAccept")}
        </Button>
        <Button
          className="h-11"
          disabled={!checksPass}
          aria-describedby={`${id}-hint`}
          onClick={() => void formik.submitForm()}
        >
          {t("host.check.accept")}
        </Button>
      </>
    ) : (
      <>
        <Button variant="outline" className="h-11" onClick={() => setMode("check")}>
          {t("host.check.back")}
        </Button>
        <Button variant="destructive" className="h-11" disabled={!reason} onClick={submitReject}>
          {t("host.check.confirmReject")}
        </Button>
      </>
    );

  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={reset}
      trigger={
        <Button className="h-11">
          <ClipboardCheckIcon aria-hidden data-icon="inline-start" />
          {t("host.check.open")}
        </Button>
      }
      title={mode === "check" ? t("host.check.title", { dish }) : t("host.check.rejectTitle")}
      description={
        mode === "check"
          ? t("host.check.description", { portions: listing.portions, donor: donorName, volunteer: volunteerName })
          : t("host.check.noPoints")
      }
      footer={footer}
    >
      {mode === "check" ? (
        <form
          noValidate
          className="flex flex-col gap-5"
          onSubmit={(e) => {
            e.preventDefault();
            void formik.submitForm();
          }}
        >
          {rescue.checkOnArrival?.length ? (
            <div role="note" className="flex flex-col gap-1 rounded-lg bg-warning/15 p-3 text-sm ring-1 ring-warning/40">
              <p className="font-medium">{t("host.tonight.checkOnArrival")}</p>
              <p>{t("exceptions.check.hostIntro", { donor: donorName })}</p>
              <ul className="list-disc ps-5">
                {rescue.checkOnArrival.map((r) => (
                  <li key={r.key}>{t(r.key, r.vars)}</li>
                ))}
              </ul>
            </div>
          ) : null}
          <fieldset className="flex flex-col gap-1">
            <legend className="mb-1 font-medium">{t("host.check.checks")}</legend>
            <label className="flex min-h-11 items-center gap-3">
              <Checkbox checked={withinSafeTime} disabled aria-describedby={`${id}-clock`} />
              {t("host.check.items.withinSafeTime")}
            </label>
            <p
              id={`${id}-clock`}
              className={cn("ms-8 text-sm", withinSafeTime ? "text-muted-foreground" : "font-medium text-danger")}
            >
              {withinSafeTime
                ? t("donor.rescue.handover.withinHint", { minutes: clock.minutesLeft })
                : t("host.check.expiredHint")}
            </p>
            {MANUAL.map((key) => (
              <label key={key} className="flex min-h-11 cursor-pointer items-center gap-3">
                <Checkbox
                  checked={checks[key]}
                  onCheckedChange={(v) => setChecks((c) => ({ ...c, [key]: v === true }))}
                />
                {t(`host.check.items.${key}`)}
              </label>
            ))}
            <p id={`${id}-hint`} className="mt-1 text-sm text-muted-foreground">
              {checksPass ? t("host.check.readyHint") : t("host.check.requiredHint")}
            </p>
          </fieldset>
          <FormField
            id={`${id}-servings`}
            label={t("host.check.servings")}
            hint={t("host.check.servingsHint", { portions: listing.portions })}
            error={servingsError}
            className="max-w-xs"
          >
            {(describedBy) => (
              <Input
                id={`${id}-servings`}
                type="number"
                inputMode="numeric"
                min={1}
                max={listing.portions}
                aria-invalid={servingsError ? true : undefined}
                aria-describedby={describedBy}
                {...formik.getFieldProps("servings")}
              />
            )}
          </FormField>
          <fieldset className="flex flex-col gap-1">
            <legend className="mb-1 font-medium">{t("impact.thanksPick.label")}</legend>
            <p className="mb-1 text-sm text-muted-foreground">{t("impact.thanksPick.hint")}</p>
            <RadioGroup value={thanks} onValueChange={(v) => setThanks(v as ThanksNote)} className="flex flex-col gap-0">
              {THANKS_NOTES.map((note) => (
                <label key={note} className="flex min-h-11 cursor-pointer items-center gap-3 py-1 text-sm">
                  <RadioGroupItem value={note} />
                  {t(`impact.thanks.${note}`)}
                </label>
              ))}
            </RadioGroup>
          </fieldset>
        </form>
      ) : (
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 font-medium">{t("host.check.reason")}</legend>
          <RadioGroup value={reason} onValueChange={(v) => setReason(v as RejectReason)} className="flex flex-col gap-1">
            {HOST_REJECT_REASONS.map((r) => (
              <label key={r} className="flex min-h-11 cursor-pointer items-center gap-3">
                <RadioGroupItem value={r} />
                {t(`host.check.reasons.${r}`)}
              </label>
            ))}
          </RadioGroup>
          <p className="mt-2 rounded-lg bg-muted p-3 text-sm">{t("host.check.rejectExplain")}</p>
        </fieldset>
      )}
    </ResponsiveDialog>
  );
}
