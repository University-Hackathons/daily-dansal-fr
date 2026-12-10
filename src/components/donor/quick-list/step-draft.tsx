"use client";

import { useId, useState } from "react";
import { PlusIcon, SparklesIcon, XIcon } from "lucide-react";
import type { FormikProps } from "formik";
import { FormField } from "@/components/auth/form-field";
import { foodItemLabel } from "@/components/shared/notifications/notification-text";
import { SimulatedBadge } from "@/components/shared/simulated-badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ALLERGENS, DIET_TAGS, MAX_PORTIONS } from "@/lib/engine/draft";
import type { Explanation } from "@/lib/engine/explain";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { MAX_ITEM_NAME, type QuickListValues } from "@/lib/validation/listing";
import { ChoiceChip } from "@/components/shared/choice-chip";

export interface StepDraftProps {
  formik: FormikProps<QuickListValues>;
  /** True while the simulated analysis runs (~1.2 s). */
  drafting: boolean;
  reasons: Explanation[];
}

const toggle = <T,>(list: T[], value: T, on: boolean) =>
  on ? [...new Set([...list, value])] : list.filter((v) => v !== value);

/** Step 2: the simulated AI draft, every field editable; allergens must be confirmed. */
export function StepDraft({ formik, drafting, reasons }: StepDraftProps) {
  const t = useT();
  const id = useId();
  const [newItem, setNewItem] = useState("");
  const { values, touched, errors, setFieldValue, setFieldTouched } = formik;

  if (drafting) {
    return (
      <div className="flex flex-col gap-4" role="status" aria-live="polite">
        <p className="flex items-center gap-2 font-medium">
          <SparklesIcon aria-hidden className="size-4 text-primary" />
          {t("donor.new.draft.analysing")}
        </p>
        <Skeleton className="h-10 w-3/4" />
        <Skeleton className="h-11 w-full" />
        <Skeleton className="h-11 w-1/2" />
        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  const fieldError = (field: keyof QuickListValues) => {
    const value = errors[field];
    if (!touched[field] || !value) return undefined;
    return typeof value === "string" ? t(value as TranslationKey) : t("donor.new.errors.itemLong");
  };
  const itemsError = fieldError("items");
  const portionsError = fieldError("portions");
  const confirmError = fieldError("allergensConfirmed");

  const addItem = () => {
    const text = newItem.trim();
    if (!text) return;
    void setFieldValue("items", [...values.items, { kind: "text", text: text.slice(0, MAX_ITEM_NAME) }]);
    setNewItem("");
  };

  return (
    <div className="flex flex-col gap-6">
      <Alert>
        <SparklesIcon aria-hidden />
        <AlertTitle className="flex flex-wrap items-center gap-x-2">
          {t("donor.new.draft.checkTitle")}
          <SimulatedBadge />
        </AlertTitle>
        <AlertDescription>
          <p>{t("donor.new.draft.checkBody")}</p>
          <details className="mt-2">
            <summary className="flex min-h-11 cursor-pointer items-center font-medium text-foreground">
              {t("donor.new.draft.why")}
            </summary>
            <ul className="list-disc space-y-1 ps-5">
              {reasons.map((reason) => (
                <li key={reason.key}>{t(reason.key, reason.vars)}</li>
              ))}
            </ul>
          </details>
        </AlertDescription>
      </Alert>

      <fieldset className="flex flex-col gap-2" aria-describedby={itemsError ? `${id}-items-error` : undefined}>
        <legend className="mb-2 text-sm font-medium">{t("donor.new.draft.items")}</legend>
        {values.items.length > 0 ? (
          <ul className="flex flex-wrap gap-2">
            {values.items.map((item, index) => {
              const label = foodItemLabel(item, t);
              return (
                <li
                  key={`${label}-${index}`}
                  className="inline-flex items-center gap-1 rounded-full bg-secondary ps-4 text-sm font-medium text-secondary-foreground"
                >
                  {label}
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-11 rounded-full"
                    aria-label={t("donor.new.draft.removeItem", { item: label })}
                    onClick={() => {
                      void setFieldValue("items", values.items.filter((_, i) => i !== index));
                      void setFieldTouched("items", true, false);
                    }}
                  >
                    <XIcon aria-hidden />
                  </Button>
                </li>
              );
            })}
          </ul>
        ) : null}
        <div className="flex gap-2">
          <label htmlFor={`${id}-new-item`} className="sr-only">
            {t("donor.new.draft.addItem")}
          </label>
          <Input
            id={`${id}-new-item`}
            value={newItem}
            maxLength={MAX_ITEM_NAME}
            placeholder={t("donor.new.draft.addItemPlaceholder")}
            onChange={(event) => setNewItem(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                addItem();
              }
            }}
          />
          <Button type="button" variant="outline" className="h-11 shrink-0" onClick={addItem}>
            <PlusIcon aria-hidden data-icon="inline-start" />
            {t("donor.new.draft.add")}
          </Button>
        </div>
        {itemsError ? (
          <p id={`${id}-items-error`} className="text-sm font-medium text-destructive">
            {itemsError}
          </p>
        ) : null}
      </fieldset>

      <FormField
        id={`${id}-portions`}
        label={t("donor.new.draft.portions")}
        hint={t("donor.new.draft.portionsHint")}
        error={portionsError}
        className="max-w-48"
      >
        {(describedBy) => (
          <Input
            id={`${id}-portions`}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_PORTIONS}
            step={1}
            aria-invalid={portionsError ? true : undefined}
            aria-describedby={describedBy}
            {...formik.getFieldProps("portions")}
          />
        )}
      </FormField>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 text-sm font-medium">{t("donor.new.draft.diet")}</legend>
        <div className="flex flex-wrap gap-2">
          {DIET_TAGS.map((tag) => (
            <ChoiceChip
              key={tag}
              label={t(`data.diet.${tag}`)}
              checked={values.diet.includes(tag)}
              onCheckedChange={(on) => void setFieldValue("diet", toggle(values.diet, tag, on))}
            />
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-2" aria-describedby={`${id}-allergens-hint`}>
        <legend className="mb-1 text-sm font-medium">{t("donor.new.draft.allergens")}</legend>
        <p id={`${id}-allergens-hint`} className="mb-1 text-sm text-muted-foreground">
          {t("donor.new.draft.allergensHint")}
        </p>
        <div className="flex flex-wrap gap-2">
          {ALLERGENS.map((allergen) => (
            <ChoiceChip
              key={allergen}
              label={t(`data.allergens.${allergen}`)}
              checked={values.allergens.includes(allergen)}
              onCheckedChange={(on) => {
                void setFieldValue("allergens", toggle(values.allergens, allergen, on));
                // Changing the allergens needs a fresh confirmation.
                void setFieldValue("allergensConfirmed", false, false);
              }}
            />
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-1.5">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 font-medium">
          <Checkbox
            checked={values.allergensConfirmed}
            aria-invalid={confirmError ? true : undefined}
            aria-describedby={confirmError ? `${id}-confirm-error` : undefined}
            onCheckedChange={(checked) => {
              void setFieldValue("allergensConfirmed", checked === true);
              void setFieldTouched("allergensConfirmed", true, false);
            }}
          />
          {t("donor.new.draft.confirm")}
        </label>
        {confirmError ? (
          <p id={`${id}-confirm-error`} className="text-sm font-medium text-destructive">
            {confirmError}
          </p>
        ) : null}
      </div>
    </div>
  );
}
