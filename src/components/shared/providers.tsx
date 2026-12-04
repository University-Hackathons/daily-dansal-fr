"use client";

import type { ReactNode } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PreferencesSync } from "./preferences-sync";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      <PreferencesSync />
      {children}
    </TooltipProvider>
  );
}
