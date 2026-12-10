"use client";

import { PhoneIcon, TriangleAlertIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useT } from "@/lib/i18n/use-t";

export interface HurryBannerProps {
  minutesLeft: number;
  hostName: string;
  hostPhone: string;
  onCall: () => void;
  onCantMakeIt: () => void;
}

/** Shown once the Safety Clock reaches "hurry" (≤ 45 min left). */
export function HurryBanner({
  minutesLeft,
  hostName,
  onCall,
  onCantMakeIt,
}: HurryBannerProps) {
  const t = useT();
  return (
    <div
      role="alert"
      className="flex flex-col gap-3 rounded-xl bg-warning/15 p-4 ring-1 ring-warning/50 sm:flex-row sm:items-center"
    >
      <TriangleAlertIcon
        aria-hidden
        className="size-6 shrink-0 text-foreground"
      />
      <div className="flex-1">
        <p className="font-semibold">
          {t("volunteer.mission.hurry.title", { minutes: minutesLeft })}
        </p>
        <p className="text-sm">
          {t("volunteer.mission.hurry.body", { host: hostName })}
        </p>
      </div>
      <div className="flex gap-2 max-[359px]:flex-col">
        <Button
          variant="outline"
          className="h-11 flex-1 bg-background"
          onClick={onCall}
        >
          <PhoneIcon aria-hidden data-icon="inline-start" />
          {t("volunteer.mission.hurry.call")}
        </Button>
        <Button
          variant="outline"
          className="h-11 flex-1 bg-background"
          onClick={onCantMakeIt}
        >
          {t("volunteer.mission.hurry.cantMakeIt")}
        </Button>
      </div>
    </div>
  );
}
