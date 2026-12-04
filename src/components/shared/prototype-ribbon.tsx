"use client";

import { FlaskConicalIcon } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";

/**
 * Persistent "Prototype · synthetic data · AI simulated" strip (CLAUDE.md rule 2).
 * Fixed to the top of the viewport; a same-height spacer in normal flow
 * reserves its room so it never covers page content.
 */
export function PrototypeRibbon() {
  const t = useT();

  return (
    <>
      <div
        role="note"
        data-slot="prototype-ribbon"
        className="fixed inset-x-0 top-0 z-40 flex min-h-7 items-center justify-center gap-1.5 bg-foreground px-4 py-1 text-center text-xs leading-tight font-medium text-background"
      >
        <FlaskConicalIcon className="size-3.5 shrink-0" aria-hidden />
        <span>{t("ribbon.label")}</span>
      </div>
      <div aria-hidden className="min-h-7 shrink-0 py-1 text-xs leading-tight invisible">
        {t("ribbon.label")}
      </div>
    </>
  );
}
