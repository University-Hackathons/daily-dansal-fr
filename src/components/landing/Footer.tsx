"use client";

import Link from "next/link";
import { GUIDED_DEMO_HREF, POINTS_HREF, SIGN_IN_HREF, SMS_INBOX_HREF, landingSectionIds } from "@/components/landing/sections";
import { BrandMark } from "@/components/shared/layout/brand-mark";
import { useT } from "@/lib/i18n/use-t";
import { DASHBOARD_BY_ROLE, ROLE_LABELS, ROLES } from "@/lib/navigation";

const linkClass =
  "inline-flex min-h-11 min-w-11 w-fit items-center text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-primary";

export const Footer = () => {
  const t = useT();
  return (
    <footer className="mt-auto w-full border-t border-border bg-muted/50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <Link href="/" className="mb-1 flex min-h-11 w-fit items-center gap-2 text-lg font-bold">
              <BrandMark />
              {t("landing.brand")}
            </Link>
            <p className="max-w-xs text-sm text-muted-foreground">{t("landing.footer.copyright")}</p>
          </div>
          <nav aria-labelledby="footer-platform" className="flex flex-col">
            <h2 id="footer-platform" className="mb-1 text-sm font-semibold text-foreground">
              {t("landing.footer.platform")}
            </h2>
            <Link href={`#${landingSectionIds.overview}`} className={linkClass}>
              {t("landing.nav.about")}
            </Link>
            <Link href={`#${landingSectionIds.howItWorks}`} className={linkClass}>
              {t("landing.nav.howItWorks")}
            </Link>
            <Link href={`#${landingSectionIds.roles}`} className={linkClass}>
              {t("landing.nav.roles")}
            </Link>
          </nav>
          <nav aria-labelledby="footer-workspaces" className="flex flex-col">
            <h2 id="footer-workspaces" className="mb-1 text-sm font-semibold text-foreground">
              {t("landing.footer.workspaces")}
            </h2>
            {ROLES.map((role) => (
              <Link key={role} href={DASHBOARD_BY_ROLE[role]} className={linkClass}>
                {t(ROLE_LABELS[role])}
              </Link>
            ))}
            <Link href={SMS_INBOX_HREF} className={linkClass}>
              {t("roles.recipient")}
            </Link>
            <Link href={POINTS_HREF} className={linkClass}>
              {t("landing.footer.points")}
            </Link>
            <Link href="/community" className={linkClass}>
              {t("community.title")}
            </Link>
          </nav>
          <nav aria-labelledby="footer-resources" className="flex flex-col">
            <h2 id="footer-resources" className="mb-1 text-sm font-semibold text-foreground">
              {t("landing.footer.resources")}
            </h2>
            <Link href="/design-system" className={linkClass}>
              {t("landing.nav.designSystem")}
            </Link>
            <Link href={GUIDED_DEMO_HREF} className={linkClass}>
              {t("landing.nav.startDemo")}
            </Link>
            <Link href={SIGN_IN_HREF} className={linkClass}>
              {t("landing.nav.signIn")}
            </Link>
          </nav>
        </div>
        <p className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
          {t("landing.footer.disclosure")}
        </p>
      </div>
    </footer>
  );
};
