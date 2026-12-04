import type { LucideIcon } from "lucide-react";
import type { TranslationKey } from "@/lib/i18n/types";

/**
 * Navigation data the layout components render. Callers (e.g. each role's
 * workspace) build these and pass them in as props, so the layout knows
 * nothing about donors, volunteers or hosts.
 */
export interface LayoutNavItem {
  id: string;
  /** i18n key; the layout translates it. */
  label: TranslationKey;
  href: string;
  /** Always rendered next to its text label (CLAUDE.md rule 7). */
  icon: LucideIcon;
  /** Only active on an exact path match (e.g. dashboards). */
  exact?: boolean;
}

export interface LayoutNavGroup {
  id: string;
  label: TranslationKey;
  items: LayoutNavItem[];
}
