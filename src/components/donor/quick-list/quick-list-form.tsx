"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, SendIcon } from "lucide-react";
import { useFormik, type FormikErrors } from "formik";
import { toast } from "sonner";
import type { ZodType } from "zod";
import { toFormikValidate } from "zod-formik-adapter";
import { StepIndicator } from "@/components/shared/step-indicator";
import { StickyActionBar } from "@/components/shared/sticky-action-bar";
import { Button } from "@/components/ui/button";
import { DEMO_PERSONAS, POYA_DATES, RAINY_DATES, getDonor } from "@/lib/data";
import type { DietaryTag } from "@/lib/data/types";
import { draftListing, type DietTag } from "@/lib/engine/draft";
import type { Explanation } from "@/lib/engine/explain";
import { forecastSurplus } from "@/lib/engine/forecast";
import { screenListing, type ScreeningResult } from "@/lib/engine/screening";
import { addMinutes, formatSlTime, slClock } from "@/lib/engine/time";
import { useDemoNow } from "@/hooks/use-demo-now";
import { useT } from "@/lib/i18n/use-t";
import { getDemoNow } from "@/lib/store/clock-store";
import { useRescueStore, type CreateListingInput } from "@/lib/store/rescue-store";
import {
  QUICK_LIST_STEP_FIELDS,
  cookedAtFor,
  quickListSchemas,
  type QuickListValues,
} from "@/lib/validation/listing";
import { cn } from "@/lib/utils";
import { StepCapture } from "./step-capture";
import { StepDraft } from "./step-draft";
import { StepSafety } from "./step-safety";
import { ScreeningPanel, allChecksConfirmed } from "../screening-panel";

/** How long the simulated "analysing…" skeleton shows. */
export const DRAFT_DELAY_MS = 1200;

const STEP_KEYS = ["donor.new.steps.capture", "donor.new.steps.draft", "donor.new.steps.safety"] as const;
const LAST_STEP = STEP_KEYS.length - 1;

function initialValues(now: Date): QuickListValues {
  return {
    hasPhoto: false,
    hasVoice: false,
    description: "",
    items: [],
    portions: "",
    diet: [],
    allergens: [],
    allergensConfirmed: false,
    cookedTime: formatSlTime(addMinutes(now, -10)),
    storage: "room_temp",
    notes: "",
  };
}

/** Form diet tags → the engine's dietary tags ("contains egg" is an allergen flag instead). */
const DIET_TO_DIETARY: Partial<Record<DietTag, DietaryTag>> = {
  vegetarian: "vegetarian",
  halal: "halal",
  no_beef: "no_beef",
};

/** The donor's quick-list values as a createListing input. */
function toListingInput(values: QuickListValues, now: Date): CreateListingInput {
  const dietary = values.diet.flatMap((tag) => DIET_TO_DIETARY[tag] ?? []);
  return {
    donorId: DEMO_PERSONAS.donor,
    portions: Number(values.portions),
    storage: values.storage,
    cookedAt: cookedAtFor(values.cookedTime, now).toISOString(),
    dietary,
    containsRawMeatOrFish: false,
    containsDairyOrEgg:
      values.diet.includes("contains_egg") || values.allergens.includes("egg") || values.allergens.includes("dairy"),
    allergensConfirmed: values.allergensConfirmed,
    items: values.items,
    dietTags: values.diet,
    allergens: values.allergens,
    notes: values.notes.trim() || undefined,
    capture: { photo: values.hasPhoto, voice: values.hasVoice, description: values.description.trim() },
  };
}

/**
 * Quick list: Capture → AI draft → Safety, one Formik form validated per step
 * with Zod. Phones: full width, Back/Next in a sticky bar. From 768px: a
 * centred card with inline buttons.
 */
export function QuickListForm() {
  const t = useT();
  const router = useRouter();
  const [step, setStep] = useState(0);
  // First render (and prerender) uses the clock's saved value; the real
  // default cooked time is set after mount, once the demo clock has loaded.
  const startNow = useDemoNow();
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [voiceSeconds, setVoiceSeconds] = useState<number | null>(null);
  const [draftedKey, setDraftedKey] = useState<string | null>(null);
  const [reasons, setReasons] = useState<Explanation[]>([]);
  const [screening, setScreening] = useState<ScreeningResult | null>(null);
  const [confirmed, setConfirmed] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const createListing = useRescueStore((s) => s.createListing);
  const confirmListing = useRescueStore((s) => s.confirmListing);
  const resolveChecks = useRescueStore((s) => s.resolveChecks);

  const formik = useFormik<QuickListValues>({
    initialValues: initialValues(startNow),
    validate: async (values) => {
      const schema: ZodType<unknown> = quickListSchemas(getDemoNow())[step];
      return (await toFormikValidate(schema)(values)) as FormikErrors<QuickListValues> | undefined;
    },
    onSubmit: () => undefined,
  });
  const { values, setValues, setFieldValue } = formik;

  // Default cooked/off-heat time: demo now − 10 min (unless the donor already set one).
  const cookedTouched = formik.touched.cookedTime;
  useEffect(() => {
    if (cookedTouched) return;
    const id = window.setTimeout(
      () => void setFieldValue("cookedTime", formatSlTime(addMinutes(getDemoNow(), -10)), false),
      0,
    );
    return () => window.clearTimeout(id);
  }, [cookedTouched, setFieldValue]);

  // Free the photo preview when it changes or the form closes.
  useEffect(() => () => {
    if (photoUrl) URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  const onPhoto = (file: File | null) => {
    setPhotoUrl(file ? URL.createObjectURL(file) : null);
    void setFieldValue("hasPhoto", file !== null);
  };
  const onVoice = useCallback(
    (seconds: number | null) => {
      setVoiceSeconds(seconds);
      void setFieldValue("hasVoice", seconds !== null);
    },
    [setFieldValue],
  );

  // Step 2: simulated analysis whenever the capture changed since the last draft.
  const captureKey = `${values.hasPhoto}|${values.hasVoice}|${values.description.trim()}`;
  const drafting = step === 1 && draftedKey !== captureKey;
  useEffect(() => {
    if (!drafting) return;
    const id = window.setTimeout(() => {
      const now = getDemoNow();
      const donor = getDonor(DEMO_PERSONAS.donor);
      const date = slClock(now).date;
      const forecast = forecastSurplus(donor?.surplusHistory ?? [], date, {
        isPoya: POYA_DATES.includes(date),
        isRainy: RAINY_DATES.includes(date),
      });
      const draft = draftListing({
        hasPhoto: values.hasPhoto,
        hasVoice: values.hasVoice,
        description: values.description,
        donorType: donor?.type ?? "bakery",
        forecastPortions: forecast.expected,
      });
      void setValues(
        (current) => ({
          ...current,
          items: draft.items.map((key) => ({ kind: "key" as const, key })),
          portions: draft.portions,
          diet: draft.diet,
          allergens: draft.allergens,
          allergensConfirmed: false,
        }),
        false,
      );
      setReasons(draft.reasons);
      setDraftedKey(captureKey);
    }, DRAFT_DELAY_MS);
    return () => window.clearTimeout(id);
  }, [drafting, captureKey, values.hasPhoto, values.hasVoice, values.description, setValues]);

  const focusHeading = () => window.requestAnimationFrame(() => headingRef.current?.focus());

  /** Validates the current step; marks its fields touched and toasts a summary if not valid. */
  const validateStep = async () => {
    const errors = await formik.validateForm();
    const fields = QUICK_LIST_STEP_FIELDS[step];
    const invalid = fields.filter((field) => errors[field]);
    if (invalid.length === 0) return true;
    void formik.setTouched(
      { ...formik.touched, ...Object.fromEntries(fields.map((field) => [field, true])) },
      false,
    );
    toast.error(t("donor.new.errors.summary", { count: invalid.length }));
    return false;
  };

  const next = async () => {
    if (drafting || !(await validateStep())) return;
    setStep((s) => Math.min(LAST_STEP, s + 1));
    focusHeading();
  };

  const back = () => {
    setScreening(null);
    setStep((s) => Math.max(0, s - 1));
    focusHeading();
  };

  const submit = async () => {
    if (!(await validateStep())) return;
    const now = getDemoNow();
    const input = toListingInput(values, now);
    const donor = getDonor(DEMO_PERSONAS.donor);
    const result = screenListing(
      { ...input, id: "preview", title: "rescue.listing.defaultTitle", pickup: donor?.location ?? { x: 0, y: 0 } },
      now,
    );
    // A block stops here: nothing is created and nobody is asked (CLAUDE.md rule 4).
    if (result.level === "block") {
      setScreening(result);
      toast.error(t("exceptions.block.title"));
      return;
    }
    // A check: show what to fix or confirm first. Pressing publish again lists it
    // on hold (flagged) until every item is confirmed.
    if (result.level === "check" && screening?.level !== "check") {
      setScreening(result);
      toast.warning(t("exceptions.check.title"));
      return;
    }
    setSubmitting(true);
    const id = createListing(input, now);
    if (!id) {
      setSubmitting(false);
      return;
    }
    const status = confirmListing(id, now);
    if (status === "flagged" && result.level === "check" && allChecksConfirmed(result.reasons, confirmed)) {
      resolveChecks(id, confirmed, now);
      toast.success(t("donor.new.live"), { description: t("exceptions.check.liveHost") });
    } else if (status === "flagged") {
      toast.warning(t("exceptions.check.onHold"));
    } else {
      toast.success(t("donor.new.live"));
    }
    router.push(`/donor/rescue/${id}`);
  };

  const steps = STEP_KEYS.map((key) => t(key));
  const titles = ["donor.new.capture.title", "donor.new.draft.title", "donor.new.safety.title"] as const;

  return (
    <form
      data-tour="quick-list"
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void (step < LAST_STEP ? next() : submit());
      }}
      className="flex flex-col gap-6 md:rounded-xl md:bg-card md:p-6 md:ring-1 md:ring-foreground/10"
    >
      <StepIndicator steps={steps} current={step} />

      <h3 ref={headingRef} tabIndex={-1} className="text-xl font-semibold outline-none">
        {t(titles[step])}
      </h3>

      {step === 0 ? (
        <StepCapture
          formik={formik}
          photoUrl={photoUrl}
          onPhoto={onPhoto}
          voiceSeconds={voiceSeconds}
          onVoice={onVoice}
        />
      ) : null}
      {step === 1 ? <StepDraft formik={formik} drafting={drafting} reasons={reasons} /> : null}
      {step === 2 ? <StepSafety formik={formik} /> : null}

      {screening ? (
        <ScreeningPanel
          screening={screening}
          confirmed={confirmed}
          onToggle={(key, on) => setConfirmed((c) => (on ? [...c, key] : c.filter((k) => k !== key)))}
        />
      ) : null}

      <StickyActionBar className="max-md:flex-row">
        {step > 0 ? (
          <Button type="button" variant="outline" size="lg" className="h-11 max-md:flex-1" onClick={back}>
            <ArrowLeftIcon aria-hidden data-icon="inline-start" />
            {t("donor.new.back")}
          </Button>
        ) : null}
        <Button
          type="submit"
          size="lg"
          className={cn("h-11 max-md:flex-1")}
          disabled={drafting || submitting}
        >
          {step < LAST_STEP ? (
            <>
              {t("donor.new.next")}
              <ArrowRightIcon aria-hidden data-icon="inline-end" />
            </>
          ) : (
            <>
              <SendIcon aria-hidden data-icon="inline-start" />
              {submitting ? t("donor.new.submitting") : t("donor.new.submit")}
            </>
          )}
        </Button>
      </StickyActionBar>
    </form>
  );
}
