"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { BottomNav } from "@/components/shared/layout/bottom-nav";
import { InAppShell, PageHeadingLevel } from "@/components/shared/layout/heading-level";
import { AppSidebar } from "@/components/shared/layout/sidebar";
import { TopBar } from "@/components/shared/layout/top-bar";
import type { LayoutNavGroup, LayoutNavItem } from "@/components/shared/layout/types";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useT } from "@/lib/i18n/use-t";
import { navigationPath } from "@/lib/navigation";

/** 768–1023px: the sidebar starts collapsed to its icon rail. */
const TABLET_QUERY = "(min-width: 768px) and (max-width: 1023px)";

export interface AppShellProps {
  /** Sidebar sections. */
  navGroups: LayoutNavGroup[];
  /** Mobile bottom nav (up to four; "More" is added automatically). */
  bottomNavItems: LayoutNavItem[];
  /** Where the logo links to. */
  brandHref?: string;
  /** Sidebar footer slot, e.g. a role switcher. */
  sidebarFooter?: ReactNode;
  /** Short context under the brand on mobile, e.g. the role name. */
  contextLabel?: string;
  /** Right-hand top bar controls. */
  topBarActions?: ReactNode;
  children: ReactNode;
}

/**
 * Responsive app frame, mobile-first:
 * - Mobile (< 768px): TopBar + BottomNav; "More" opens the Sidebar as a sheet.
 * - Tablet (768–1023px): Sidebar collapsed to an icon rail, expandable.
 * - Desktop (≥ 1024px): full Sidebar with labels + TopBar.
 * Navigation is passed in, so each role gets its own. Horizontal gutters
 * come from PageContainer; pages should always render inside one.
 */
export function AppShell({
  navGroups,
  bottomNavItems,
  brandHref = "/",
  sidebarFooter,
  contextLabel,
  topBarActions,
  children,
}: AppShellProps) {
  const t = useT();
  const pathname = usePathname();
  const isTablet = useMediaQuery(TABLET_QUERY);
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [tabletOpen, setTabletOpen] = useState(false);

  const path = navigationPath(pathname);
  const current = navGroups.flatMap((g) => g.items).find((item) => item.href === path);

  return (
    <SidebarProvider
      open={isTablet ? tabletOpen : desktopOpen}
      onOpenChange={isTablet ? setTabletOpen : setDesktopOpen}
      className="min-h-[calc(100svh-var(--offline-offset))] [--bottom-nav-offset:calc(4rem+1px+env(safe-area-inset-bottom))] md:[--bottom-nav-offset:0px]"
    >
      <AppSidebar groups={navGroups} brandHref={brandHref} footer={sidebarFooter} />
      <SidebarInset>
        <TopBar
          title={current ? t(current.label) : undefined}
          brandHref={brandHref}
          contextLabel={contextLabel}
          actions={topBarActions}
        />
        <div
          id="main"
          tabIndex={-1}
          className="flex w-full min-w-0 flex-1 flex-col gap-4 bg-background py-4 text-foreground max-md:pb-[calc(var(--bottom-nav-offset)+var(--task-panel-h,0px)+4.5rem)] md:pb-[calc(var(--task-panel-h,0px)+4.5rem)] lg:gap-6 lg:pt-6 lg:pb-[calc(var(--task-panel-h,0px)+4.5rem)]"
        >
          {/* The TopBar holds the h1 when the page is a nav destination; otherwise the page title is the h1. */}
          <InAppShell value>
            <PageHeadingLevel value={current ? "h2" : "h1"}>{children}</PageHeadingLevel>
          </InAppShell>
        </div>
      </SidebarInset>
      <BottomNav items={bottomNavItems} />
    </SidebarProvider>
  );
}
