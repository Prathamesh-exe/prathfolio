import { USER } from "@/features/portfolio/data/user"
import { FlipSentences } from "@/registry/components/flip-sentences"

import { VerifiedIcon } from "./verified-icon"

export function ProfileHeader() {
  return (
    <div className="screen-line-after relative flex flex-col items-start gap-2 border-x-2 border-edge px-4 pb-5 sm:flex-row sm:items-end sm:gap-4">
      <div className="relative z-10 -mt-16 size-32 shrink-0 overflow-hidden border-2 border-foreground bg-background shadow-[4px_4px_0_0_var(--shadow-ink)] sm:-mt-20 sm:size-40">
        <img
          className="size-full object-cover object-top contrast-125 grayscale select-none"
          alt={`${USER.displayName}'s avatar`}
          src={USER.avatar}
          fetchPriority="high"
        />
      </div>

      <div className="flex flex-col items-start sm:pb-1">
        <div className="flex items-center gap-2">
          <h1 className="font-mono text-3xl font-black tracking-[-0.06em] uppercase">
            {USER.displayName}
          </h1>

          <VerifiedIcon
            className="size-4.5 text-info select-none"
            aria-label="Verified"
          />
        </div>

        <FlipSentences
          className="mt-1 font-mono text-xs font-bold tracking-[0.08em] text-balance text-muted-foreground uppercase"
          variants={{
            initial: { y: -10, opacity: 0 },
            animate: { y: -1, opacity: 1 },
            exit: { y: 10, opacity: 0 },
          }}
        >
          {USER.flipSentences}
        </FlipSentences>
      </div>
    </div>
  )
}
