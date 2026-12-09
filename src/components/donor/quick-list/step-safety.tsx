"use client";

import { useId } from "react";
import { FlameIcon, SnowflakeIcon, ThermometerIcon, type LucideIcon } from "lucide-react";
import type { FormikProps } from "formik";
import { FormField } from "@/components/auth/form-field";
import { SafetyClock } from "@/components/shared/safety-clock";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useDemoNow } from "@/hooks/use-demo-now";
import type { Storage } from "@/lib/data/types";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { MAX_NOTES, STORAGES, cookedAtFor, type QuickListValues } from "@/lib/validation/listing";

const STORAGE_ICONS: Record<Storage, LucideIcon> = {
  room_temp: ThermometerIcon,
  hot_held: FlameIcon,
  refrigerated: SnowflakeIcon,
};

/** Step 3: cooked/off-heat time, storage, pickup notes, and a live Safety Clock preview. */
export function StepSafety({ formik }: { formik: FormikProps<QuickListValues> }) {
  const t = useT();
  const id = useId();
  const now = useDemoNow();
  const { values, touched, errors, setFieldValue } = formik;
  const err = (field: "cookedTime" | "notes") =>
    touched[field] && errors[field] ? t(errors[field] as TranslationKey) : undefined;
  const cookedError = err("cookedTime");
  const validTime = /^\d{2}:\d{2}$/.test(values.cookedTime);

  return (
    <div className="flex flex-col gap-6">
      <FormField
        id={`${id}-cooked`}
        label={t("donor.new.safety.cooked")}
        hint={t("donor.new.safety.cookedHint", { time: formatSlTime(now) })}
        error={cookedError}
        className="max-w-56"
      >
        {(describedBy) => (
          <Input
            id={`${id}-cooked`}
            type="time"
            step={60}
            aria-invalid={cookedError ? true : undefined}
            aria-describedby={describedBy}
            {...formik.getFieldProps("cookedTime")}
          />
        )}
      </FormField>

      <fieldset className="flex flex-col gap-2">
        <legend id={`${id}-storage`} className="mb-2 text-sm font-medium">
          {t("donor.new.safety.storage")}
        </legend>
        <RadioGroup
          aria-labelledby={`${id}-storage`}
          value={values.storage}
          onValueChange={(value) => void setFieldValue("storage", value as Storage)}
          className="grid gap-3 md:grid-cols-3"
        >
          {STORAGES.map((storage) => {
            const Icon = STORAGE_ICONS[storage];
            return (
              <label
                key={storage}
                className="flex min-h-20 cursor-pointer items-start gap-3 rounded-xl p-4 ring-1 ring-foreground/15 transition-colors hover:bg-muted/50 has-data-checked:bg-primary/5 has-data-checked:ring-2 has-data-checked:ring-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50 motion-reduce:transition-none"
              >
                <RadioGroupItem value={storage} className="mt-0.5" />
                <span className="grid gap-1">
                  <span className="flex items-center gap-2 font-medium">
                    <Icon aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                    {t(`data.storage.${storage}`)}
                  </span>
                  <span className="text-sm text-muted-foreground">{t(`data.storageHint.${storage}`)}</span>
                </span>
              </label>
            );
          })}
        </RadioGroup>
      </fieldset>

      <FormField id={`${id}-notes`} label={t("donor.new.safety.notes")} error={err("notes")}>
        {(describedBy) => (
          <Textarea
            id={`${id}-notes`}
            rows={2}
            maxLength={MAX_NOTES}
            placeholder={t("donor.new.safety.notesPlaceholder")}
            aria-describedby={describedBy}
            {...formik.getFieldProps("notes")}
          />
        )}
      </FormField>

      {validTime ? (
        <div aria-live="polite">
          <SafetyClock
            title={t("donor.new.safety.preview")}
            cookedAt={cookedAtFor(values.cookedTime, now)}
            storage={values.storage}
            now={now}
          />
        </div>
      ) : null}
    </div>
  );
}
