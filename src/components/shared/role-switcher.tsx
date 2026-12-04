"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckIcon, ChevronsUpDownIcon, InfoIcon, LogOutIcon, SlidersHorizontalIcon } from "lucide-react";
import { toast } from "sonner";
import { DisplaySettings } from "@/components/shared/display-settings";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";
import { useT } from "@/lib/i18n/use-t";
import { useSession } from "@/lib/store/session";
import {
  DASHBOARD_BY_ROLE,
  ROLE_ICONS,
  ROLE_LABELS,
  ROLE_PERSONAS,
  ROLES,
  type Role,
} from "@/lib/navigation";

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter((part) => /^\p{L}/u.test(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

/**
 * Sidebar footer menu: who you're viewing as, a role switcher (no login,
 * CLAUDE.md rule 1), display settings, and a link back to the landing page.
 * Must render inside the AppShell sidebar.
 */
export function RoleSwitcher({ role }: { role: Role }) {
  const t = useT();
  const router = useRouter();
  const { isMobile, setOpenMobile } = useSidebar();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const signedIn = useSession((s) => s.account !== null);
  const signOut = useSession((s) => s.signOut);
  const name = t(ROLE_PERSONAS[role].name);
  const roleLabel = t(ROLE_LABELS[role]);

  const go = (href: string) => {
    setOpenMobile(false);
    router.push(href);
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                className="group-data-[collapsible=icon]:p-1.5!"
                tooltip={t("workspace.switchRole")}
                aria-label={`${t("workspace.switchRole")}: ${name}, ${roleLabel}`}
              />
            }
          >
            <Avatar className="group-data-[collapsible=icon]:mx-auto">
              <AvatarFallback className="bg-primary/15 font-semibold text-foreground">
                {initials(name)}
              </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate font-medium">{name}</span>
              <span className="truncate text-xs text-muted-foreground">{roleLabel}</span>
            </div>
            <ChevronsUpDownIcon aria-hidden className="ml-auto size-4 group-data-[collapsible=icon]:hidden" />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-(--anchor-width) min-w-64 rounded-lg"
            side={isMobile ? "top" : "right"}
            align="end"
            sideOffset={4}
          >
            <DropdownMenuGroup>
              <DropdownMenuLabel>{t("workspace.switchRole")}</DropdownMenuLabel>
              {ROLES.map((r) => {
                const Icon = ROLE_ICONS[r];
                const current = r === role;
                return (
                  <DropdownMenuItem
                    key={r}
                    aria-current={current ? "true" : undefined}
                    onClick={() => go(DASHBOARD_BY_ROLE[r])}
                  >
                    <Icon aria-hidden className="size-5" />
                    <span className="grid flex-1 leading-tight">
                      <span className="font-medium">{t(ROLE_LABELS[r])}</span>
                      <span className="text-sm text-muted-foreground">
                        {t(ROLE_PERSONAS[r].name)}
                      </span>
                    </span>
                    {current ? <CheckIcon aria-hidden className="size-4" /> : null}
                  </DropdownMenuItem>
                );
              })}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => setSettingsOpen(true)}>
                <SlidersHorizontalIcon aria-hidden className="size-5" />
                {t("workspace.displaySettings")}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => go("/")}>
                <InfoIcon aria-hidden className="size-5" />
                {t("workspace.backToLanding")}
              </DropdownMenuItem>
              {signedIn ? (
                <DropdownMenuItem
                  onClick={() => {
                    signOut();
                    toast.success(t("workspace.signedOut"));
                    go("/");
                  }}
                >
                  <LogOutIcon aria-hidden className="size-5" />
                  {t("workspace.signOut")}
                </DropdownMenuItem>
              ) : null}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
        <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="text-lg">{t("workspace.displaySettings")}</DialogTitle>
              <DialogDescription>{t("workspace.displaySettingsDescription")}</DialogDescription>
            </DialogHeader>
            <DisplaySettings />
          </DialogContent>
        </Dialog>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
