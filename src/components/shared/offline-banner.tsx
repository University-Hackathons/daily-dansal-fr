"use client";

import { useEffect, useSyncExternalStore } from "react";
import { WifiOffIcon } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";

function subscribe(onChange: () => void) {
  window.addEventListener("online", onChange);
  window.addEventListener("offline", onChange);
  return () => {
    window.removeEventListener("online", onChange);
    window.removeEventListener("offline", onChange);
  };
}

/**
 * Slim strip under the prototype ribbon while the browser is offline.
 * Sets data-offline on <html>, which grows --ribbon-h so sticky and fixed
 * UI moves down instead of being covered.
 */
export function OfflineBanner() {
  const t = useT();
  const online = useSyncExternalStore(
    subscribe,
    () => navigator.onLine,
    () => true,
  );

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
          className="fixed inset-x-0 top-(--ribbon-base) z-40 flex h-(--offline-h) items-center justify-center gap-1.5 overflow-hidden bg-warning px-4 text-center text-xs leading-none font-medium whitespace-nowrap text-warning-foreground"
        >
          <WifiOffIcon className="size-3.5 shrink-0" aria-hidden />
          <span className="truncate">{t("offline.message")}</span>
        </div>
      )}
    </div>
  );
}
