import {
  BikeIcon,
  ClipboardListIcon,
  HandHeartIcon,
  HistoryIcon,
  HouseIcon,
  MapIcon,
  MegaphoneIcon,
  MoonStarIcon,
  PlusIcon,
  RepeatIcon,
  ScooterIcon,
  SparklesIcon,
  StoreIcon,
  UserRoundIcon,
  type LucideIcon,
} from "lucide-react";
import type { TranslationKey } from "@/lib/i18n/types";

/**
 * Workspace navigation for the three app roles. Workspaces are never gated
 * behind sign-in (CLAUDE.md rule 1): the role is the first URL segment (/donor, /volunteer, /host), so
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

export interface NavItem {
  id: string;
  label: TranslationKey;
  href: string;
  role: Role;
  icon: LucideIcon;
  /** Only active on an exact path match (the role's home page). */
  exact?: boolean;
  /** false: sidebar only. On phones it sits behind "More" (the bottom nav holds four tabs). */
  mobileTab?: false;
}

export interface NavGroup {
  id: Role;
  label: TranslationKey;
  items: NavItem[];
}

/** Every workspace page. Each role's list is also its mobile bottom nav (minus `mobileTab: false`). */
export const NAV_ITEMS: NavItem[] = [
  // Donor
  { id: "donorHome", label: "workspace.nav.home", href: "/donor", role: "donor", icon: HouseIcon, exact: true },
  { id: "newListing", label: "workspace.nav.newListing", href: "/donor/new", role: "donor", icon: PlusIcon },
  { id: "records", label: "workspace.nav.records", href: "/donor/records", role: "donor", icon: ClipboardListIcon },
  { id: "donorImpact", label: "workspace.nav.impact", href: "/donor/impact", role: "donor", icon: SparklesIcon },
  { id: "donorProfile", label: "workspace.nav.profile", href: "/donor/profile", role: "donor", icon: UserRoundIcon, mobileTab: false },
  // Volunteer
  { id: "missions", label: "workspace.nav.missions", href: "/volunteer", role: "volunteer", icon: MapIcon, exact: true },
  { id: "active", label: "workspace.nav.active", href: "/volunteer/active", role: "volunteer", icon: BikeIcon },
  { id: "adopted", label: "workspace.nav.adopted", href: "/volunteer/adopted", role: "volunteer", icon: RepeatIcon },
  { id: "volunteerProfile", label: "workspace.nav.profile", href: "/volunteer/profile", role: "volunteer", icon: UserRoundIcon },
  // Dansal Point host
  { id: "tonight", label: "workspace.nav.tonight", href: "/host", role: "host", icon: MoonStarIcon, exact: true },
  { id: "broadcast", label: "workspace.nav.broadcast", href: "/host/broadcast", role: "host", icon: MegaphoneIcon },
  { id: "history", label: "workspace.nav.history", href: "/host/history", role: "host", icon: HistoryIcon },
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
  return role ? NAV_ITEMS.filter((item) => item.role === role) : [];
}

/** Sidebar sections: one per role, titled with the role name. */
export function getNavGroupsForRole(role: Role | null | undefined): NavGroup[] {
  return role ? [{ id: role, label: ROLE_LABELS[role], items: getNavItemsForRole(role) }] : [];
}

/** The nav item for an exact path, used for page titles. */
export function findNavItem(pathname: string): NavItem | undefined {
  const path = navigationPath(pathname);
  return NAV_ITEMS.find((item) => item.href === path);
}

/**
 * Mobile bottom nav: the role's own pages (3–4). The bar adds a "More" button
 * that opens the menu sheet (role switcher, settings, about).
 */
export function getMobileTabs(role: Role | null): NavItem[] {
  return getNavItemsForRole(role).filter((item) => item.mobileTab !== false);
}
