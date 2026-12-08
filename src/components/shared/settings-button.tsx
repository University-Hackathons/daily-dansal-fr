"use client";

import { SettingsIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { useSettingsPanel } from "@/lib/store/settings-panel";

/** Opens the global settings panel. */
export function SettingsButton({ className }: { className?: string }) {
  const t = useT();
  const setOpen = useSettingsPanel((s) => s.setOpen);
  const label = t("settings.title");

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      title={label}
      onClick={() => setOpen(true)}
      className={className}
    >
      <SettingsIcon aria-hidden />
    </Button>
  );
}
