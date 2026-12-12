"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { HeartHandshakeIcon } from "lucide-react";
import { useFormik } from "formik";
import { toast } from "sonner";
import { toFormikValidate } from "zod-formik-adapter";
import { FormField } from "@/components/auth/form-field";
import { PublicHeader } from "@/components/recipient/public-header";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/layout";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { activeSession, useUsabilityStore } from "@/lib/store/usability-store";
import {
  SUS_ITEM_COUNT,
  emptySus,
  susComplete,
  type SusAnswers,
} from "@/lib/usability/sus";
import { feedbackSchema } from "@/lib/validation/usability";
import { cn } from "@/lib/utils";

const SCALE = [1, 2, 3, 4, 5] as const;

/** A 1–5 row of radio buttons with the two end labels. */
function Likert({
  legend,
  value,
  onChange,
  low,
  high,
  error,
}: {
  legend: string;
  value: number | null;
  onChange: (v: number) => void;
  low: string;
  high: string;
  error?: string;
}) {
  const id = useId();
  return (
    <fieldset
      className="flex flex-col gap-2"
      aria-describedby={`${id}-ends${error ? ` ${id}-error` : ""}`}
    >
      <legend className="mb-1 font-medium">{legend}</legend>
      <RadioGroup
        value={value === null ? "" : String(value)}
        onValueChange={(v) => onChange(Number(v))}
        aria-invalid={error ? true : undefined}
        className="grid grid-cols-5 gap-2 sm:max-w-sm"
      >
        {SCALE.map((n) => (
          <label
            key={n}
            className={cn(
              "flex min-h-11 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg py-2 ring-1 ring-foreground/15 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
              value === n && "bg-primary/10 ring-primary",
            )}
          >
            <RadioGroupItem value={String(n)} aria-label={String(n)} />
            <span aria-hidden className="text-sm font-medium tabular-nums">
              {n}
            </span>
          </label>
        ))}
      </RadioGroup>
      <p
        id={`${id}-ends`}
        className="flex justify-between text-xs text-muted-foreground sm:max-w-sm"
      >
        <span>1 = {low}</span>
        <span>5 = {high}</span>
      </p>
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

interface FeedbackValues {
  ease: number | null;
  confusing: string;
  liked: string;
}

/** /test/feedback: ease 1–5, what was confusing, what they liked, and the optional SUS. */
export function FeedbackForm() {
  const t = useT();
  const session = useUsabilityStore(activeSession);
  const submit = useUsabilityStore((s) => s.submitFeedback);
  const [withSus, setWithSus] = useState(false);
  const [sus, setSus] = useState<SusAnswers>(emptySus);
  const [susError, setSusError] = useState(false);

  const formik = useFormik<FeedbackValues>({
    initialValues: { ease: null, confusing: "", liked: "" },
    validate: toFormikValidate(feedbackSchema),
    onSubmit: (values) => {
      if (withSus && !susComplete(sus)) {
        setSusError(true);
        toast.error(t("usability.feedback.errors.sus"));
        return;
      }
      submit(feedbackSchema.parse(values), withSus ? sus : undefined);
      toast.success(t("usability.feedback.thanks"));
    },
  });
  const err = (f: keyof FeedbackValues) =>
    formik.touched[f] && formik.errors[f]
      ? t(formik.errors[f] as TranslationKey)
      : undefined;

  const done = session?.phase === "done";
  const ready = session?.phase === "feedback";

  return (
    <>
      <PublicHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col py-6 lg:py-10">
        <PageContainer
          width="narrow"
          title={t("usability.feedback.title")}
          description={t("usability.feedback.hint")}
        >
          {done ? (
            <EmptyState
              icon={HeartHandshakeIcon}
              title={t("usability.feedback.thanks")}
              description={t("usability.feedback.thanksBody")}
              action={
                <Link
                  href="/test"
                  className={cn(buttonVariants({ variant: "outline" }), "h-11")}
                >
                  {t("usability.feedback.backToTest")}
                </Link>
              }
            />
          ) : !ready ? (
            <EmptyState
              icon={HeartHandshakeIcon}
              title={t("usability.feedback.notYet")}
              description={t("usability.feedback.notYetBody")}
              action={
                <Link
                  href="/test"
                  className={cn(buttonVariants({ variant: "outline" }), "h-11")}
                >
                  {t("usability.feedback.backToTest")}
                </Link>
              }
            />
          ) : (
            <Card>
              <CardContent>
                <form
                  noValidate
                  onSubmit={formik.handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <Likert
                    legend={t("usability.feedback.ease")}
                    value={formik.values.ease}
                    onChange={(v) => {
                      void formik.setFieldValue("ease", v);
                      void formik.setFieldTouched("ease", true, false);
                    }}
                    low={t("usability.feedback.easeLow")}
                    high={t("usability.feedback.easeHigh")}
                    error={err("ease")}
                  />
                  <FormField
                    id="confusing"
                    label={t("usability.feedback.confusing")}
                    error={err("confusing")}
                  >
                    {(describedBy) => (
                      <Textarea
                        id="confusing"
                        rows={3}
                        aria-describedby={describedBy}
                        aria-invalid={err("confusing") ? true : undefined}
                        {...formik.getFieldProps("confusing")}
                      />
                    )}
                  </FormField>
                  <FormField
                    id="liked"
                    label={t("usability.feedback.liked")}
                    error={err("liked")}
                  >
                    {(describedBy) => (
                      <Textarea
                        id="liked"
                        rows={3}
                        aria-describedby={describedBy}
                        aria-invalid={err("liked") ? true : undefined}
                        {...formik.getFieldProps("liked")}
                      />
                    )}
                  </FormField>
                  <p className="text-sm text-muted-foreground">
                    {t("usability.feedback.noNames")}
                  </p>

                  <label className="flex min-h-11 cursor-pointer items-start gap-3 border-t border-border pt-4">
                    <Checkbox
                      className="mt-0.5"
                      aria-labelledby="sus-toggle-label"
                      checked={withSus}
                      onCheckedChange={(v) => setWithSus(v === true)}
                    />
                    <span className="flex flex-col">
                      <span id="sus-toggle-label" className="font-medium">
                        {t("usability.sus.toggle")}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {t("usability.sus.toggleHint")}
                      </span>
                    </span>
                  </label>
                  {withSus ? (
                    <ol className="flex flex-col gap-5">
                      {Array.from({ length: SUS_ITEM_COUNT }, (_, i) => (
                        <li key={i}>
                          <Likert
                            legend={`${i + 1}. ${t(`usability.sus.items.q${i + 1}` as TranslationKey)}`}
                            value={sus[i]}
                            onChange={(v) =>
                              setSus((s) => s.map((x, j) => (j === i ? v : x)))
                            }
                            low={t("usability.sus.disagree")}
                            high={t("usability.sus.agree")}
                            error={
                              susError && sus[i] === null
                                ? t("usability.feedback.errors.susItem")
                                : undefined
                            }
                          />
                        </li>
                      ))}
                    </ol>
                  ) : null}

                  <Button
                    type="submit"
                    size="lg"
                    className="h-11 self-start max-sm:self-stretch"
                  >
                    {t("usability.feedback.submit")}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </PageContainer>
      </main>
    </>
  );
}
