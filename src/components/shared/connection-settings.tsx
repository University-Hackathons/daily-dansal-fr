"use client";

import { useId } from "react";
import { SignalLowIcon, WifiOffIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { useT } from "@/lib/i18n/use-t";
import { useConnectionStore } from "@/lib/store/connection";

/** Demo switches: "Simulate poor connection" (3 s delays) and "Simulate offline" (outbox). */
export function ConnectionSettings() {
  const t = useT();
  const id = useId();
  const poor = useConnectionStore((s) => s.poorConnection);
  const offline = useConnectionStore((s) => s.simulatedOffline);
  const setPoor = useConnectionStore((s) => s.setPoorConnection);
  const setOffline = useConnectionStore((s) => s.setSimulatedOffline);

  const row = (
    key: string,
    Icon: typeof WifiOffIcon,
    checked: boolean,
    onChange: (on: boolean) => void,
    label: string,
    hint: string,
  ) => (
    <div className="flex min-h-11 items-start gap-3">
      <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <label htmlFor={`${id}-${key}`} className="text-base font-medium">
          {label}
        </label>
        <p id={`${id}-${key}-hint`} className="text-sm text-muted-foreground">
          {hint}
        </p>
      </div>
      <Switch
        id={`${id}-${key}`}
        checked={checked}
        onCheckedChange={onChange}
        aria-describedby={`${id}-${key}-hint`}
      />
    </div>
  );

  return (
    <section aria-labelledby={`${id}-title`} className="flex flex-col gap-3 border-t border-border pt-4">
      <h3 id={`${id}-title`} className="sr-only">
        {t("network.settings.title")}
      </h3>
      {row("poor", SignalLowIcon, poor, setPoor, t("network.settings.poor"), t("network.settings.poorHint"))}
      {row("offline", WifiOffIcon, offline, setOffline, t("network.settings.offline"), t("network.settings.offlineHint"))}
    </section>
  );
}
