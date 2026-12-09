"use client";

import { useId, useRef } from "react";
import { CameraIcon, ImageOffIcon, Trash2Icon } from "lucide-react";
import type { FormikProps } from "formik";
import { FormField } from "@/components/auth/form-field";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { usePreferences } from "@/lib/store/preferences";
import { MAX_DESCRIPTION, type QuickListValues } from "@/lib/validation/listing";
import { VoiceRecorder } from "./voice-recorder";

export interface StepCaptureProps {
  formik: FormikProps<QuickListValues>;
  photoUrl: string | null;
  onPhoto: (file: File | null) => void;
  voiceSeconds: number | null;
  onVoice: (seconds: number | null) => void;
}

/** Step 1: a photo (local preview only), a simulated voice note, or a typed description. */
export function StepCapture({ formik, photoUrl, onPhoto, voiceSeconds, onVoice }: StepCaptureProps) {
  const t = useT();
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const lowData = usePreferences((s) => s.lowDataMode);
  const error =
    formik.touched.description && formik.errors.description
      ? t(formik.errors.description as TranslationKey)
      : undefined;

  return (
    <div className="flex flex-col gap-6">
      <p className="text-muted-foreground">{t("donor.new.capture.hint")}</p>

      <section className="flex flex-col gap-3" aria-labelledby={`${id}-photo`}>
        <h3 id={`${id}-photo`} className="sr-only">
          {t("donor.new.capture.photo")}
        </h3>
        {lowData ? (
          <p className="flex items-start gap-2 rounded-lg bg-muted p-3 text-sm text-muted-foreground">
            <ImageOffIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
            {t("donor.new.capture.photoLowData")}
          </p>
        ) : (
          <>
            <input
              ref={fileRef}
              id={`${id}-file`}
              type="file"
              accept="image/*"
              capture="environment"
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(event) => {
                onPhoto(event.target.files?.[0] ?? null);
                event.target.value = "";
              }}
            />
            {photoUrl ? (
              // A local object URL: next/image can't optimise it and nothing is uploaded.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={photoUrl}
                alt={t("donor.new.capture.photoAlt")}
                className="max-h-64 w-full rounded-xl object-cover ring-1 ring-foreground/10 sm:w-auto sm:max-w-sm"
              />
            ) : null}
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                variant="outline"
                className="h-11 max-sm:flex-1"
                onClick={() => fileRef.current?.click()}
              >
                <CameraIcon aria-hidden data-icon="inline-start" />
                {photoUrl ? t("donor.new.capture.photoRetake") : t("donor.new.capture.photo")}
              </Button>
              {photoUrl ? (
                <Button type="button" variant="ghost" className="h-11" onClick={() => onPhoto(null)}>
                  <Trash2Icon aria-hidden data-icon="inline-start" />
                  {t("donor.new.capture.photoRemove")}
                </Button>
              ) : null}
            </div>
            <p className="text-xs text-muted-foreground">{t("donor.new.capture.photoLocal")}</p>
          </>
        )}
      </section>

      <Divider label={t("donor.new.capture.orText")} />

      <VoiceRecorder seconds={voiceSeconds} onRecorded={(s) => onVoice(s)} onRemove={() => onVoice(null)} />

      <Divider label={t("donor.new.capture.orText")} />

      <FormField id={`${id}-description`} label={t("donor.new.capture.description")} error={error}>
        {(describedBy) => (
          <Textarea
            id={`${id}-description`}
            rows={3}
            maxLength={MAX_DESCRIPTION}
            placeholder={t("donor.new.capture.descriptionPlaceholder")}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            {...formik.getFieldProps("description")}
          />
        )}
      </FormField>
    </div>
  );
}

function Divider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3 text-sm text-muted-foreground" aria-hidden>
      <span className="h-px flex-1 bg-border" />
      {label}
      <span className="h-px flex-1 bg-border" />
    </div>
  );
}
