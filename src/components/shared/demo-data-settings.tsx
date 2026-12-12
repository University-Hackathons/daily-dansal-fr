"use client";

import { useId, useState } from "react";
import { DatabaseIcon, PlayIcon, RotateCcwIcon } from "lucide-react";
import { toast } from "sonner";
import { ResponsiveDialog } from "@/components/shared/responsive-dialog";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TEST_SCENARIOS, loadDemoScenario, type TestScenario } from "@/lib/store/demo-scenarios";

/**
 * "Reset demo" in the settings panel, behind a confirm dialog. Reloads the
 * seeded evening and puts the demo clock back to Friday 20:00. Language and
 * display settings are kept.
 */
export function DemoDataSettings() {
  const t = useT();
  const id = useId();
  const [confirming, setConfirming] = useState(false);
  const [scenario, setScenario] = useState<TestScenario>("happy_path");

  const reset = () => {
    loadDemoScenario("tonight");
    setConfirming(false);
    toast.success(t("settings.demo.done"));
  };

  const load = () => {
    loadDemoScenario(scenario);
    toast.success(t("settings.scenario.loaded", { name: t(`settings.scenario.names.${scenario}`) }), {
      description: t(`settings.scenario.hints.${scenario}`),
    });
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
      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-scenario`} className="text-sm font-medium">
          {t("settings.scenario.label")}
        </label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Select
            value={scenario}
            onValueChange={(v) => v && setScenario(v as TestScenario)}
            items={TEST_SCENARIOS.map((s) => ({ value: s, label: t(`settings.scenario.names.${s}`) }))}
          >
            <SelectTrigger id={`${id}-scenario`} className="h-11 min-w-0 flex-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TEST_SCENARIOS.map((s) => (
                <SelectItem key={s} value={s}>
                  {t(`settings.scenario.names.${s}`)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button className="h-11" onClick={load}>
            <PlayIcon aria-hidden />
            {t("settings.scenario.load")}
          </Button>
        </div>
        <p className="text-sm text-muted-foreground">{t(`settings.scenario.hints.${scenario}`)}</p>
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
