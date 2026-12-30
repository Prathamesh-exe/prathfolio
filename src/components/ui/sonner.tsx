"use client"

import { useTheme } from "next-themes"
import type { ToasterProps } from "sonner"
import { Toaster as Sonner } from "sonner"

import { cn } from "@/lib/utils"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: cn(
            "group-[.toaster]:border-2! group-[.toaster]:border-foreground! group-[.toaster]:bg-popover! group-[.toaster]:font-mono! group-[.toaster]:text-xs! group-[.toaster]:text-popover-foreground!",
            "group-[.toaster]:shadow-[4px_4px_0_0_var(--shadow-ink)]!"
          ),
        },
      }}
      style={
        {
          "--normal-bg": "var(--cd-popover)",
          "--normal-text": "var(--cd-popover-foreground)",
          "--normal-border": "var(--cd-border)",
          "--border-radius": "0px",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
