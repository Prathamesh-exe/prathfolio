"use client"

import { cva, type VariantProps } from "class-variance-authority"
import { Slot } from "radix-ui"
import * as React from "react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-none border-2 border-transparent font-mono text-xs font-bold tracking-wider whitespace-nowrap uppercase transition-[background-color,color,box-shadow,translate] duration-150 ease-out outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-foreground bg-primary text-primary-foreground shadow-[3px_3px_0_0_var(--shadow-ink)] hover:-translate-x-px hover:-translate-y-px hover:bg-primary/95 hover:shadow-[4px_4px_0_0_var(--shadow-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        secondary:
          "border-foreground bg-secondary text-secondary-foreground shadow-[3px_3px_0_0_var(--shadow-ink)] hover:-translate-x-px hover:-translate-y-px hover:bg-accent-muted hover:shadow-[4px_4px_0_0_var(--shadow-ink)] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
        destructive:
          "border-foreground bg-destructive text-white shadow-[3px_3px_0_0_var(--shadow-ink)] hover:bg-destructive/90",
        outline:
          "border-foreground bg-background text-foreground hover:bg-primary hover:text-primary-foreground",
        ghost:
          "border-transparent text-foreground hover:border-foreground hover:bg-accent-muted hover:text-accent-foreground",
        link: "border-0 text-foreground underline underline-offset-4 hover:decoration-2 active:translate-x-0 active:translate-y-0",
      },
      size: {
        default: "h-8 px-4",
        sm: "h-7 gap-1.5 px-3 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-10 px-6",
        icon: "size-8",
        "icon-xs": "size-6 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 [&_svg:not([class*='size-'])]:size-3.5",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
