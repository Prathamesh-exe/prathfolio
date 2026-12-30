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
        <div className="content-surface relative border-x-2 border-b-2 border-edge">
          <div className="relative border-b-2 border-edge px-4 after:absolute after:bottom-[-2px] after:left-4 after:h-[2px] after:w-12 after:bg-primary">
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
