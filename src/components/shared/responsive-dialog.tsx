"use client";

import type { ReactElement, ReactNode } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";
import { MEDIA } from "@/lib/design/breakpoints";
import { cn } from "@/lib/utils";

export interface ResponsiveDialogProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the overlay (rendered as the trigger). */
  trigger?: ReactElement;
  title: ReactNode;
  description?: ReactNode;
  /** Action buttons; stacked on mobile, right-aligned on desktop. */
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}

/**
 * One overlay API for every screen size (CLAUDE.md "Overlays"):
 * a bottom-sheet Drawer below 768px, a centred Dialog from 768px up.
 */
export function ResponsiveDialog({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  footer,
  className,
  children,
}: ResponsiveDialogProps) {
  const isDesktop = useMediaQuery(MEDIA.md);

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={(next) => onOpenChange?.(next)}>
        {trigger ? <DialogTrigger render={trigger} /> : null}
        <DialogContent className={cn("sm:max-w-lg", className)}>
          <DialogHeader>
            <DialogTitle className="text-lg">{title}</DialogTitle>
            {description ? <DialogDescription>{description}</DialogDescription> : null}
          </DialogHeader>
          {children}
          {footer ? <DialogFooter>{footer}</DialogFooter> : null}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Drawer open={open} onOpenChange={(next) => onOpenChange?.(next)} showSwipeHandle>
      {trigger ? <DrawerTrigger render={trigger} /> : null}
      <DrawerContent className={className}>
        <DrawerHeader>
          <DrawerTitle className="text-lg">{title}</DrawerTitle>
          {description ? <DrawerDescription>{description}</DrawerDescription> : null}
        </DrawerHeader>
        {children ? <div className="min-h-0 flex-1 overflow-y-auto p-4">{children}</div> : null}
        {footer ? (
          <DrawerFooter className="pb-[calc(1rem+env(safe-area-inset-bottom))]">{footer}</DrawerFooter>
        ) : null}
      </DrawerContent>
    </Drawer>
  );
}
