"use client"

import { createContext, useCallback, useContext, useState } from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

/*
 * Timeline (shadcn-style, built on Base UI's useRender).
 * Adapted from the ReUI timeline: renders as an ordered list by default
 * (<ol>/<li>), uses theme tokens only, and keeps decorative parts
 * (separator, indicator) hidden from assistive tech. Items up to `value`
 * are marked `data-completed`.
 */

type TimelineContextValue = {
  activeStep: number
  setActiveStep: (step: number) => void
}

const TimelineContext = createContext<TimelineContextValue | undefined>(
  undefined
)

function useTimeline() {
  const context = useContext(TimelineContext)
  if (!context) {
    throw new Error("useTimeline must be used within a Timeline")
  }
  return context
}

interface TimelineProps extends useRender.ComponentProps<"ol"> {
  defaultValue?: number
  value?: number
  onValueChange?: (value: number) => void
  orientation?: "horizontal" | "vertical"
}

function Timeline({
  defaultValue = 1,
  value,
  onValueChange,
  orientation = "vertical",
  className,
  render,
  ...props
}: TimelineProps) {
  const [internalStep, setInternalStep] = useState(defaultValue)

  const setActiveStep = useCallback(
    (step: number) => {
      if (value === undefined) setInternalStep(step)
      onValueChange?.(step)
    },
    [value, onValueChange]
  )

  const element = useRender({
    defaultTagName: "ol",
    render,
    props: mergeProps<"ol">(
      {
        className: cn(
          "group/timeline flex list-none data-[orientation=horizontal]:w-full data-[orientation=horizontal]:flex-row data-[orientation=vertical]:flex-col",
          className
        ),
        "data-orientation": orientation,
        "data-slot": "timeline",
      } as React.ComponentProps<"ol">,
      props
    ),
  })

  return (
    <TimelineContext.Provider
      value={{ activeStep: value ?? internalStep, setActiveStep }}
    >
      {element}
    </TimelineContext.Provider>
  )
}

interface TimelineItemProps extends useRender.ComponentProps<"li"> {
  step: number
}

function TimelineItem({ step, className, render, ...props }: TimelineItemProps) {
  const { activeStep } = useTimeline()

  return useRender({
    defaultTagName: "li",
    render,
    props: mergeProps<"li">(
      {
        className: cn(
          "group/timeline-item relative flex flex-1 flex-col gap-0.5 group-data-[orientation=vertical]/timeline:ms-8 group-data-[orientation=horizontal]/timeline:mt-8 group-data-[orientation=horizontal]/timeline:not-last:pe-8 group-data-[orientation=vertical]/timeline:not-last:pb-6 has-[+[data-completed]]:**:data-[slot=timeline-separator]:bg-primary",
          className
        ),
        "data-completed": step <= activeStep || undefined,
        "data-slot": "timeline-item",
      } as React.ComponentProps<"li">,
      props
    ),
  })
}

function TimelineHeader({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      { className: cn(className), "data-slot": "timeline-header" } as React.ComponentProps<"div">,
      props
    ),
  })
}

function TimelineSeparator({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "aria-hidden": true,
        className: cn(
          "absolute self-start bg-border group-last/timeline-item:hidden group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:h-0.5 group-data-[orientation=horizontal]/timeline:w-[calc(100%-1rem-0.25rem)] group-data-[orientation=horizontal]/timeline:translate-x-4.5 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:-left-6 group-data-[orientation=vertical]/timeline:h-[calc(100%-1rem-0.25rem)] group-data-[orientation=vertical]/timeline:w-0.5 group-data-[orientation=vertical]/timeline:-translate-x-1/2 group-data-[orientation=vertical]/timeline:translate-y-4.5",
          className
        ),
        "data-slot": "timeline-separator",
      } as React.ComponentProps<"div">,
      props
    ),
  })
}

function TimelineIndicator({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        "aria-hidden": true,
        className: cn(
          "absolute flex size-4 items-center justify-center rounded-full border-2 border-muted-foreground/50 bg-background group-data-completed/timeline-item:border-primary group-data-completed/timeline-item:bg-primary group-data-completed/timeline-item:text-primary-foreground group-data-[orientation=horizontal]/timeline:-top-6 group-data-[orientation=horizontal]/timeline:left-0 group-data-[orientation=horizontal]/timeline:-translate-y-1/2 group-data-[orientation=vertical]/timeline:top-0 group-data-[orientation=vertical]/timeline:-left-6 group-data-[orientation=vertical]/timeline:-translate-x-1/2",
          className
        ),
        "data-slot": "timeline-indicator",
      } as React.ComponentProps<"div">,
      props
    ),
  })
}

function TimelineDate({ className, render, ...props }: useRender.ComponentProps<"span">) {
  return useRender({
    defaultTagName: "span",
    render,
    props: mergeProps<"span">(
      {
        className: cn(
          "mb-1 block text-sm font-medium text-muted-foreground",
          className
        ),
        "data-slot": "timeline-date",
      } as React.ComponentProps<"span">,
      props
    ),
  })
}

function TimelineTitle({ className, render, ...props }: useRender.ComponentProps<"h3">) {
  return useRender({
    defaultTagName: "h3",
    render,
    props: mergeProps<"h3">(
      {
        className: cn("text-base font-semibold text-foreground", className),
        "data-slot": "timeline-title",
      } as React.ComponentProps<"h3">,
      props
    ),
  })
}

function TimelineContent({ className, render, ...props }: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    render,
    props: mergeProps<"div">(
      {
        className: cn("text-base text-muted-foreground", className),
        "data-slot": "timeline-content",
      } as React.ComponentProps<"div">,
      props
    ),
  })
}

export {
  Timeline,
  TimelineContent,
  TimelineDate,
  TimelineHeader,
  TimelineIndicator,
  TimelineItem,
  TimelineSeparator,
  TimelineTitle,
  useTimeline,
}
