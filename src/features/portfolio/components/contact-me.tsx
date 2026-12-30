"use client"

import { Mail, MapPin } from "lucide-react"
import { toast } from "sonner"

import { USER } from "@/features/portfolio/data/user"
import { CopyButton } from "@/registry/components/copy-button"

import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel"

export function ContactMe() {
  // Decode email from base64
  const email = atob(USER.email)

  const handleEmailClick = () => {
    toast.success("Opening email client...")
  }

  return (
    <Panel id="contact">
      <PanelHeader>
        <PanelTitle>Contact Me</PanelTitle>
      </PanelHeader>

      <PanelContent>
        <div className="space-y-4">
          <div className="group flex items-start gap-3">
            <Mail className="mt-1 size-5 shrink-0 text-foreground" />
            <div className="flex flex-1 flex-col gap-1">
              <span className="font-mono text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                Email
              </span>
              <a
                href={`mailto:${email}`}
                onClick={handleEmailClick}
                className="font-mono text-sm font-semibold text-foreground underline decoration-2 underline-offset-4 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {email}
              </a>
            </div>
            <div className="opacity-0 transition-opacity group-hover:opacity-100">
              <CopyButton
                className="text-muted-foreground"
                variant="ghost"
                size="icon-xs"
                text={email}
                onCopySuccess={() => toast.success("Email copied to clipboard")}
              />
            </div>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="mt-1 size-5 shrink-0 text-foreground" />
            <div className="flex flex-col gap-1">
              <span className="font-mono text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                Location
              </span>
              <span className="font-mono text-sm font-semibold text-foreground">
                {USER.address}
              </span>
            </div>
          </div>
        </div>
      </PanelContent>
    </Panel>
  )
}
