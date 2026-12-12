"use client";

import { FlaskConicalIcon } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";

/**
 * Slim, persistent "Prototype · synthetic data · AI simulated" strip (CLAUDE.md rule 2).
 * Fixed to the top of the viewport (height = --ribbon-base); a spacer of
 * --ribbon-h (ribbon + offline banner when shown) reserves the room, and fixed/sticky UI (sidebar, headers)
 * offsets by --ribbon-h so it never covers content.
 */
export function PrototypeRibbon() {
  const t = useT();

  return (
    <>
      <div
        role="region"
        aria-label={t("ribbon.label")}
        data-slot="prototype-ribbon"
        className="fixed inset-x-0 top-0 z-40 flex h-(--ribbon-base) items-center justify-center gap-1.5 overflow-hidden bg-foreground px-4 text-center text-[0.6875rem] leading-none md:text-xs font-medium whitespace-nowrap text-background"
      >
        <FlaskConicalIcon className="size-3 shrink-0 md:size-3.5" aria-hidden />
        <span className="truncate">{t("ribbon.label")}</span>
      </div>
      <div aria-hidden className="h-(--ribbon-h) shrink-0" />
    </>
  );
}
