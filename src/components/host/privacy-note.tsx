"use client";

import { ShieldCheckIcon } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";

/** Shown at the foot of every host page (CLAUDE.md rule 6). */
export function PrivacyNote() {
  const t = useT();
  return (
    <p className="flex items-center gap-2 border-t pt-4 text-sm text-muted-foreground">
      <ShieldCheckIcon aria-hidden className="size-4 shrink-0" />
      {t("host.privacy")}
    </p>
  );
}
