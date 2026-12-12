"use client";

import { useRouter } from "next/navigation";
import {
  CheckIcon,
  ChevronsUpDownIcon,
  InfoIcon,
  LogOutIcon,
  MessageSquareTextIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import { SMS_INBOX_HREF } from "@/components/landing/sections";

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
        {/* Recipients never get a workspace or an account: this opens the SMS page. */}
        <DropdownMenuItem onClick={() => go(SMS_INBOX_HREF)}>
          <MessageSquareTextIcon aria-hidden className="size-5" />
          <span className="grid flex-1 leading-tight">
            <span className="font-medium">{t("roles.recipient")}</span>
            <span className="text-sm text-muted-foreground">{t("roles.personas.recipient")}</span>
          </span>
        </DropdownMenuItem>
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

/**
 * Signed-in user + role menu at the foot of the sidebar, at every width:
 * the "More" sheet on mobile, the full sidebar on desktop and the icon rail
 * (avatar only) on tablet.
 */
export function RoleSwitcher({ role }: { role: Role }) {
  const t = useT();
  const { isMobile } = useSidebar();
  const name = t(ROLE_PERSONAS[role].name);
  const roleLabel = t(ROLE_LABELS[role]);

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton size="lg" />
            }
          >
            <Avatar aria-hidden>
              <AvatarFallback className="bg-primary/15 font-semibold text-foreground">
                {initials(name)}
              </AvatarFallback>
            </Avatar>
            <div className="grid flex-1 text-left text-sm leading-tight">
              {/* Visible text stays inside the accessible name (WCAG 2.5.3). */}
              <span className="sr-only">{t("workspace.switchRole")}: </span>
              <span className="truncate font-medium">{name}</span>
              <span className="truncate text-xs text-muted-foreground">{roleLabel}</span>
            </div>
            <ChevronsUpDownIcon aria-hidden className="ml-auto size-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-(--anchor-width) min-w-64 rounded-lg" side={isMobile ? "top" : "right"} align="end" sideOffset={4}>
            <RoleMenuItems role={role} />
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
