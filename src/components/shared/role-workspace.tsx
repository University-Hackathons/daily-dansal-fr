"use client";

import type { ReactNode } from "react";
import { AppShell } from "@/components/shared/layout";
import { RoleSwitcher } from "@/components/shared/role-switcher";
import { DASHBOARD_BY_ROLE, getMobileTabs, getNavGroupsForRole, type Role } from "@/lib/navigation";

/**
 * Wires one role's navigation into the generic AppShell. Lives on the client
 * because nav items carry icon components, which can't cross the server →
 * client boundary as props.
 */
export function RoleWorkspace({ role, children }: { role: Role; children: ReactNode }) {
  return (
    <AppShell
      navGroups={getNavGroupsForRole(role)}
      bottomNavItems={getMobileTabs(role)}
      brandHref={DASHBOARD_BY_ROLE[role]}
      sidebarFooter={<RoleSwitcher role={role} />}
    >
      {children}
    </AppShell>
  );
}
