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
import { loginSchema, normalisePhone, type LoginValues } from "@/lib/validation/auth";

interface LoginProps {
  onSwitchToSignup: () => void;
}

/**
 * Demo sign-in. Validates in the browser, remembers the phone + chosen role
 * on this device (never the password) and opens that role's workspace.
 * No API call: this is a frontend-only prototype.
 */
export function Login({ onSwitchToSignup }: LoginProps) {
  const t = useT();
  const router = useRouter();
  const signIn = useSession((s) => s.signIn);

  const formik = useFormik<LoginValues>({
    initialValues: { phone: "", password: "", role: "" as Role },
    validate: toFormikValidate(loginSchema),
    onSubmit: (values) => {
      const role = values.role as Role;
      signIn({ phone: normalisePhone(values.phone), role });
      toast.success(t("auth.login.success"));
      router.push(DASHBOARD_BY_ROLE[role]);
    },
  });

  const errorFor = (key: keyof LoginValues) =>
    formik.touched[key] && formik.errors[key] ? t(formik.errors[key] as TranslationKey) : undefined;

  return (
    <Card className="w-full">
      <CardHeader className="gap-1">
        <CardTitle className="text-2xl font-bold sm:text-3xl">
          <h1>{t("auth.login.title")}</h1>
        </CardTitle>
        <CardDescription>{t("auth.login.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={formik.handleSubmit} noValidate className="grid gap-5">
          <FormField id="login-phone" label={t("auth.fields.phone")} error={errorFor("phone")}>
            {(describedBy) => (
              <Input
                id="login-phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder={t("auth.fields.phonePlaceholder")}
                aria-invalid={!!errorFor("phone")}
                aria-describedby={describedBy}
                {...formik.getFieldProps("phone")}
              />
            )}
          </FormField>

          <FormField id="login-password" label={t("auth.fields.password")} error={errorFor("password")}>
            {(describedBy) => (
              <PasswordInput
                id="login-password"
                autoComplete="current-password"
                aria-invalid={!!errorFor("password")}
                aria-describedby={describedBy}
                {...formik.getFieldProps("password")}
              />
            )}
          </FormField>

          <div className="grid gap-1.5">
            <p id="login-role-label" className="text-sm font-medium">
              {t("auth.fields.roleSignIn")}
            </p>
            <RolePicker
              id="login-role"
              labelledBy="login-role-label"
              value={formik.values.role as Role | ""}
              onChange={(role) => void formik.setFieldValue("role", role)}
              onBlur={() => void formik.setFieldTouched("role", true)}
              invalid={!!errorFor("role")}
              describedBy={errorFor("role") ? "login-role-error" : undefined}
            />
            {errorFor("role") ? (
              <p id="login-role-error" className="text-sm font-medium text-destructive">
                {errorFor("role")}
              </p>
            ) : null}
          </div>

          <Button type="submit" size="lg" disabled={formik.isSubmitting} className="w-full">
            {t("auth.login.submit")}
          </Button>
          <p className="text-center text-sm text-muted-foreground">{t("auth.demoNotice")}</p>
        </form>
      </CardContent>
      <CardFooter className="flex-wrap justify-center gap-1 text-sm text-muted-foreground">
        {t("auth.login.noAccount")}
        <Button variant="link" type="button" onClick={onSwitchToSignup} className="px-1">
          {t("auth.login.switch")}
        </Button>
      </CardFooter>
    </Card>
  );
}
