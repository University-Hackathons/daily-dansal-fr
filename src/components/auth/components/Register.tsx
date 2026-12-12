"use client";

import { useRouter } from "next/navigation";
import { useFormik } from "formik";
import { toast } from "sonner";
import { toFormikValidate } from "zod-formik-adapter";
import { FormField } from "@/components/auth/form-field";
import { PasswordInput } from "@/components/auth/password-input";
import { RolePicker } from "@/components/auth/role-picker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useT } from "@/lib/i18n/use-t";
import type { TranslationKey } from "@/lib/i18n/types";
import { DASHBOARD_BY_ROLE, type Role } from "@/lib/navigation";
import { useSession } from "@/lib/store/session";
import { normalisePhone, registerSchema, type RegisterValues } from "@/lib/validation/auth";

interface RegisterProps {
  onSwitchToLogin: () => void;
}

type TextField = "name" | "phone" | "email";

/**
 * Demo registration for donors, volunteers and Dansal Point hosts. Recipients
 * never register (CLAUDE.md rule 6). Validates in the browser, keeps name,
 * phone and role on this device (never the password or email) and opens the
 * chosen workspace. No API call.
 */
export function Register({ onSwitchToLogin }: RegisterProps) {
  const t = useT();
  const router = useRouter();
  const signIn = useSession((s) => s.signIn);

  const formik = useFormik<RegisterValues>({
    initialValues: { name: "", phone: "", email: "", password: "", role: "" as Role },
    validate: toFormikValidate(registerSchema),
    onSubmit: (values) => {
      const role = values.role as Role;
      signIn({ name: values.name.trim(), phone: normalisePhone(values.phone), role });
      toast.success(t("auth.register.success"));
      router.push(DASHBOARD_BY_ROLE[role]);
    },
  });

  const errorFor = (key: keyof RegisterValues) =>
    formik.touched[key] && formik.errors[key] ? t(formik.errors[key] as TranslationKey) : undefined;

  const textField = (
    key: TextField,
    label: TranslationKey,
    props: { type: string; autoComplete: string; inputMode?: "tel" | "email"; placeholder?: string; hint?: string },
  ) => (
    <FormField id={`register-${key}`} label={t(label)} error={errorFor(key)} hint={props.hint}>
      {(describedBy) => (
        <Input
          id={`register-${key}`}
          type={props.type}
          inputMode={props.inputMode}
          autoComplete={props.autoComplete}
          placeholder={props.placeholder}
          aria-invalid={!!errorFor(key)}
          aria-describedby={describedBy}
          {...formik.getFieldProps(key)}
        />
      )}
    </FormField>
  );

  return (
    <Card className="w-full">
      <CardHeader className="gap-1">
        <CardTitle className="text-2xl font-bold sm:text-3xl">
          <h1>{t("auth.register.title")}</h1>
        </CardTitle>
        <CardDescription>{t("auth.register.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={formik.handleSubmit} noValidate className="grid gap-5">
          {textField("name", "auth.fields.name", { type: "text", autoComplete: "name" })}
          {textField("phone", "auth.fields.phone", {
            type: "tel",
            inputMode: "tel",
            autoComplete: "tel",
            placeholder: t("auth.fields.phonePlaceholder"),
          })}
          {textField("email", "auth.fields.emailOptional", {
            type: "email",
            inputMode: "email",
            autoComplete: "email",
          })}

          <FormField
            id="register-password"
            label={t("auth.fields.password")}
            error={errorFor("password")}
            hint={t("auth.fields.passwordHint")}
          >
            {(describedBy) => (
              <PasswordInput
                id="register-password"
                autoComplete="new-password"
                aria-invalid={!!errorFor("password")}
                aria-describedby={describedBy}
                {...formik.getFieldProps("password")}
              />
            )}
          </FormField>

          <div className="grid gap-1.5">
            <p id="register-role-label" className="text-sm font-medium">
              {t("auth.fields.roleRegister")}
            </p>
            <RolePicker
              id="register-role"
              labelledBy="register-role-label"
              value={formik.values.role as Role | ""}
              onChange={(role) => void formik.setFieldValue("role", role)}
              onBlur={() => void formik.setFieldTouched("role", true)}
              invalid={!!errorFor("role")}
              describedBy={errorFor("role") ? "register-role-error" : undefined}
            />
            {errorFor("role") ? (
              <p id="register-role-error" className="text-sm font-medium text-destructive">
                {errorFor("role")}
              </p>
            ) : null}
          </div>

          <Button type="submit" size="lg" disabled={formik.isSubmitting} className="w-full">
            {t("auth.register.submit")}
          </Button>
          <p className="text-center text-sm text-muted-foreground">{t("auth.demoNotice")}</p>
        </form>
      </CardContent>
      <CardFooter className="flex-wrap justify-center gap-1 text-sm text-muted-foreground">
        {t("auth.register.haveAccount")}
        <Button variant="link" type="button" onClick={onSwitchToLogin} className="px-1">
          {t("auth.register.switch")}
        </Button>
      </CardFooter>
    </Card>
  );
}
