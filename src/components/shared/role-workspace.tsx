"use client";

import type { ReactNode } from "react";
import { DemoClock } from "@/components/shared/demo-clock";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { AppShell } from "@/components/shared/layout";
import { NotificationsButton } from "@/components/shared/notifications-button";
import { RoleSwitcher } from "@/components/shared/role-switcher";
import { SettingsButton } from "@/components/shared/settings-button";
import { useT } from "@/lib/i18n/use-t";
import {
  DASHBOARD_BY_ROLE,
  ROLE_LABELS,
  getMobileTabs,
  getNavGroupsForRole,
  type Role,
} from "@/lib/navigation";

/**
 * Wires one role's navigation and top-bar controls into the generic AppShell.
 * Lives on the client because nav items carry icon components, which can't
 * cross the server → client boundary as props.
 */
export function RoleWorkspace({ role, children }: { role: Role; children: ReactNode }) {
  const t = useT();

  return (
    <AppShell
      navGroups={getNavGroupsForRole(role)}
      bottomNavItems={getMobileTabs(role)}
      brandHref={DASHBOARD_BY_ROLE[role]}
      contextLabel={t(ROLE_LABELS[role])}
      topBarActions={
        <>
          <LanguageSwitcher />
          <NotificationsButton />
          <SettingsButton />
        </>
      }
      sidebarFooter={<RoleSwitcher role={role} />}
    >
      {children}
      <DemoClock />
    </AppShell>
  );
}
