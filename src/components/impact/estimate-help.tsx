"use client";

import { InfoIcon } from "lucide-react";
import { ResponsivePopover } from "@/components/shared/responsive-popover";
import { Button } from "@/components/ui/button";
import { CO2E_PER_KG_FOOD, KG_PER_SERVING } from "@/lib/engine/impact";
import { useT } from "@/lib/i18n/use-t";

/** "How is this estimated?": the assumptions behind kg and CO2e, in plain words. */
export function EstimateHelp({ className }: { className?: string }) {
  const t = useT();
  return (
    <ResponsivePopover
      title={t("impact.how.title")}
      trigger={
        <Button variant="link" className={className ?? "h-11 self-start px-0"}>
          <InfoIcon aria-hidden data-icon="inline-start" />
          {t("impact.how.button")}
        </Button>
      }
    >
      <ul className="flex list-disc flex-col gap-2 ps-4">
        <li>{t("impact.how.meals")}</li>
        <li>{t("impact.how.kg", { kg: KG_PER_SERVING })}</li>
        <li>{t("impact.how.co2", { co2: CO2E_PER_KG_FOOD })}</li>
        <li>{t("impact.how.note")}</li>
      </ul>
    </ResponsivePopover>
  );
}
