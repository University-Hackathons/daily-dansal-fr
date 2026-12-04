import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface FeaturePhoneFrameProps {
  children: ReactNode;
  className?: string;
}

/**
 * ONLY for the /sms basic-phone simulator (Kamala's shared SMS phone).
 * The rest of Daily Dansal is a responsive web app (WorkspaceShell for role
 * screens, the landing layout for /): never wrap app pages in a phone mock-up.
 *
 * Below 768px: renders children full-screen, untouched.
 * From 768px up: centres them in a 390×844 phone-shaped frame that scrolls
 * internally. The frame has `transform` set, so `position: fixed` children
 * (sticky bars, bottom sheets) pin to the phone, not the laptop window.
 */
export function FeaturePhoneFrame({ children, className }: FeaturePhoneFrameProps) {
  return (
    <div
      data-slot="feature-phone-frame"
      className="flex flex-1 flex-col md:items-center md:justify-center md:bg-muted md:px-6 md:py-8"
    >
      <div
        className={cn(
          "flex flex-1 flex-col bg-background",
          "md:relative md:h-[min(844px,calc(100dvh-6rem))] md:w-[390px] md:flex-none md:transform-gpu md:overflow-hidden md:rounded-[2.75rem] md:border-[10px] md:border-foreground md:shadow-2xl",
          className,
        )}
      >
        <div
          aria-hidden
          className="hidden md:absolute md:top-2 md:left-1/2 md:z-10 md:block md:h-5 md:w-24 md:-translate-x-1/2 md:rounded-full md:bg-foreground"
        />
        <div className="flex flex-1 flex-col md:h-full md:overflow-y-auto md:pt-8">{children}</div>
      </div>
    </div>
  );
}
