"use client";

import {
  BanIcon,
  BikeIcon,
  CircleSlashIcon,
  ClipboardListIcon,
  FlagIcon,
  HandshakeIcon,
  PackageCheckIcon,
  PencilLineIcon,
  ShieldCheckIcon,
  SirenIcon,
  TimerOffIcon,
  UserXIcon,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n/use-t";

/** Every rescue-store status, plus "rejected" (older name for rejected_at_hub). */
export const RESCUE_STATUSES = [
  "draft",
  "listed",
  "matched",
  "picked_up",
  "delivered",
  "confirmed",
  "flagged",
  "no_volunteer",
  "escalated",
  "expired",
  "rejected_at_hub",
  "rejected",
  "cancelled",
] as const;

export type RescueStatus = (typeof RESCUE_STATUSES)[number];

/**
 * Each status has a distinct icon AND a text label, plus a fill/outline
 * difference, so it reads correctly without colour.
 */
const STATUS_STYLE: Record<RescueStatus, { icon: LucideIcon; className: string }> = {
  draft: { icon: PencilLineIcon, className: "border-dashed border-border bg-transparent text-foreground" },
  no_volunteer: { icon: UserXIcon, className: "border-warning bg-warning/15 text-foreground" },
  escalated: { icon: SirenIcon, className: "border-transparent bg-warning text-warning-foreground" },
  cancelled: { icon: CircleSlashIcon, className: "border-border bg-muted text-foreground" },
  rejected_at_hub: { icon: BanIcon, className: "border-transparent bg-danger text-danger-foreground" },
  listed: { icon: ClipboardListIcon, className: "border-info bg-transparent text-info" },
  matched: { icon: HandshakeIcon, className: "border-transparent bg-info text-info-foreground" },
  picked_up: {
    icon: BikeIcon,
    className: "border-transparent bg-primary text-primary-foreground",
  },
  delivered: {
    icon: PackageCheckIcon,
    className: "border-success bg-transparent text-success",
  },
  confirmed: {
    icon: ShieldCheckIcon,
    className: "border-transparent bg-success text-success-foreground",
  },
  flagged: { icon: FlagIcon, className: "border-transparent bg-warning text-warning-foreground" },
  expired: { icon: TimerOffIcon, className: "border-border bg-muted text-foreground" },
  rejected: { icon: BanIcon, className: "border-transparent bg-danger text-danger-foreground" },
};

export interface StatusBadgeProps {
  status: RescueStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const t = useT();
  const { icon: Icon, className: tone } = STATUS_STYLE[status];

  return (
    <span
      data-slot="status-badge"
      data-status={status}
      className={cn(
        "inline-flex min-h-7 w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-sm leading-tight font-medium whitespace-nowrap",
        tone,
        className,
      )}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
      <span>{t(`status.${status}`)}</span>
    </span>
  );
}
