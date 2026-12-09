"use client";

import Link from "next/link";
import { ArrowLeftIcon, MessageSquareTextIcon } from "lucide-react";
import { DemoClock } from "@/components/shared/demo-clock";
import { EmptyState } from "@/components/shared/empty-state";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { PageContainer } from "@/components/shared/layout";
import { SettingsButton } from "@/components/shared/settings-button";
import { buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/**
 * Recipient side: the SMS a shared basic phone receives, shown as a plain
 * inbox page (never a phone mock-up). No account, no name (CLAUDE.md rule 6).
 */
export function SmsPlaceholder() {
  const t = useT();

  return (
    <>
      <header className="border-b border-border">
        <div className="mx-auto flex h-14 w-full max-w-3xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
          <Link href="/" className={cn(buttonVariants({ variant: "ghost" }), "-ml-2 gap-2 px-2")}>
            <ArrowLeftIcon aria-hidden />
            {t("sms.backHome")}
          </Link>
          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageSwitcher />
            <SettingsButton />
          </div>
        </div>
      </header>
      <main id="main" className="flex flex-1 py-8 lg:py-12">
        <PageContainer width="narrow" title={t("sms.title")} description={t("sms.description")}>
          <EmptyState
            icon={MessageSquareTextIcon}
            title={t("common.comingSoon")}
            description={t("sms.placeholderBody")}
          />
        </PageContainer>
      </main>
      <DemoClock />
    </>
  );
}
