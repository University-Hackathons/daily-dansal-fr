"use client";

import { useState } from "react";
import { DatabaseIcon, RotateCcwIcon } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { useClockStore } from "@/lib/store/clock-store";
import { useRescueStore } from "@/lib/store/rescue-store";

/**
 * "Reset demo" in the settings panel, behind a confirm dialog. Reloads the
 * seeded evening and puts the demo clock back to Friday 20:00. Language and
 * display settings are kept.
 */
export function DemoDataSettings() {
  const t = useT();
  const [confirming, setConfirming] = useState(false);

  const reset = () => {
    useRescueStore.getState().resetDemo();
    useClockStore.getState().reset();
    setConfirming(false);
    toast.success(t("settings.demo.done"));
  };

  return (
    <section aria-labelledby="demo-data-title" className="flex flex-col gap-3 border-t border-border pt-4">
      <div className="flex items-start gap-3">
        <DatabaseIcon aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
        <div className="min-w-0 flex-1">
          <h3 id="demo-data-title" className="text-base font-medium">
            {t("settings.demo.title")}
          </h3>
          <p className="text-sm text-muted-foreground">{t("settings.demo.hint")}</p>
        </div>
      </div>
      <Button variant="outline" className="h-11 self-start max-sm:self-stretch" onClick={() => setConfirming(true)}>
        <RotateCcwIcon aria-hidden />
        {t("settings.demo.reset")}
      </Button>

      <ResponsiveDialog
        open={confirming}
        onOpenChange={setConfirming}
        title={t("settings.demo.confirmTitle")}
        description={t("settings.demo.confirmBody")}
        footer={
          <>
            <Button variant="outline" className="h-11" onClick={() => setConfirming(false)}>
              {t("settings.demo.cancel")}
            </Button>
            <Button variant="destructive" className="h-11" onClick={reset}>
              {t("settings.demo.confirm")}
            </Button>
          </>
        }
      />
    </section>
  );
}
