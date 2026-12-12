"use client";

import { useEffect } from "react";
import { WifiOffIcon } from "lucide-react";
import { useBrowserOnline, useConnectionMode } from "@/hooks/use-network";
import { useT } from "@/lib/i18n/use-t";
import { useConnectionStore } from "@/lib/store/connection";

/**
 * Two-line strip under the prototype ribbon while offline (the browser's own
 * state or "Simulate offline" in settings): what still works, how many
 * actions are waiting, and the SMS fallback. Sets data-offline on <html>,
 * which grows --ribbon-h so sticky and fixed UI moves down instead of being covered.
 */
export function OfflineBanner() {
  const t = useT();
  const browserOnline = useBrowserOnline();
  const online = useConnectionMode() !== "offline";
  const waiting = useConnectionStore((s) => s.outbox.length);

  useEffect(() => {
    const root = document.documentElement;
    if (online) delete root.dataset.offline;
    else root.dataset.offline = "";
  }, [online]);

  // The live region stays mounted so screen readers announce the change.
  return (
    <div role="status" aria-live="polite">
      {online ? null : (
        <div
          data-slot="offline-banner"
          className="fixed inset-x-0 top-(--ribbon-base) z-40 flex h-(--offline-h) flex-col items-center justify-center overflow-hidden bg-warning px-4 text-center text-xs leading-tight text-warning-foreground"
        >
          <span className="flex max-w-full items-center gap-1.5 font-medium">
            <WifiOffIcon className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">
              {browserOnline ? t("network.simulatedOffline") : t("offline.message")}
              {waiting > 0 ? ` · ${t(`network.waiting.${waiting === 1 ? "one" : "other"}`, { count: waiting })}` : ""}
            </span>
          </span>
          <span className="max-w-full truncate">{t("network.smsHint")}</span>
        </div>
      )}
    </div>
  );
}
