"use client";

import { Suspense, type ReactNode } from "react";
import { LazyMotion, MotionConfig } from "motion/react";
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

// `m` components only: the animation engine loads after first paint, so it
// stays out of every page's first-load JavaScript.
const loadMotionFeatures = () => import("@/lib/motion-features").then((mod) => mod.default);

export function Providers({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotionPreference();

  return (
    <LanguageProvider>
      {/* One switch for every `motion` animation: settings, low-data mode or the OS. */}
      <MotionConfig reducedMotion={reduceMotion ? "always" : "never"}>
        {/* strict: throws if a full `motion.*` component slips back in. */}
        <LazyMotion features={loadMotionFeatures} strict>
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
        </LazyMotion>
      </MotionConfig>
    </LanguageProvider>
  );
}
