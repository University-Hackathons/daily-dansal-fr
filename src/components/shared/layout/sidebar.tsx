"use client";

import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "@/components/shared/layout/brand-mark";
import type { LayoutNavGroup } from "@/components/shared/layout/types";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useT } from "@/lib/i18n/use-t";
import { isNavItemActive } from "@/lib/navigation";

export interface AppSidebarProps extends Omit<ComponentProps<typeof Sidebar>, "children"> {
  groups: LayoutNavGroup[];
  /** Where the logo links to. */
  brandHref?: string;
  /** Bottom slot, e.g. the role switcher. */
  footer?: ReactNode;
}

/**
 * The app's navigation sidebar (shadcn Sidebar, `collapsible="icon"`).
 * Desktop: full width with labels. Tablet: collapses to a 44px icon rail with
 * tooltips. Mobile: opens as a sheet from the bottom nav's "More" button.
 */
export function AppSidebar({ groups, brandHref = "/", footer, ...props }: AppSidebarProps) {
  const t = useT();
  const pathname = usePathname();
  const { isMobile, setOpenMobile } = useSidebar();
  const closeOnMobile = () => {
    if (isMobile) setOpenMobile(false);
  };

  return (
    <Sidebar collapsible="icon" role="navigation" aria-label={t("workspace.mainNav")} {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              size="lg"
              tooltip={t("workspace.backToLanding")}
              className="group-data-[collapsible=icon]:p-1.5!"
              render={<Link href={brandHref} onClick={closeOnMobile} />}
            >
              <BrandMark className="group-data-[collapsible=icon]:mx-auto" />
              <span className="truncate text-lg font-bold text-sidebar-foreground group-data-[collapsible=icon]:hidden">
                {t("common.appName")}
              </span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        {groups.map((group) => (
          <SidebarGroup key={group.id}>
            <SidebarGroupLabel>{t(group.label)}</SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => {
                const active = isNavItemActive(pathname, item.href, item.exact);
                const label = t(item.label);
                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={active}
                      aria-current={active ? "page" : undefined}
                      tooltip={label}
                      render={<Link href={item.href} onClick={closeOnMobile} />}
                    >
                      <item.icon aria-hidden />
                      <span>{label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {footer ? <SidebarFooter>{footer}</SidebarFooter> : null}
    </Sidebar>
  );
}
