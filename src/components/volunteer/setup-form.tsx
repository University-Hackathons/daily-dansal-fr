"use client";

import { useId } from "react";
import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { toast } from "sonner";
import { toFormikValidate } from "zod-formik-adapter";
import { FormField } from "@/components/auth/form-field";
import { ChoiceChip } from "@/components/shared/choice-chip";
import { StickyActionBar } from "@/components/shared/sticky-action-bar";
import { SvgMap } from "@/components/shared/svg-map";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { DEMO_PERSONAS, VOLUNTEERS } from "@/lib/data";
import type { Area, ClockTime, Vehicle, Weekday } from "@/lib/data/types";
import {
  CORRIDOR_AREAS,
  buildRoute,
  routeLengthKm,
} from "@/lib/engine/volunteer";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { getDemoNow } from "@/lib/store/clock-store";
import {
  useRescueStore,
  type VolunteerProfile,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";
import {
  DEFAULT_WEEKLY_CAP,
  MAX_CAPACITY,
  MAX_WEEKLY_CAP,
  MIN_WEEKLY_CAP,
  VEHICLES,
  VOLUNTEER_SETUP_FIELDS,
  WEEK_ORDER,
  volunteerSetupSchema,
  type VolunteerSetupValues,
} from "@/lib/validation/volunteer";
import { VEHICLE_ICONS, areaKey, vehicleKey, weekdayShortKey } from "./labels";

const seed = VOLUNTEERS.find((v) => v.id === DEMO_PERSONAS.volunteer)!;

/** Saved setup, or sensible defaults from Hashini's seed profile. */
function initialValues(profile: VolunteerProfile | null): VolunteerSetupValues {
  if (profile) {
    const { savedAt: _savedAt, ...rest } = profile;
    void _savedAt;
    return rest;
  }
  const window = seed.availability[0];
  return {
    vehicle: seed.vehicle,
    capacity: seed.capacity,
    routeStart: "Katubedda",
    routeEnd: "Dehiwala",
    days: window.days,
    start: window.start,
    end: window.end,
    weeklyCap: DEFAULT_WEEKLY_CAP,
    quietStart: "23:00",
    quietEnd: "07:00",
  };
}

const card =
  "flex cursor-pointer items-center gap-3 rounded-xl p-3 ring-1 ring-foreground/15 transition-colors hover:bg-muted/50 has-data-checked:bg-primary/5 has-data-checked:ring-2 has-data-checked:ring-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50 motion-reduce:transition-none";
const pill =
  "flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-sm font-medium ring-1 ring-foreground/15 transition-colors hover:bg-muted/50 has-data-checked:bg-primary/10 has-data-checked:ring-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/50 motion-reduce:transition-none";

/**
 * Hashini's setup: vehicle, capacity, usual route, free times, weekly offer
 * cap and quiet hours. Formik + Zod. Phones: full width with a sticky action
 * bar. From 768px: a centred card with inline buttons.
 */
export function VolunteerSetupForm({ firstVisit }: { firstVisit: boolean }) {
  const t = useT();
  const id = useId();
  const router = useRouter();
  const profile = useRescueStore((s) => s.volunteerProfile);
  const save = useRescueStore((s) => s.saveVolunteerProfile);
  const skip = useRescueStore((s) => s.skipVolunteerSetup);

  const formik = useFormik<VolunteerSetupValues>({
    initialValues: initialValues(profile),
    validate: toFormikValidate(volunteerSetupSchema),
    onSubmit: (values) => {
      const parsed = volunteerSetupSchema.parse(values);
      save(parsed, getDemoNow());
      toast.success(t("volunteer.setup.saved"));
      router.push("/volunteer");
    },
  });
  const { values, errors, touched, setFieldValue, setFieldTouched } = formik;
  const err = (field: keyof VolunteerSetupValues) =>
    touched[field] && typeof errors[field] === "string"
      ? t(errors[field] as TranslationKey)
      : undefined;

  const submit = async () => {
    const result = await formik.validateForm();
    const invalid = VOLUNTEER_SETUP_FIELDS.filter((f) => result[f]);
    if (invalid.length > 0) {
      void formik.setTouched(
        Object.fromEntries(VOLUNTEER_SETUP_FIELDS.map((f) => [f, true])),
        false,
      );
      toast.error(
        t("volunteer.setup.errors.summary", { count: invalid.length }),
      );
      window.requestAnimationFrame(() =>
        document.getElementById(`${id}-${invalid[0]}`)?.focus(),
      );
      return;
    }
    await formik.submitForm();
  };

  const route = buildRoute(values.routeStart, values.routeEnd);
  const areaRadios = (field: "routeStart" | "routeEnd") => (
    <fieldset
      className="flex flex-col gap-2"
      aria-describedby={err(field) ? `${id}-${field}-error` : undefined}
    >
      <legend className="mb-1 text-sm font-medium">
        {t(`volunteer.setup.${field}`)}
      </legend>
      <RadioGroup
        id={`${id}-${field}`}
        value={values[field]}
        onValueChange={(value) => {
          void setFieldValue(field, value as Area);
          void setFieldTouched(field, true, false);
        }}
        className="flex flex-wrap gap-2"
      >
        {CORRIDOR_AREAS.map((area) => (
          <label key={area} className={pill}>
            <RadioGroupItem value={area} />
            {t(areaKey(area))}
          </label>
        ))}
      </RadioGroup>
      {err(field) ? (
        <p
          id={`${id}-${field}-error`}
          className="text-sm font-medium text-destructive"
        >
          {err(field)}
        </p>
      ) : null}
    </fieldset>
  );

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        void submit();
      }}
      className="flex flex-col gap-8 md:rounded-xl md:bg-card md:p-6 md:ring-1 md:ring-foreground/10"
    >
      <fieldset className="flex flex-col gap-2">
        <legend className="mb-2 font-semibold">
          {t("volunteer.setup.vehicle")}
        </legend>
        <RadioGroup
          id={`${id}-vehicle`}
          value={values.vehicle}
          onValueChange={(value) =>
            void setFieldValue("vehicle", value as Vehicle)
          }
          className="grid gap-2 sm:grid-cols-2 md:grid-cols-3"
        >
          {VEHICLES.map((vehicle) => {
            const Icon = VEHICLE_ICONS[vehicle];
            return (
              <label key={vehicle} className={card}>
                <RadioGroupItem value={vehicle} />
                <Icon
                  aria-hidden
                  className="size-5 shrink-0 text-muted-foreground"
                />
                <span className="font-medium">{t(vehicleKey(vehicle))}</span>
              </label>
            );
          })}
        </RadioGroup>
      </fieldset>

      <FormField
        id={`${id}-capacity`}
        label={t("volunteer.setup.capacity")}
        hint={t("volunteer.setup.capacityHint")}
        error={err("capacity")}
        className="max-w-xs"
      >
        {(describedBy) => (
          <Input
            id={`${id}-capacity`}
            type="number"
            inputMode="numeric"
            min={1}
            max={MAX_CAPACITY}
            aria-invalid={err("capacity") ? true : undefined}
            aria-describedby={describedBy}
            {...formik.getFieldProps("capacity")}
          />
        )}
      </FormField>

      <section
        className="flex flex-col gap-4"
        aria-labelledby={`${id}-route-title`}
      >
        <div>
          <h2 id={`${id}-route-title`} className="font-semibold">
            {t("volunteer.setup.route")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("volunteer.setup.routeHint")}
          </p>
        </div>
        {areaRadios("routeStart")}
        {areaRadios("routeEnd")}
        {values.routeStart !== values.routeEnd ? (
          <SvgMap
            route={route}
            routeEnds={{
              start: t(areaKey(values.routeStart)),
              end: t(areaKey(values.routeEnd)),
            }}
            className="max-w-sm"
          />
        ) : null}
        <p className="sr-only" aria-live="polite">
          {t("map.routeSummary", {
            from: t(areaKey(values.routeStart)),
            to: t(areaKey(values.routeEnd)),
            km: routeLengthKm(route).toFixed(1),
          })}
        </p>
      </section>

      <section
        className="flex flex-col gap-4"
        aria-labelledby={`${id}-free-title`}
      >
        <div>
          <h2 id={`${id}-free-title`} className="font-semibold">
            {t("volunteer.setup.free")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("volunteer.setup.freeHint")}
          </p>
        </div>
        <fieldset
          className="flex flex-col gap-2"
          aria-describedby={err("days") ? `${id}-days-error` : undefined}
        >
          <legend className="mb-1 text-sm font-medium">
            {t("volunteer.setup.days")}
          </legend>
          <div
            id={`${id}-days`}
            tabIndex={-1}
            className="flex flex-wrap gap-2 outline-none"
          >
            {WEEK_ORDER.map((day) => (
              <ChoiceChip
                key={day}
                label={t(weekdayShortKey(day))}
                checked={values.days.includes(day)}
                onCheckedChange={(on) => {
                  const next: Weekday[] = on
                    ? [...values.days, day]
                    : values.days.filter((d) => d !== day);
                  void setFieldValue("days", next);
                  void setFieldTouched("days", true, false);
                }}
              />
            ))}
          </div>
          {err("days") ? (
            <p
              id={`${id}-days-error`}
              className="text-sm font-medium text-destructive"
            >
              {err("days")}
            </p>
          ) : null}
        </fieldset>
        <TimeRange
          formik={formik}
          from="start"
          to="end"
          idPrefix={id}
          labelKey="volunteer.setup.between"
          err={err}
        />
      </section>

      <section
        className="flex flex-col gap-3"
        aria-labelledby={`${id}-cap-title`}
      >
        <div className="flex items-baseline justify-between gap-3">
          <h2 id={`${id}-cap-title`} className="font-semibold">
            {t("volunteer.setup.cap")}
          </h2>
          <span className="text-sm font-medium tabular-nums" aria-hidden>
            {t("volunteer.setup.capValue", { count: values.weeklyCap })}
          </span>
        </div>
        <Slider
          id={`${id}-weeklyCap`}
          min={MIN_WEEKLY_CAP}
          max={MAX_WEEKLY_CAP}
          step={1}
          value={[values.weeklyCap]}
          onValueChange={(value) =>
            void setFieldValue(
              "weeklyCap",
              Array.isArray(value) ? value[0] : value,
            )
          }
          aria-labelledby={`${id}-cap-title`}
          getAriaValueText={(_formatted, value) =>
            t("volunteer.setup.capValue", { count: value })
          }
          className="max-w-md py-3"
        />
        <p className="text-sm text-muted-foreground">
          {t("volunteer.setup.capHint")}
        </p>
      </section>

      <section
        className="flex flex-col gap-3"
        aria-labelledby={`${id}-quiet-title`}
      >
        <div>
          <h2 id={`${id}-quiet-title`} className="font-semibold">
            {t("volunteer.setup.quiet")}
          </h2>
          <p className="text-sm text-muted-foreground">
            {t("volunteer.setup.quietHint")}
          </p>
        </div>
        <TimeRange
          formik={formik}
          from="quietStart"
          to="quietEnd"
          idPrefix={id}
          labelKey="volunteer.setup.quietRange"
          err={err}
        />
      </section>

      <StickyActionBar className="max-md:flex-row">
        {firstVisit ? (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-11 max-md:flex-1"
            onClick={() => {
              skip(getDemoNow());
              toast(t("volunteer.setup.skipped"));
              router.push("/volunteer");
            }}
          >
            {t("volunteer.setup.skip")}
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline"
            size="lg"
            className="h-11 max-md:flex-1"
            onClick={() => router.back()}
          >
            {t("volunteer.setup.cancel")}
          </Button>
        )}
        <Button type="submit" size="lg" className={cn("h-11 max-md:flex-1")}>
          {t("volunteer.setup.save")}
        </Button>
      </StickyActionBar>
    </form>
  );
}

function TimeRange({
  formik,
  from,
  to,
  idPrefix,
  labelKey,
  err,
}: {
  formik: ReturnType<typeof useFormik<VolunteerSetupValues>>;
  from: "start" | "quietStart";
  to: "end" | "quietEnd";
  idPrefix: string;
  labelKey: TranslationKey;
  err: (field: keyof VolunteerSetupValues) => string | undefined;
}) {
  const t = useT();
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="sr-only">{t(labelKey)}</legend>
      <div className="grid max-w-md grid-cols-2 gap-3">
        {([from, to] as const).map((field, index) => (
          <FormField
            key={field}
            id={`${idPrefix}-${field}`}
            label={
              index === 0 ? t("volunteer.setup.from") : t("volunteer.setup.to")
            }
            error={err(field)}
          >
            {(describedBy) => (
              <Input
                id={`${idPrefix}-${field}`}
                type="time"
                step={60}
                aria-invalid={err(field) ? true : undefined}
                aria-describedby={describedBy}
                {...formik.getFieldProps(field)}
                value={formik.values[field] as ClockTime}
              />
            )}
          </FormField>
        ))}
      </div>
    </fieldset>
  );
}
