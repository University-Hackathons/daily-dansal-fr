"use client";

import { useMemo } from "react";
import { CheckCircle2Icon, CircleDashedIcon, CircleXIcon, ClockIcon } from "lucide-react";
import { formatSlTime } from "@/lib/engine/time";
import type { TFunction } from "@/lib/i18n/language-provider";
import { useT } from "@/lib/i18n/use-t";
import {
  assuranceRecord,
  donorAssuranceRecords,
  useRescueStore,
  type AssuranceRecord,
  type HandoverLog,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

export const recordHref = (rescueId: string) => `/donor/records/${rescueId}`;

/** Raw store slices → records, memoised so selectors returning new objects don't loop. */
function useRecordSlices() {
  const rescues = useRescueStore((s) => s.rescues);
  const listings = useRescueStore((s) => s.listings);
  const handoverLogs = useRescueStore((s) => s.handoverLogs);
  return { rescues, listings, handoverLogs };
}

export function useDonorRecords(): AssuranceRecord[] {
  const { rescues, listings, handoverLogs } = useRecordSlices();
  return useMemo(
    () => donorAssuranceRecords({ rescues, listings, handoverLogs } as Parameters<typeof donorAssuranceRecords>[0]),
    [rescues, listings, handoverLogs],
  );
}

export function useRecord(rescueId: string): AssuranceRecord | undefined {
  const { rescues, listings, handoverLogs } = useRecordSlices();
  return useMemo(
    () => assuranceRecord({ rescues, listings, handoverLogs }, rescueId),
    [rescues, listings, handoverLogs, rescueId],
  );
}

/** A confirmation: tick + time, or "not yet". Icon + text, never colour alone. */
export function Confirmation({ log, className }: { log?: HandoverLog; className?: string }) {
  const t = useT();
  return log ? (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <CheckCircle2Icon aria-hidden className="size-4 shrink-0 text-success" />
      {t("donor.records.confirmedAt", { time: formatSlTime(log.at) })}
    </span>
  ) : (
    <span className={cn("inline-flex items-center gap-1.5 text-muted-foreground", className)}>
      <CircleDashedIcon aria-hidden className="size-4 shrink-0" />
      {t("donor.records.notYet")}
    </span>
  );
}

/** The host's check at the Point, in words. */
export function hostCheckText(record: AssuranceRecord, t: TFunction): string {
  const check = record.hostCheck;
  if (check?.kind === "host_confirm") return t("donor.records.host.confirmed", { meals: check.servings ?? 0 });
  if (check?.kind === "host_reject") {
    return t("donor.records.host.rejected", { reason: t(`rescue.reject.${check.reason ?? "other"}`) });
  }
  if (record.rescue.status === "delivered") return t("donor.records.host.waiting");
  return t("donor.records.notYet");
}

export function HostCheck({ record, className }: { record: AssuranceRecord; className?: string }) {
  const t = useT();
  const kind = record.hostCheck?.kind;
  const Icon = kind === "host_confirm" ? CheckCircle2Icon : kind === "host_reject" ? CircleXIcon : record.rescue.status === "delivered" ? ClockIcon : CircleDashedIcon;
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5",
        !kind && "text-muted-foreground",
        className,
      )}
    >
      <Icon
        aria-hidden
        className={cn(
          "size-4 shrink-0",
          kind === "host_confirm" && "text-success",
          kind === "host_reject" && "text-danger",
        )}
      />
      {hostCheckText(record, t)}
    </span>
  );
}
