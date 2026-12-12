"use client";

import { CloudUploadIcon, Loader2Icon } from "lucide-react";
import { useT } from "@/lib/i18n/use-t";
import { cn } from "@/lib/utils";

/** Spinner + "Sending…" inside a button while a poor connection delays an action. */
export function SendingLabel() {
  const t = useT();
  return (
    <>
      <Loader2Icon aria-hidden data-icon="inline-start" className="animate-spin motion-reduce:animate-none" />
      {t("network.sending")}
    </>
  );
}

/** "Saved on this phone. It will be sent when you're back online." */
export function QueuedNote({ className }: { className?: string }) {
  const t = useT();
  return (
    <p role="status" className={cn("flex items-start gap-2 rounded-lg bg-muted p-3 text-sm", className)}>
      <CloudUploadIcon aria-hidden className="mt-0.5 size-4 shrink-0" />
      {t("network.queued.body")}
    </p>
  );
}
