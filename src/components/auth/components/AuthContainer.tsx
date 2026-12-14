"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeftIcon } from "lucide-react";
import { DemoAccess } from "@/components/auth/demo-access";
import { Login } from "@/components/auth/components/Login";
import { Register } from "@/components/auth/components/Register";
import { GridPattern } from "@/components/landing/grid-pattern";
import { LanguageSwitcher } from "@/components/shared/language-switcher";
import { BrandMark } from "@/components/shared/layout/brand-mark";
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { Button, buttonVariants } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

export type AuthMode = "login" | "register";

const PATH_BY_MODE: Record<AuthMode, string> = { login: "/auth", register: "/auth/register" };

const GRID_SQUARES: [number, number][] = [
  [4, 3], [7, 5], [10, 2], [13, 7], [6, 10], [11, 12], [3, 14], [15, 16], [8, 18],
];

/**
 * Sign in / register page. Mobile & tablet: one column (top bar, form,
 * quick demo access). Desktop: form on one half, a welcome panel on the
 * other; the panels swap sides when you switch mode (motion respects
 * reduced-motion). Switching updates the URL without a reload.
 */
export function AuthContainer({ initialMode }: { initialMode: AuthMode }) {
  const t = useT();
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const isSignup = mode === "register";

  const switchTo = (next: AuthMode) => {
    setMode(next);
    window.history.replaceState(null, "", PATH_BY_MODE[next]);
    document.title = `${next === "register" ? t("auth.register.title") : t("auth.login.title")} · ${t("common.appName")}`;
    window.scrollTo({ top: 0 });
  };

  return (
    <div className="relative flex min-h-[calc(100svh-var(--offline-offset))] w-full flex-col bg-background text-foreground lg:flex-row">
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "ghost" }), "-ml-2 gap-2 px-2")}
        >
          <ArrowLeftIcon aria-hidden />
          <span className="max-sm:sr-only">{t("auth.backHome")}</span>
          <BrandMark className="sm:hidden" />
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>
      </header>

      {/* Form column */}
      <main
        id="main"
        tabIndex={-1}
        className={cn(
          "z-10 flex w-full flex-1 justify-center bg-background px-4 pt-20 pb-10 transition-transform duration-700 ease-in-out motion-reduce:transition-none sm:px-6 lg:w-1/2 lg:px-12 lg:pt-24",
          isSignup ? "lg:translate-x-full" : "lg:translate-x-0",
        )}
      >
        <div className="grid w-full max-w-lg content-start gap-8">
          {isSignup ? (
            <Register onSwitchToLogin={() => switchTo("login")} />
          ) : (
            <Login onSwitchToSignup={() => switchTo("register")} />
          )}
          <DemoAccess />
        </div>
      </main>

      {/* Welcome panel (desktop only) */}
      <aside
        aria-labelledby="auth-panel-title"
        className={cn(
          "sticky top-(--offline-offset) z-20 hidden h-[calc(100svh-var(--offline-offset))] w-1/2 flex-col items-center justify-center overflow-clip border-border bg-muted transition-transform duration-700 ease-in-out motion-reduce:transition-none lg:flex",
          isSignup ? "-translate-x-full border-r" : "translate-x-0 border-l",
        )}
      >
        <GridPattern
          size={32}
          squares={GRID_SQUARES}
          className="fill-foreground/5 stroke-foreground/10 mask-[radial-gradient(ellipse_at_center,white,transparent_75%)]"
        />
        <div className="relative z-10 grid max-w-sm justify-items-center gap-5 px-8 text-center">
          <BrandMark className="size-12 rounded-xl [&_svg]:size-7" />
          <h2 id="auth-panel-title" className="text-2xl font-bold text-foreground">
            {isSignup ? t("auth.panel.loginTitle") : t("auth.panel.registerTitle")}
          </h2>
          <p className="text-base text-muted-foreground">
            {isSignup ? t("auth.panel.loginBody") : t("auth.panel.registerBody")}
          </p>
          <Button variant="outline" onClick={() => switchTo(isSignup ? "login" : "register")}>
            {isSignup ? t("auth.login.submit") : t("auth.register.submit")}
          </Button>
        </div>
      </aside>
    </div>
  );
}
