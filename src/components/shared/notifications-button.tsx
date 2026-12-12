"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  BellIcon,
  BellOffIcon,
  BellRingIcon,
  DoorOpenIcon,
  CircleXIcon,
  HeartHandshakeIcon,
  NavigationIcon,
  PackageCheckIcon,
  PackageOpenIcon,
  SirenIcon,
  StarIcon,
  TimerOffIcon,
  TriangleAlertIcon,
  UserCheckIcon,
  UserXIcon,
  type LucideIcon,
  TruckIcon,
} from "lucide-react";
import { notificationText } from "@/components/shared/notifications/notification-text";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MEDIA } from "@/lib/design/breakpoints";
import { formatSlTime } from "@/lib/engine/time";
import { useT } from "@/lib/i18n/use-t";
import { roleFromPath, type Role } from "@/lib/navigation";
import {
  notificationsFor,
  unreadCount,
  useRescueSelector,
  useRescueStore,
  type DemoNotification,
  type NotificationKind,
} from "@/lib/store/rescue-store";
import { cn } from "@/lib/utils";

const KIND_ICONS: Record<NotificationKind, LucideIcon> = {
  offer: BellRingIcon,
  noVolunteer: UserXIcon,
  escalated: SirenIcon,
  matched: UserCheckIcon,
  checkedIn: DoorOpenIcon,
  incoming: NavigationIcon,
  pickedUp: PackageCheckIcon,
  delivered: PackageOpenIcon,
  confirmed: HeartHandshakeIcon,
  pointsEarned: StarIcon,
  rejected: CircleXIcon,
  expired: TimerOffIcon,
  flagged: TriangleAlertIcon,
  collectRequest: TruckIcon,
};

function NotificationList({ items, fresh }: { items: DemoNotification[]; fresh: Set<string> }) {
  const t = useT();
  const listings = useRescueStore((s) => s.listings);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center gap-2 px-3 py-8 text-center">
        <BellOffIcon aria-hidden className="size-6 text-muted-foreground" />
        <p className="text-sm font-medium">{t("notifications.emptyTitle")}</p>
        <p className="text-sm text-muted-foreground">{t("notifications.emptyBody")}</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col divide-y divide-border">
      {items.map((n) => {
        const Icon = KIND_ICONS[n.kind];
        const { title, body } = notificationText(n, listings, t);
        const isNew = fresh.has(n.id);
        return (
          <li key={n.id} className={cn("flex gap-3 px-3 py-3", isNew && "bg-primary/5")}>
            <Icon aria-hidden className="mt-0.5 size-5 shrink-0 text-muted-foreground" />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium">{title}</p>
                <time dateTime={n.createdAt} className="shrink-0 text-xs text-muted-foreground tabular-nums">
                  {formatSlTime(n.createdAt)}
                </time>
              </div>
              <p className="text-sm text-muted-foreground">{body}</p>
              {isNew ? (
                <Badge variant="secondary" className="mt-1">
                  {t("notifications.newBadge")}
                </Badge>
              ) : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Bell in the role top bar: unread count badge for the current role; opens
 * the list (Popover from 768px, bottom Drawer on phones). Opening marks
 * them read; the ones that were new stay highlighted until it closes.
 */
export function NotificationsButton() {
  const t = useT();
  const role: Role | null = roleFromPath(usePathname());
  const isDesktop = useMediaQuery(MEDIA.md);
  const items = useRescueSelector((s) => (role ? notificationsFor(s, role) : []));
  const count = useRescueStore((s) => (role ? unreadCount(s, role) : 0));
  const markAllRead = useRescueStore((s) => s.markAllRead);
  const [open, setOpen] = useState(false);
  const [fresh, setFresh] = useState<Set<string>>(new Set());

  const onOpenChange = (next: boolean) => {
    if (next && role) {
      setFresh(new Set(items.filter((n) => !n.read).map((n) => n.id)));
      markAllRead(role);
    }
    setOpen(next);
  };

  const title = t("notifications.title");
  const label = count > 0 ? t("notifications.openWithCount", { count }) : title;
  const trigger = (
    <Button variant="ghost" size="icon" aria-label={label} title={label} className="relative">
      <BellIcon aria-hidden />
      {count > 0 ? (
        <span
          aria-hidden
          className="absolute -top-0.5 -right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground tabular-nums"
        >
          {count > 9 ? "9+" : count}
        </span>
      ) : null}
    </Button>
  );
  const unreadText = fresh.size > 0 ? t("notifications.unread", { count: fresh.size }) : undefined;

  if (isDesktop) {
    return (
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger render={trigger} />
        <PopoverContent align="end" sideOffset={6} className="w-96 max-w-[calc(100vw-2rem)] gap-0 p-0">
          <div className="flex items-baseline justify-between gap-2 border-b border-border px-3 py-2.5">
            <h2 className="text-sm font-semibold">{title}</h2>
            {unreadText ? <p className="text-xs text-muted-foreground">{unreadText}</p> : null}
          </div>
          <div className="max-h-[min(28rem,70vh)] overflow-y-auto">
            <NotificationList items={items} fresh={fresh} />
          </div>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} showSwipeHandle>
      <DrawerTrigger render={trigger} />
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle className="text-lg">{title}</DrawerTitle>
          {unreadText ? <DrawerDescription>{unreadText}</DrawerDescription> : null}
        </DrawerHeader>
        <div className="min-h-0 flex-1 overflow-y-auto pb-[env(safe-area-inset-bottom)]">
          <NotificationList items={items} fresh={fresh} />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
