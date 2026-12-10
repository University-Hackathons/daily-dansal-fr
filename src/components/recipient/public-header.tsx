"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { SettingsButton } from "@/components/shared/settings-button";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/**
 * Top bar for the public, no-login pages (/sms, /points): back home,
 * language and display settings. No account, no role menu.
 */
export function PublicHeader() {
  const t = useT();
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "-ms-2 h-11 gap-2 px-2")}>
          <ArrowLeftIcon aria-hidden />
          {t("sms.backHome")}
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitcher />
          <SettingsButton />
        </div>
      </div>
    </header>
  );
}
