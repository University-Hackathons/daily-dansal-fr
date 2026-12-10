"use client";

import type { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { useT } from "@/lib/i18n/use-t";
import type { HandoverChecklist } from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

export type ManualTicks = Pick<
  HandoverChecklist,
  "sealed" | "allergenLabel" | "photo"
>;

/**
 * The handover checklist, same items as the donor side. "Still within safe
 * time" is ticked by the Safety Clock, never by hand.
 */
export function PickupChecklist({
  ticks,
  onChange,
  withinSafeTime,
  minutesLeft,
  hintId,
  hint,
}: {
  ticks: ManualTicks;
  onChange: (ticks: ManualTicks) => void;
  withinSafeTime: boolean;
  minutesLeft: number;
  hintId: string;
  hint: ReactNode;
}) {
  const t = useT();
  const item = (key: keyof ManualTicks) => (
    <label className="flex min-h-11 cursor-pointer items-center gap-3">
      <Checkbox
        checked={ticks[key]}
        onCheckedChange={(v) => onChange({ ...ticks, [key]: v === true })}
      />
      {t(`donor.rescue.handover.items.${key}`)}
    </label>
  );
  return (
    <fieldset className="flex flex-col gap-1">
      <legend className="mb-1 font-medium">
        {t("donor.rescue.handover.checklist")}
      </legend>
      {item("sealed")}
      <label className="flex min-h-11 items-center gap-3">
        <Checkbox
          checked={withinSafeTime}
          disabled
          aria-describedby={`${hintId}-clock`}
        />
        {t("donor.rescue.handover.items.withinSafeTime")}
      </label>
      <p
        id={`${hintId}-clock`}
        className={cn(
          "ms-8 text-sm",
          withinSafeTime ? "text-muted-foreground" : "font-medium text-danger",
        )}
      >
        {withinSafeTime
          ? t("donor.rescue.handover.withinHint", { minutes: minutesLeft })
          : t("donor.rescue.handover.expiredHint")}
      </p>
      {item("allergenLabel")}
      {item("photo")}
      <p id={hintId} className="mt-1 text-sm text-muted-foreground">
        {hint}
      </p>
    </fieldset>
  );
}
