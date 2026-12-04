import type { Metadata } from "next";
import { AuthContainer } from "@/components/auth/components/AuthContainer";
import { translate } from "@/lib/i18n";

export const metadata: Metadata = {
  title: `${translate("en", "auth.login.title")} · Daily Dansal`,
};

/** Demo sign-in (frontend only, no API). Register lives at /auth/register. */
export default function SignInPage() {
  return <AuthContainer initialMode="login" />;
}
