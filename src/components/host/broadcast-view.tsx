"use client";

import { useId, useMemo } from "react";
import { useFormik } from "formik";
import { SendIcon, UsersIcon } from "lucide-react";
import { toast } from "sonner";
import { toFormikValidate } from "zod-formik-adapter";
import { FormField } from "@/components/auth/form-field";
import { ChoiceChip } from "@/components/shared/choice-chip";
import { PageContainer } from "@/components/shared/layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DANSAL_POINTS, DEMO_PERSONAS } from "@/lib/data";
import { FOOD_ITEM_KEYS } from "@/lib/engine/draft";
import { smsSegments, smsText } from "@/lib/engine/sms";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { LOCALES, type Locale, type TranslationKey } from "@/lib/i18n/types";
import { getDemoNow } from "@/lib/store/clock-store";
import { hostBroadcasts, useRescueHydrated, useRescueStore } from "@/lib/store/rescue-store";
import { broadcastSchema, type BroadcastValues } from "@/lib/validation/host";
import { PrivacyNote } from "./privacy-note";

const POINT = DANSAL_POINTS.find((p) => p.id === DEMO_PERSONAS.host)!;
const FIELDS: (keyof BroadcastValues)[] = ["from", "until", "foods"];

function SmsPreview({ locale, values }: { locale: Locale; values: BroadcastValues }) {
  const t = useT();
  const text = smsText(
    {
      body: "rescue.sms.broadcast",
      vars: { point: POINT.name, address: POINT.address, from: values.from, until: values.until, foods: values.foods.join(",") },
    },
    locale,
  );
  const seg = smsSegments(text);
  const over = seg.messages > 1;
  return (
    <figure className="flex flex-col gap-2">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="font-medium">{t(`settings.languages.${locale}`)}</span>
        <span className={over ? "font-medium text-foreground" : "text-muted-foreground"}>
          {t("host.broadcast.counter", { length: seg.length, limit: seg.perMessage, messages: seg.messages })}
        </span>
      </figcaption>
      {/* What the basic phone shows: plain text, no images or links. */}
      <p lang={locale} className="rounded-2xl rounded-tl-sm bg-muted p-3 font-mono text-sm leading-relaxed break-words">
        {text}
      </p>
      {seg.unicode ? <p className="text-xs text-muted-foreground">{t("host.broadcast.unicodeNote")}</p> : null}
    </figure>
  );
}

/**
 * SMS composer. Desktop: form on the left, live preview on the right. Phones:
 * form, then preview. The preview is what a basic phone receives in each
 * language, with a per-SMS counter. Subscribers are a count only.
 */
export function BroadcastView() {
  const t = useT();
  const id = useId();
  const hydrated = useRescueHydrated();
  const send = useRescueStore((s) => s.broadcastSms);
  const smsMessages = useRescueStore((s) => s.smsMessages);
  const sent = useMemo(() => hostBroadcasts({ smsMessages }, POINT.id), [smsMessages]);

  const formik = useFormik<BroadcastValues>({
    initialValues: { from: POINT.hours.start, until: POINT.hours.end, foods: ["rice_curry", "buns"] },
    validate: toFormikValidate(broadcastSchema),
    onSubmit: (values) => {
      if (send(POINT.id, values, getDemoNow())) {
        toast.success(t("host.broadcast.sent", { count: POINT.smsSubscribers }));
      } else toast.error(t("host.broadcast.failed"));
    },
  });
  const { values, errors, touched } = formik;
  const err = (f: keyof BroadcastValues) =>
    touched[f] && typeof errors[f] === "string" ? t(errors[f] as TranslationKey) : undefined;

  const submit = async () => {
    const result = await formik.validateForm();
    if (FIELDS.some((f) => result[f])) {
      void formik.setTouched({ from: true, until: true, foods: true }, false);
      toast.error(t("host.broadcast.errors.summary"));
      return;
    }
    await formik.submitForm();
  };

  return (
    <PageContainer width="wide" title={t("host.broadcast.title")} description={t("host.broadcast.description")}>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">{t("host.broadcast.compose")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              noValidate
              className="flex flex-col gap-6"
              onSubmit={(e) => {
                e.preventDefault();
                void submit();
              }}
            >
              <div className="grid max-w-md grid-cols-2 gap-3">
                {(["from", "until"] as const).map((f) => (
                  <FormField key={f} id={`${id}-${f}`} label={t(`host.broadcast.${f}`)} error={err(f)}>
                    {(describedBy) => (
                      <Input
                        id={`${id}-${f}`}
                        type="time"
                        aria-invalid={err(f) ? true : undefined}
                        aria-describedby={describedBy}
                        {...formik.getFieldProps(f)}
                      />
                    )}
                  </FormField>
                ))}
              </div>
              <div className="flex flex-col gap-1">
                <p className="text-sm font-medium">{t("host.broadcast.place")}</p>
                <p className="text-sm text-muted-foreground">
                  {POINT.name}, {POINT.address}
                </p>
              </div>
              <fieldset className="flex flex-col gap-2" aria-describedby={err("foods") ? `${id}-foods-error` : undefined}>
                <legend className="mb-1 text-sm font-medium">{t("host.broadcast.foods")}</legend>
                <div className="flex flex-wrap gap-2">
                  {FOOD_ITEM_KEYS.map((key) => (
                    <ChoiceChip
                      key={key}
                      label={t(`data.foodItems.${key}`)}
                      checked={values.foods.includes(key)}
                      onCheckedChange={(on) => {
                        void formik.setFieldValue(
                          "foods",
                          on ? [...values.foods, key] : values.foods.filter((k) => k !== key),
                        );
                        void formik.setFieldTouched("foods", true, false);
                      }}
                    />
                  ))}
                </div>
                {err("foods") ? (
                  <p id={`${id}-foods-error`} className="text-sm font-medium text-destructive">
                    {err("foods")}
                  </p>
                ) : null}
              </fieldset>
              <p className="text-sm text-muted-foreground">{t("host.broadcast.fixedParts")}</p>
              <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-2 text-sm">
                  <UsersIcon aria-hidden className="size-4 text-muted-foreground" />
                  {t("host.broadcast.subscribers", { count: POINT.smsSubscribers })}
                </p>
                <Button type="submit" size="lg" className="h-11">
                  <SendIcon aria-hidden data-icon="inline-start" />
                  {t("host.broadcast.send")}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <section aria-labelledby={`${id}-preview`} className="flex flex-col gap-4">
          <div>
            <h3 id={`${id}-preview`} className="font-semibold">
              {t("host.broadcast.preview")}
            </h3>
            <p className="text-sm text-muted-foreground">{t("host.broadcast.previewHint")}</p>
          </div>
          <div aria-live="polite" className="flex flex-col gap-5">
            {LOCALES.map((locale) => (
              <SmsPreview key={locale} locale={locale} values={values} />
            ))}
          </div>
          {hydrated && sent.length > 0 ? (
            <div className="flex flex-col gap-2 border-t pt-4">
              <h3 className="font-semibold">{t("host.broadcast.history")}</h3>
              <ul className="flex flex-col gap-1 text-sm">
                {sent.map((m) => (
                  <li key={m.id} className="text-muted-foreground">
                    {t("host.broadcast.sentRow", { time: formatSlTime(m.sentAt), count: m.sentTo ?? 0 })}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      </div>
      <PrivacyNote />
    </PageContainer>
  );
}
