import {
  ClipboardListIcon,
  HandHeartIcon,
  HouseIcon,
  PackageOpenIcon,
  PlusIcon,
  QrCodeIcon,
  RouteIcon,
  ScooterIcon,
  SoupIcon,
  StoreIcon,
  TrophyIcon,
  TruckIcon,
  UtensilsIcon,
  type LucideIcon,
} from "lucide-react";
import type { TranslationKey } from "@/lib/i18n/types";

/**
 * Workspace navigation for the three app roles. There is no login (CLAUDE.md
 * rule 1): the role is the first URL segment (/donor, /volunteer, /host), so
 * every screen can be deep-linked and the role switcher just navigates.
 * Recipients never get a workspace: they use SMS (/sms).
 */

export const ROLES = ["donor", "volunteer", "host"] as const;
export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, TranslationKey> = {
  donor: "roles.donor",
  volunteer: "roles.volunteer",
  host: "roles.host",
};

/** Fictional persona shown for each role (name + organisation/route). */
export const ROLE_PERSONAS: Record<Role, { name: TranslationKey; detail: TranslationKey }> = {
  donor: { name: "roles.personas.donor", detail: "roles.personas.donorOrg" },
  volunteer: { name: "roles.personas.volunteer", detail: "roles.personas.volunteerOrg" },
  host: { name: "roles.personas.host", detail: "roles.personas.hostOrg" },
};

export const ROLE_ICONS: Record<Role, LucideIcon> = {
  donor: StoreIcon,
  volunteer: ScooterIcon,
  host: HandHeartIcon,
};

export const DASHBOARD_BY_ROLE: Record<Role, string> = {
  donor: "/donor",
  volunteer: "/volunteer",
  host: "/host",
};

export type NavGroupId = "overview" | "food" | "missions" | "point" | "impact";

export interface NavItem {
  id: string;
  label: TranslationKey;
  href: string;
  group: NavGroupId;
  roles: Role[];
  icon: LucideIcon;
  /** Only active on an exact path match (dashboards). */
  exact?: boolean;
}

export interface NavGroup {
  id: NavGroupId;
  label: TranslationKey;
  items: NavItem[];
}

const NAV_GROUPS: { id: NavGroupId; label: TranslationKey }[] = [
  { id: "overview", label: "workspace.groups.overview" },
  { id: "food", label: "workspace.groups.food" },
  { id: "missions", label: "workspace.groups.missions" },
  { id: "point", label: "workspace.groups.point" },
  { id: "impact", label: "workspace.groups.impact" },
];

export const NAV_ITEMS: NavItem[] = [
  // Donor
  { id: "donorDashboard", label: "workspace.nav.dashboard", href: "/donor", group: "overview", roles: ["donor"], icon: HouseIcon, exact: true },
  { id: "listFood", label: "workspace.nav.listFood", href: "/donor/new", group: "food", roles: ["donor"], icon: PlusIcon },
  { id: "myListings", label: "workspace.nav.myListings", href: "/donor/listings", group: "food", roles: ["donor"], icon: ClipboardListIcon },
  { id: "donorImpact", label: "workspace.nav.impact", href: "/donor/impact", group: "impact", roles: ["donor"], icon: UtensilsIcon },
  // Volunteer
  { id: "volunteerDashboard", label: "workspace.nav.dashboard", href: "/volunteer", group: "overview", roles: ["volunteer"], icon: HouseIcon, exact: true },
  { id: "missions", label: "workspace.nav.missions", href: "/volunteer/missions", group: "missions", roles: ["volunteer"], icon: TruckIcon },
  { id: "myRoute", label: "workspace.nav.myRoute", href: "/volunteer/route", group: "missions", roles: ["volunteer"], icon: RouteIcon },
  { id: "rewards", label: "workspace.nav.rewards", href: "/volunteer/rewards", group: "impact", roles: ["volunteer"], icon: TrophyIcon },
  // Dansal Point host
  { id: "hostDashboard", label: "workspace.nav.dashboard", href: "/host", group: "overview", roles: ["host"], icon: HouseIcon, exact: true },
  { id: "incoming", label: "workspace.nav.incoming", href: "/host/incoming", group: "point", roles: ["host"], icon: PackageOpenIcon },
  { id: "checkIn", label: "workspace.nav.checkIn", href: "/host/check-in", group: "point", roles: ["host"], icon: QrCodeIcon },
  { id: "mealsServed", label: "workspace.nav.mealsServed", href: "/host/impact", group: "impact", roles: ["host"], icon: SoupIcon },
];

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

/** Normalise a pathname: no trailing slash, "/" for empty. */
export function navigationPath(pathname: string): string {
  return pathname.replace(/\/$/, "") || "/";
}

/** The workspace role a path belongs to, e.g. "/volunteer/route" → "volunteer". */
export function roleFromPath(pathname: string): Role | null {
  const first = navigationPath(pathname).split("/")[1];
  return isRole(first) ? first : null;
}

export function isNavItemActive(pathname: string, href: string, exact = false): boolean {
  const path = navigationPath(pathname);
  return path === href || (!exact && path.startsWith(`${href}/`));
}

export function getNavItemsForRole(role: Role | null | undefined): NavItem[] {
  return role ? NAV_ITEMS.filter((item) => item.roles.includes(role)) : [];
}

export function getNavGroupsForRole(role: Role | null | undefined): NavGroup[] {
  const items = getNavItemsForRole(role);
  return NAV_GROUPS.map((group) => ({
    ...group,
    items: items.filter((item) => item.group === group.id),
  })).filter((group) => group.items.length > 0);
}

/** The nav item for an exact path, used for page titles. */
export function findNavItem(pathname: string): NavItem | undefined {
  const path = navigationPath(pathname);
  return NAV_ITEMS.find((item) => item.href === path);
}

/* ───────────── Mobile bottom tabs ───────────── */

export interface MobileTab {
  id: string;
  label: TranslationKey;
  href: string;
  exact: boolean;
  icon: LucideIcon;
}

function tab(id: string, label: TranslationKey, href: string, exact = false): MobileTab {
  const item = NAV_ITEMS.find((i) => i.id === id);
  if (!item) throw new Error(`Unknown nav item: ${id}`);
  return { id, label, href, exact, icon: item.icon };
}

/**
 * Four tabs per role. The bottom bar adds a fifth "More" button that opens the
 * full sidebar (role switcher, display settings, remaining pages).
 */
const MOBILE_TABS: Record<Role, MobileTab[]> = {
  donor: [
    tab("donorDashboard", "workspace.tabs.home", "/donor", true),
    tab("listFood", "workspace.tabs.list", "/donor/new"),
    tab("myListings", "workspace.tabs.listings", "/donor/listings"),
    tab("donorImpact", "workspace.tabs.impact", "/donor/impact"),
  ],
  volunteer: [
    tab("volunteerDashboard", "workspace.tabs.home", "/volunteer", true),
    tab("missions", "workspace.tabs.missions", "/volunteer/missions"),
    tab("myRoute", "workspace.tabs.route", "/volunteer/route"),
    tab("rewards", "workspace.tabs.impact", "/volunteer/rewards"),
  ],
  host: [
    tab("hostDashboard", "workspace.tabs.home", "/host", true),
    tab("incoming", "workspace.tabs.incoming", "/host/incoming"),
    tab("checkIn", "workspace.tabs.checkIn", "/host/check-in"),
    tab("mealsServed", "workspace.tabs.impact", "/host/impact"),
  ],
};

export function getMobileTabs(role: Role | null): MobileTab[] {
  return role ? MOBILE_TABS[role] : [];
}
