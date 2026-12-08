"use client";

import { useRouter } from "next/navigation";
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  InfoIcon,
  LogOutIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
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
import { useSettingsPanel } from "@/lib/store/settings-panel";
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
 * Menu items shared by both role switchers: the three roles, settings, about
 * and (with a demo account) sign out. Switching role only navigates, so every
 * store (listings, settings, session) is kept.
 */
function RoleMenuItems({ role }: { role: Role }) {
  const t = useT();
  const router = useRouter();
  const { setOpenMobile } = useSidebar();
  const openSettings = useSettingsPanel((s) => s.setOpen);
  const signedIn = useSession((s) => s.account !== null);
  const signOut = useSession((s) => s.signOut);

  const go = (href: string) => {
    setOpenMobile(false);
    router.push(href);
  };

  return (
    <>
      <DropdownMenuGroup>
        <DropdownMenuLabel>{t("workspace.switchRole")}</DropdownMenuLabel>
        {ROLES.map((r) => {
          const Icon = ROLE_ICONS[r];
          const current = r === role;
          return (
            <DropdownMenuItem
              key={r}
              aria-current={current ? "true" : undefined}
              onClick={() => (current ? setOpenMobile(false) : go(DASHBOARD_BY_ROLE[r]))}
            >
              <Icon aria-hidden className="size-5" />
              <span className="grid flex-1 leading-tight">
                <span className="font-medium">{t(ROLE_LABELS[r])}</span>
                <span className="text-sm text-muted-foreground">{t(ROLE_PERSONAS[r].name)}</span>
              </span>
              {current ? <CheckIcon aria-hidden className="size-4" /> : null}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuGroup>
      <DropdownMenuSeparator />
      <DropdownMenuGroup>
        <DropdownMenuItem
          onClick={() => {
            setOpenMobile(false);
            openSettings(true);
          }}
        >
          <SlidersHorizontalIcon aria-hidden className="size-5" />
          {t("settings.title")}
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
    </>
  );
}

/** Tablet/desktop: role switcher dropdown in the top bar, showing the role name. */
export function TopBarRoleSwitcher({ role }: { role: Role }) {
  const t = useT();
  const Icon = ROLE_ICONS[role];
  const roleLabel = t(ROLE_LABELS[role]);
  const name = t(ROLE_PERSONAS[role].name);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            className="max-md:hidden"
            aria-label={`${t("workspace.switchRole")}: ${roleLabel}, ${name}`}
          />
        }
      >
        <Icon aria-hidden data-icon="inline-start" />
        <span className="max-w-40 truncate">{roleLabel}</span>
        <ChevronDownIcon aria-hidden data-icon="inline-end" className="text-muted-foreground" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="min-w-64">
        <RoleMenuItems role={role} />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/**
 * Mobile: the same menu at the foot of the "More" sheet. Renders nothing on
 * tablet/desktop, where the top bar has the switcher.
 */
export function RoleSwitcher({ role }: { role: Role }) {
  const t = useT();
  const { isMobile } = useSidebar();
  const name = t(ROLE_PERSONAS[role].name);
  const roleLabel = t(ROLE_LABELS[role]);

  if (!isMobile) return null;

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                aria-label={`${t("workspace.switchRole")}: ${name}, ${roleLabel}`}
              />
            }
          >
            <Avatar>
              <AvatarFallback className="bg-primary/15 font-semibold text-foreground">
                {initials(name)}
              </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              <span className="truncate font-medium">{name}</span>
              <span className="truncate text-xs text-muted-foreground">{roleLabel}</span>
            </div>
            <ChevronsUpDownIcon aria-hidden className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-(--anchor-width) min-w-64 rounded-lg" side="top" align="end" sideOffset={4}>
            <RoleMenuItems role={role} />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
