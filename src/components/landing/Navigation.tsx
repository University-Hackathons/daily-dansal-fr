"use client";

import { useState } from "react";
import Link from "next/link";
import { MenuIcon, XIcon } from "lucide-react";
import { MotionConfig, motion, useMotionValueEvent, useScroll } from "motion/react";
import { GUIDED_DEMO_HREF, SIGN_IN_HREF, landingSectionIds } from "@/components/landing/sections";
import { BrandMark } from "@/components/shared/layout/brand-mark";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MEDIA } from "@/lib/design/breakpoints";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

function BrandLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  const t = useT();
  return (
    <Link
      href="/"
      onClick={onClick}
      className={cn("flex min-h-11 shrink-0 items-center gap-2 text-lg font-bold whitespace-nowrap", className)}
    >
      <BrandMark />
      {t("landing.brand")}
    </Link>
  );
}

export const Navigation = () => {
  const t = useT();
  const navItems = [
    { name: t("landing.nav.about"), href: `#${landingSectionIds.overview}` },
    { name: t("landing.nav.howItWorks"), href: `#${landingSectionIds.howItWorks}` },
    { name: t("landing.nav.roles"), href: `#${landingSectionIds.roles}` },
    { name: t("landing.nav.designSystem"), href: "/design-system" },
  ];
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDesktop = useMediaQuery(MEDIA.lg);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => setIsScrolled(latest > 50));

  return (
    // Respect the OS "reduce motion" setting for every animation below.
    <MotionConfig reducedMotion="user">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isScrolled ? 1 : 0 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        className="pointer-events-none fixed inset-x-0 top-(--ribbon-h) z-40 h-6 bg-gradient-to-b from-background to-transparent"
      />
      <header className="pointer-events-none fixed inset-x-0 top-(--ribbon-h) z-40 flex w-full justify-center px-0 py-3">
        <motion.nav
          layout
          initial={{ width: "800px", backgroundColor: "rgba(0, 0, 0, 0)" }}
          animate={
            isDesktop
              ? {
                  width: isScrolled ? "fit-content" : "1000px",
                  backgroundColor: isScrolled ? "var(--background)" : "rgba(0, 0, 0, 0)",
                }
              : { width: "95%", backgroundColor: "var(--background)" }
          }
          transition={{ duration: 0.5, ease: "easeInOut" }}
          aria-label={t("workspace.mainNav")}
          className={cn(
            "pointer-events-auto relative flex w-full max-w-[calc(100%-1rem)] items-center justify-between gap-6 rounded-full px-4 py-1 transition-colors sm:px-6 sm:pr-3 sm:backdrop-blur-md",
            isScrolled && "shadow-md ring-1 ring-foreground/10",
          )}
        >
          <BrandLink />
          <ul className="hidden gap-2 text-sm whitespace-nowrap lg:flex">
            {navItems.map((item) => (
              <li key={item.href} className="group relative flex items-center">
                <Link
                  className="inline-flex min-h-11 items-center px-2 text-foreground transition-colors hover:text-primary"
                  href={item.href}
                >
                  <span className="relative inline-flex overflow-hidden">
                    <span className="translate-y-0 skew-y-0 transform-gpu transition-transform duration-500 group-hover:-translate-y-[150%] group-hover:skew-y-12 motion-reduce:transition-none">
                      {item.name}
                    </span>
                    <span
                      aria-hidden
                      className="absolute translate-y-[150%] skew-y-12 transform-gpu transition-transform duration-500 group-hover:translate-y-0 group-hover:skew-y-0 motion-reduce:transition-none"
                    >
                      {item.name}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-center gap-2">
            <ThemeToggle />
            <div className="hidden items-center gap-2 lg:flex">
              <LanguageSwitcher />
              <Link href={SIGN_IN_HREF} className={cn(buttonVariants({ variant: "outline", size: "sm" }), "h-8")}>
                {t("landing.nav.signIn")}
              </Link>
              {/* h-8 matches the stock 32px Select so the row lines up. */}
              <Link href={GUIDED_DEMO_HREF} className={cn(buttonVariants({ size: "sm" }), "h-8")}>
                {t("landing.nav.startDemo")}
              </Link>
            </div>
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("common.openMenu")}
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden"
            >
              <MenuIcon aria-hidden className="size-6" />
            </Button>
          </div>
        </motion.nav>
      </header>

      <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
        <SheetContent side="right" showCloseButton={false} className="w-72 gap-6 border-border p-6">
          <SheetTitle className="sr-only">{t("landing.brand")}</SheetTitle>
          <SheetDescription className="sr-only">{t("common.openMenu")}</SheetDescription>
          <div className="flex items-center justify-between">
            <BrandLink className="text-primary" onClick={() => setMobileMenuOpen(false)} />
            <Button
              variant="ghost"
              size="icon"
              aria-label={t("common.closeMenu")}
              onClick={() => setMobileMenuOpen(false)}
            >
              <XIcon aria-hidden className="size-6" />
            </Button>
          </div>

          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex min-h-11 items-center rounded-lg px-2 text-base text-foreground hover:bg-muted"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-4">
            <LanguageSwitcher className="w-full" />
            <Link
              href={SIGN_IN_HREF}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(buttonVariants({ variant: "outline" }), "w-full")}
            >
              {t("landing.nav.signIn")}
            </Link>
            <Link
              href={GUIDED_DEMO_HREF}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(buttonVariants(), "w-full")}
            >
              {t("landing.nav.startDemo")}
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </MotionConfig>
  );
};
