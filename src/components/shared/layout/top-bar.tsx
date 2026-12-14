"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { PanelLeftIcon } from "lucide-react";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { BrandMark } from "@/components/shared/layout/brand-mark";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";
import { useT } from "@/lib/i18n/use-t";

export interface TopBarProps {
  /** Current page title, shown from `md` up (mobile shows the brand instead). */
  title?: string;
  /** Where the mobile brand links to. */
  brandHref?: string;
  /** Mobile only: short context under the brand, e.g. the role name. */
  contextLabel?: string;
  /** Right-hand controls. Defaults to the language switcher and theme toggle. */
  actions?: ReactNode;
}

/**
 * Sticky top bar inside AppShell, below the offline banner when it shows.
 * Tablet/desktop: sidebar toggle + page title. Mobile: brand (+ context,
 * e.g. the role) + controls.
 */
export function TopBar({ title, brandHref = "/", contextLabel, actions }: TopBarProps) {
  const t = useT();
  const { toggleSidebar } = useSidebar();

  return (
    <header
      data-slot="top-bar"
      className="sticky top-(--offline-offset) z-20 flex h-14 shrink-0 items-center border-b border-sidebar-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80 md:h-16"
    >
      <div className="flex w-full min-w-0 items-center gap-2 px-4 lg:px-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          aria-label={t("workspace.toggleSidebar")}
          title={t("workspace.toggleSidebar")}
          className="-ml-2 max-md:hidden"
        >
          <PanelLeftIcon aria-hidden />
        </Button>
        <Link
          href={brandHref}
          className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg whitespace-nowrap text-foreground no-underline md:hidden"
        >
          <BrandMark />
          <span className="grid min-w-0 leading-tight">
            <span className="truncate text-sm font-bold">{t("common.appName")}</span>
            {contextLabel ? (
              <span className="truncate text-xs text-muted-foreground">{contextLabel}</span>
            ) : null}
          </span>
        </Link>
        {title ? (
          <h1 className="min-w-0 truncate text-lg font-semibold max-md:sr-only">{title}</h1>
        ) : null}
        <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2">
          {actions ?? (
            <>
              <LanguageSwitcher />
              <ThemeToggle />
            </>
          )}
        </div>
      </div>
    </header>
  );
}
