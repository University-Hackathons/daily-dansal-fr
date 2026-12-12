"use client";

import { Suspense, type ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { DemoRuntime, RoleNotificationToasts } from "@/components/shared/demo-runtime";
import { CoachMarks } from "@/components/usability/coach-marks";
import { TaskPanel } from "@/components/usability/task-panel";
import { TestRuntime } from "@/components/usability/test-runtime";
import { NetworkRuntime } from "@/components/shared/network-runtime";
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
          <DemoRuntime />
          {/* Reads the pathname: Suspense keeps dynamic routes prerenderable. */}
          <Suspense>
            <RoleNotificationToasts />
            <NetworkRuntime />
            <TestRuntime />
            <TaskPanel />
            <CoachMarks />
          </Suspense>
          <OfflineBanner />
          {children}
          <SettingsPanel />
        </TooltipProvider>
      </MotionConfig>
    </LanguageProvider>
  );
}
