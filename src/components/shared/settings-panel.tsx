"use client";

import { ConnectionSettings } from "@/components/shared/connection-settings";
import { DemoDataSettings } from "@/components/shared/demo-data-settings";
import { DisplaySettings } from "@/components/shared/display-settings";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { useT } from "@/lib/i18n/use-t";
import { useSettingsPanel } from "@/lib/store/settings-panel";

/**
 * The one settings panel (bottom sheet on mobile, dialog on desktop). Mounted
 * once in <Providers>; open it from anywhere with useSettingsPanel().setOpen(true).
 */
export function SettingsPanel() {
  const t = useT();
  const open = useSettingsPanel((s) => s.open);
  const setOpen = useSettingsPanel((s) => s.setOpen);

  return (
    <ResponsiveDialog
      open={open}
      onOpenChange={setOpen}
      title={t("settings.title")}
      description={t("settings.description")}
    >
      <div className="flex flex-col gap-4">
        <DisplaySettings />
        <ConnectionSettings />
      <DemoDataSettings />
      </div>
    </ResponsiveDialog>
  );
}
