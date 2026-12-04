"use client"

import { usePreferences } from "@/lib/store/preferences"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const theme = usePreferences((s) => s.theme)

  return (
    <Sonner
      theme={theme}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4 text-success" aria-hidden />
        ),
        info: (
          <InfoIcon className="size-4 text-info" aria-hidden />
        ),
        warning: (
          <TriangleAlertIcon className="size-4 text-warning-foreground dark:text-warning" aria-hidden />
        ),
        error: (
          <OctagonXIcon className="size-4 text-danger" aria-hidden />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" aria-hidden />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
