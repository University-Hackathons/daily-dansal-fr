"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { OfflineBanner } from "@/components/shared/offline-banner";
import { SettingsPanel } from "@/components/shared/settings-panel";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useReducedMotionPreference } from "@/hooks/use-reduced-motion-preference";
import { LanguageProvider } from "@/lib/i18n/language-provider";
import { PreferencesSync } from "./preferences-sync";

export function Providers({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotionPreference();

  return (
    <LanguageProvider>
      {/* One switch for every `motion` animation: settings, low-data mode or the OS. */}
      <MotionConfig reducedMotion={reduceMotion ? "always" : "never"}>
        <TooltipProvider>
          <PreferencesSync />
          <OfflineBanner />
          {children}
          <SettingsPanel />
        </TooltipProvider>
      </MotionConfig>
    </LanguageProvider>
  );
}
