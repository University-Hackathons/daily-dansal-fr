import type { Metadata } from "next";
import { AuthContainer } from "@/components/auth/components/AuthContainer";
import { translate } from "@/lib/i18n";

export const metadata: Metadata = {
  title: `${translate("en", "auth.register.title")} · Daily Dansal`,
};

/** Demo registration (frontend only, no API). */
export default function RegisterPage() {
  return <AuthContainer initialMode="register" />;
}
