"use client";

import { BellIcon, BellOffIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useT } from "@/lib/i18n/use-t";

/** Notifications bell (placeholder: there are no notifications yet). */
export function NotificationsButton() {
  const t = useT();
  const label = t("notifications.title");

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon" aria-label={label} title={label} />}
      >
        <BellIcon aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={6} className="w-72">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{label}</DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <div className="flex flex-col items-center gap-2 px-3 py-6 text-center">
          <BellOffIcon aria-hidden className="size-6 text-muted-foreground" />
          <p className="text-sm font-medium">{t("notifications.emptyTitle")}</p>
          <p className="text-sm text-muted-foreground">{t("notifications.emptyBody")}</p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
