import { LinkIcon } from "lucide-react"
import { Slot } from "radix-ui"
import React from "react"

import { cn } from "@/lib/utils"

function Prose({
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="prose"
      className={cn(
        "prose max-w-none prose-zinc dark:prose-invert",
        "prose-headings:font-mono prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-balance prose-headings:uppercase",
        "prose-a:font-semibold prose-a:wrap-break-word prose-a:text-foreground prose-a:underline prose-a:decoration-2 prose-a:underline-offset-4",
        "prose-code:border prose-code:border-foreground/50 prose-code:bg-secondary prose-code:px-1 prose-code:py-0.5 prose-code:text-sm prose-code:font-medium prose-code:before:content-none prose-code:after:content-none",
        "prose-strong:font-bold",
        "prose-hr:border-2 prose-hr:border-edge",
        "prose-blockquote:border-s-2 prose-blockquote:border-foreground prose-blockquote:[&_p:first-of-type]:before:content-none prose-blockquote:[&_p:last-of-type]:after:content-none",
        className
      )}
      {...props}
    />
  )
}

function ProseMono({
  className,
  ...props
}: React.ComponentProps<typeof Prose>) {
  return (
    <Prose
      className={cn("prose-sm font-mono text-[var(--body-text)]", className)}
      {...props}
    />
  )
}

function Code({ className, ...props }: React.ComponentProps<"code">) {
  const isCodeBlock = "data-language" in props

  return (
    <code
      data-slot={isCodeBlock ? "code-block" : "code-inline"}
      className={cn(
        !isCodeBlock &&
          "not-prose border border-foreground/50 bg-secondary px-1.5 py-0.5 font-mono text-sm whitespace-pre-wrap",
        className
      )}
      {...props}
    />
  )
}

type HeadingTypes = "h1" | "h2" | "h3" | "h4" | "h5" | "h6"
type HeadingProps<T extends HeadingTypes> = React.ComponentProps<T> & {
  as?: T
}

function Heading<T extends HeadingTypes = "h1">({
  as,
  className,
  ...props
}: HeadingProps<T>): React.ReactElement {
  const Comp = as ?? "h1"

  if (!props.id) {
    return <Comp className={className} {...props} />
  }

  return (
    <Comp
      className={cn("flex flex-row items-center gap-2", className)}
      {...props}
    >
      <a href={`#${props.id}`} className="peer not-prose">
        {props.children}
      </a>

      <LinkIcon
        className="size-4 shrink-0 translate-y-px text-muted-foreground opacity-0 transition-opacity peer-hover:opacity-100"
        aria-label="Link to section"
      />
    </Comp>
  )
}

export { Code, Heading, Prose, ProseMono }
