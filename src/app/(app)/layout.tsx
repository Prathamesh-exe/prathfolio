import dynamic from "next/dynamic"

import { SiteHeader } from "@/components/site-header"

const ScrollToTop = dynamic(() =>
  import("@/components/scroll-to-top").then((mod) => mod.ScrollToTop)
)

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed h-0 w-0 overflow-hidden"
      >
        <defs>
          <filter id="warm-tech-icon-tint" colorInterpolationFilters="sRGB">
            <feFlood
              result="color"
              style={{ floodColor: "var(--tech-icon-color)" }}
            />
            <feComposite in="color" in2="SourceAlpha" operator="in" />
          </filter>
        </defs>
      </svg>
      <SiteHeader />
      <main className="max-w-screen overflow-x-hidden px-2">{children}</main>
      <ScrollToTop />
    </>
  )
}
