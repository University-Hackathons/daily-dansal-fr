"use client";

import Link from "next/link";
import {
  ClipboardListIcon,
  PlayIcon,
  TableIcon,
  UserRoundCheckIcon,
} from "lucide-react";
import { useFormik } from "formik";
import { toast } from "sonner";
import { toFormikValidate } from "zod-formik-adapter";
import { FormField } from "@/components/auth/form-field";
import { PublicHeader } from "@/components/recipient/public-header";
import { PageContainer } from "@/components/shared/layout";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { useGuidedDemo } from "@/lib/store/guided-demo-store";
import { activeSession, useUsabilityStore } from "@/lib/store/usability-store";
import {
  DEVICE_TYPES,
  EXCEPTION_SCENARIOS,
  TESTER_ROLES,
  tasksFor,
  type DeviceType,
  type ExceptionScenario,
  type TesterRole,
} from "@/lib/usability/tasks";
import { sessionSetupSchema } from "@/lib/validation/usability";
import { cn } from "@/lib/utils";
import { OptionGroup } from "./option-group";

interface SetupValues {
  participant: string;
  role: TesterRole | "";
  device: DeviceType | "";
  exception: ExceptionScenario | "";
  consent: boolean;
}

/**
 * /test: start a moderated usability session (participant code, role,
 * device, exception scenario) or play the guided demo for the video.
 */
export function TestLanding() {
  const t = useT();
  const session = useUsabilityStore(activeSession);
  const createSession = useUsabilityStore((s) => s.createSession);
  const endSession = useUsabilityStore((s) => s.endSession);
  const startDemo = useGuidedDemo((s) => s.start);

  const formik = useFormik<SetupValues>({
    initialValues: {
      participant: "",
      role: "",
      device: "",
      exception: "",
      consent: false,
    },
    validate: toFormikValidate(sessionSetupSchema),
    onSubmit: (values) => {
      const parsed = sessionSetupSchema.parse(values);
      createSession(parsed);
      toast.success(
        t("usability.setup.started", {
          code: parsed.participant.toUpperCase(),
        }),
        {
          description: t("usability.setup.startedHint"),
        },
      );
    },
  });
  const err = (field: keyof SetupValues) =>
    formik.touched[field] && formik.errors[field]
      ? t(formik.errors[field] as TranslationKey)
      : undefined;

  return (
    <>
      <PublicHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col py-6 lg:py-10">
        <PageContainer
          title={t("usability.title")}
          description={t("usability.description")}
        >
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
            <div className="flex min-w-0 flex-col gap-6">
              {session && session.phase !== "done" ? (
                <Card className="ring-2 ring-primary/40">
                  <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <UserRoundCheckIcon
                      aria-hidden
                      className="size-6 shrink-0 text-primary"
                    />
                    <p className="flex-1">
                      {t("usability.active", { code: session.participant })}
                    </p>
                    <Button
                      variant="outline"
                      className="h-11"
                      onClick={() => endSession()}
                    >
                      {t("usability.end")}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <ClipboardListIcon aria-hidden className="size-5" />
                      {t("usability.setup.title")}
                    </CardTitle>
                    <CardDescription>
                      {t("usability.setup.hint")}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form
                      noValidate
                      onSubmit={formik.handleSubmit}
                      className="flex flex-col gap-6"
                    >
                      <FormField
                        id="participant"
                        label={t("usability.setup.code")}
                        hint={t("usability.setup.codeHint")}
                        error={err("participant")}
                      >
                        {(describedBy) => (
                          <Input
                            id="participant"
                            autoComplete="off"
                            autoCapitalize="characters"
                            placeholder="P01"
                            maxLength={4}
                            className="h-11 w-32 font-mono uppercase"
                            aria-invalid={err("participant") ? true : undefined}
                            aria-describedby={describedBy}
                            {...formik.getFieldProps("participant")}
                          />
                        )}
                      </FormField>

                      <OptionGroup
                        legend={t("usability.setup.role")}
                        columns={4}
                        options={TESTER_ROLES.map((r) => ({
                          value: r,
                          label: t(`usability.roles.${r}`),
                        }))}
                        value={formik.values.role}
                        onChange={(v) => void formik.setFieldValue("role", v)}
                        error={err("role")}
                      />
                      <OptionGroup
                        legend={t("usability.setup.device")}
                        columns={3}
                        options={DEVICE_TYPES.map((d) => ({
                          value: d,
                          label: t(`usability.devices.${d}`),
                        }))}
                        value={formik.values.device}
                        onChange={(v) => void formik.setFieldValue("device", v)}
                        error={err("device")}
                      />
                      <OptionGroup
                        legend={t("usability.setup.scenario")}
                        columns={3}
                        options={EXCEPTION_SCENARIOS.map((s) => ({
                          value: s,
                          label: t(`usability.scenarios.${s}.title`),
                          description: t(
                            `usability.scenarios.${s}.description`,
                          ),
                        }))}
                        value={formik.values.exception}
                        onChange={(v) =>
                          void formik.setFieldValue("exception", v)
                        }
                        error={err("exception")}
                      />

                      <div className="flex flex-col gap-1">
                        <label className="flex min-h-11 cursor-pointer items-start gap-3">
                          <Checkbox
                            className="mt-0.5"
                            aria-labelledby="consent-label"
                            checked={formik.values.consent}
                            onCheckedChange={(v) =>
                              void formik.setFieldValue("consent", v === true)
                            }
                            aria-invalid={err("consent") ? true : undefined}
                          />
                          <span id="consent-label">
                            {t("usability.setup.consent")}
                          </span>
                        </label>
                        {err("consent") ? (
                          <p className="text-sm font-medium text-destructive">
                            {err("consent")}
                          </p>
                        ) : null}
                      </div>

                      <Button
                        type="submit"
                        size="lg"
                        className="h-11 self-start max-sm:self-stretch"
                      >
                        {t("usability.setup.submit")}
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              )}
            </div>

            <aside className="flex flex-col gap-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    {t("usability.scenarios.normal.title")}
                  </CardTitle>
                  <CardDescription>
                    {t("usability.scenarios.normal.description")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ol className="flex flex-col gap-2 text-sm">
                    {tasksFor("normal").map((task) => (
                      <li key={task.id} className="flex gap-2">
                        <span className="font-mono font-semibold">
                          {task.id}
                        </span>
                        <span>
                          {t(
                            `usability.tasks.normal.${task.id}.title` as TranslationKey,
                          )}
                        </span>
                      </li>
                    ))}
                  </ol>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">
                    {t("usability.demo.title")}
                  </CardTitle>
                  <CardDescription>{t("usability.demo.hint")}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    size="lg"
                    className="h-11 w-full"
                    onClick={() => startDemo()}
                  >
                    <PlayIcon aria-hidden data-icon="inline-start" />
                    {t("usability.demo.play")}
                  </Button>
                </CardContent>
              </Card>
              <Link
                href="/test/results"
                className={cn(buttonVariants({ variant: "outline" }), "h-11")}
              >
                <TableIcon aria-hidden data-icon="inline-start" />
                {t("usability.results.link")}
              </Link>
            </aside>
          </div>
        </PageContainer>
      </main>
    </>
  );
}
