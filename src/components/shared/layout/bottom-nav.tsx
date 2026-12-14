"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EllipsisIcon } from "lucide-react";
import type { LayoutNavItem } from "@/components/shared/layout/types";
import { useSidebar } from "@/components/ui/sidebar";
import { useT } from "@/lib/i18n/use-t";
import { navigationPath } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const itemClass =
  "flex min-h-16 w-full flex-col items-center justify-center gap-1 rounded-lg px-1 text-xs font-medium no-underline transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset";

function TabIcon({ active, children }: { active: boolean; children: ReactNode }) {
  return (
    <span
      className={cn(
        "flex h-7 w-12 items-center justify-center rounded-full transition-colors motion-reduce:transition-none",
        active && "bg-primary text-primary-foreground",
      )}
    >
      {children}
    </span>
  );
}

/** The most specific item matching the path wins (so /donor/new beats /donor). */
export function activeBottomNavId(pathname: string, items: LayoutNavItem[]): string | null {
  const path = navigationPath(pathname);
  const match = items
    .filter((i) => path === i.href || (!i.exact && path.startsWith(`${i.href}/`)))
    .sort((a, b) => b.href.length - a.href.length)[0];
  return match?.id ?? null;
}

export interface BottomNavProps {
  /** Up to four destinations; a fifth "More" button opens the sidebar sheet. */
  items: LayoutNavItem[];
}

/**
 * Native-style tab bar for phones (< 768px). Hidden from `md` up, where the
 * sidebar takes over. Every tab has an icon and a visible text label, and is
 * at least 64px tall. Must render inside <SidebarProvider>.
 */
export function BottomNav({ items }: BottomNavProps) {
  const t = useT();
  const pathname = usePathname();
  const { openMobile, setOpenMobile } = useSidebar();
  const activeId = activeBottomNavId(pathname, items);

  return (
    <nav
      aria-label={t("workspace.mainNav")}
      data-slot="bottom-nav"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur supports-backdrop-filter:bg-background/80 md:hidden"
    >
      <ul
        className="grid"
        style={{ gridTemplateColumns: `repeat(${items.length + 1}, minmax(0, 1fr))` }}
      >
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  itemClass,
                  active
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <TabIcon active={active}>
                  <item.icon className="size-5" strokeWidth={active ? 2.4 : 2} aria-hidden />
                </TabIcon>
                <span className="line-clamp-2 max-w-full text-center leading-tight wrap-break-word">{t(item.label)}</span>
              </Link>
            </li>
          );
        })}
        <li>
          <button
            type="button"
            onClick={() => setOpenMobile(true)}
            aria-haspopup="dialog"
            aria-expanded={openMobile}
            className={cn(itemClass, "text-muted-foreground hover:text-foreground")}
          >
            <TabIcon active={false}>
              <EllipsisIcon className="size-5" aria-hidden />
            </TabIcon>
            <span className="line-clamp-2 max-w-full text-center leading-tight wrap-break-word">{t("common.more")}</span>
          </button>
        </li>
      </ul>
    </nav>
  );
}
