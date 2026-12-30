import type { Metadata } from "next"

import { ContactForm } from "@/features/portfolio/components/contact-form"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch about AI engineering roles, agent systems, collaborations, or questions.",
}

export default function ContactPage() {
  return (
    <div className="min-h-svh">
      <div className="mx-auto md:max-w-3xl">
        <div className="screen-line-before screen-line-after border-x-2 border-edge bg-background">
          <div className="screen-line-after px-4">
            <h1 className="font-mono text-3xl font-black tracking-[-0.06em] uppercase">
              Contact Me
            </h1>
          </div>

          <div className="p-4">
            <ContactForm />
          </div>
        </div>

        <div className="h-8" />
      </div>
    </div>
  )
}
