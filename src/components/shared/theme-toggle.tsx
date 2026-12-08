"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { shouldReduceMotion, usePreferences } from "@/lib/store/preferences";
import { cn } from "@/lib/utils";

/**
 * Light/dark toggle with a circular reveal (View Transitions API). The theme
 * lives in the preferences store; <PreferencesSync> applies `.dark` to <html>
 * synchronously, so the transition captures the new theme. The animation is
 * skipped when the browser lacks support or motion is reduced.
 */
export const ThemeToggle = ({ className, label }: { className?: string; label?: string }) => {
  const t = useT();
  const theme = usePreferences((s) => s.theme);
  const setTheme = usePreferences((s) => s.setTheme);
  const isDark = theme === "dark";
  const accessibleLabel = label ?? (isDark ? t("theme.toLight") : t("theme.toDark"));

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={accessibleLabel}
      title={accessibleLabel}
      onClick={(e) => {
        const next = isDark ? "light" : "dark";
        const reduceMotion = shouldReduceMotion(
          usePreferences.getState(),
          window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        );

        if (!document.startViewTransition || reduceMotion) {
          setTheme(next);
          return;
        }

        const { clientX, clientY } = e;
        const endRadius = Math.hypot(
          Math.max(clientX, innerWidth - clientX),
          Math.max(clientY, innerHeight - clientY),
        );

        const transition = document.startViewTransition(() => setTheme(next));
        void transition.ready.then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${clientX}px ${clientY}px)`,
                `circle(${endRadius}px at ${clientX}px ${clientY}px)`,
              ],
            },
            {
              duration: 500,
              easing: "ease-in-out",
              pseudoElement: "::view-transition-new(root)",
            },
          );
        });
      }}
      className={cn("relative rounded-full active:scale-90", className)}
    >
      <MoonIcon
        aria-hidden
        className={cn(
          "absolute size-[18px] transition-all duration-300",
          isDark ? "scale-100 rotate-0 opacity-100" : "scale-50 rotate-90 opacity-0",
        )}
      />
      <SunIcon
        aria-hidden
        className={cn(
          "absolute size-[18px] transition-all duration-300",
          isDark ? "scale-50 -rotate-90 opacity-0" : "scale-100 rotate-0 opacity-100",
        )}
      />
    </Button>
  );
};
