"use client";

import { useState, type ReactElement, type ReactNode } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/popover";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MEDIA } from "@/lib/design/breakpoints";
import { cn } from "@/lib/utils";

export interface ResponsivePopoverProps {
  /** The button that opens it. */
  trigger: ReactElement;
  title: ReactNode;
  className?: string;
  children: ReactNode;
}

/**
 * Small explainer overlay: a Popover from 768px, a bottom Drawer on phones
 * (CLAUDE.md "Overlays"). For "How is this calculated?"-style details.
 */
export function ResponsivePopover({ trigger, title, className, children }: ResponsivePopoverProps) {
  const isDesktop = useMediaQuery(MEDIA.md);
  const [open, setOpen] = useState(false);

  if (isDesktop) {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger render={trigger} />
        <PopoverContent align="start" className={cn("w-80 gap-2 p-4", className)}>
          <PopoverTitle className="text-sm font-semibold">{title}</PopoverTitle>
          <div className="text-sm text-muted-foreground">{children}</div>
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen} showSwipeHandle>
      <DrawerTrigger render={trigger} />
      <DrawerContent className={className}>
        <DrawerHeader>
          <DrawerTitle className="text-lg">{title}</DrawerTitle>
        </DrawerHeader>
        <div className="px-4 pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-base text-muted-foreground">
          {children}
        </div>
      </DrawerContent>
    </Drawer>
  );
}
