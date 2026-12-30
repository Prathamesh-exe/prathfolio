import { Slot } from "radix-ui"
import React from "react"

import { cn } from "@/lib/utils"

function Panel({ className, ...props }: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="panel"
      className={cn("relative border-x-2 border-b-2 border-edge", className)}
      {...props}
    />
  )
}

function PanelHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="panel-header"
      className={cn(
        "relative border-b-2 border-edge px-4 after:absolute after:bottom-[-2px] after:left-4 after:h-[2px] after:w-12 after:bg-primary",
        className
      )}
      {...props}
    />
  )
}

function PanelTitle({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"h2"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "h2"

  return (
    <Comp
      data-slot="panel-title"
      className={cn(
        "font-mono text-3xl font-black tracking-[-0.06em] uppercase",
        className
      )}
      {...props}
    />
  )
}

function PanelTitleSup({ className, ...props }: React.ComponentProps<"sup">) {
  return (
    <sup
      className={cn(
        "-top-[1.1em] ml-2 inline-flex items-center border-2 border-foreground bg-primary px-1.5 py-0.5 font-mono text-[10px] leading-none font-bold text-primary-foreground tabular-nums select-none",
        className
      )}
      {...props}
    />
  )
}

function PanelContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="panel-body" className={cn("p-4", className)} {...props} />
  )
}

export { Panel, PanelContent, PanelHeader, PanelTitle, PanelTitleSup }
