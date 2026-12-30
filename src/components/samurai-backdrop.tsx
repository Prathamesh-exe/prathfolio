const PETAL_PATH =
  "M0 -11 C6 -9 11 -3 8 5 C5 11 -5 11 -8 5 C-11 -3 -6 -9 0 -11 Z"

const PETALS = [
  { x: 198, y: 132, r: -24, s: 0.9, o: 0.3 },
  { x: 244, y: 326, r: 38, s: 0.65, o: 0.22 },
  { x: 184, y: 566, r: -58, s: 1.02, o: 0.26 },
  { x: 228, y: 770, r: 18, s: 0.8, o: 0.2 },
  { x: 1238, y: 148, r: 42, s: 0.86, o: 0.28 },
  { x: 1194, y: 342, r: -14, s: 0.68, o: 0.2 },
  { x: 1254, y: 534, r: 64, s: 1.08, o: 0.24 },
  { x: 1206, y: 748, r: -38, s: 0.74, o: 0.2 },
  { x: 430, y: 96, r: 16, s: 0.62, o: 0.11 },
  { x: 1016, y: 112, r: -32, s: 0.68, o: 0.11 },
  { x: 772, y: 858, r: 26, s: 0.64, o: 0.11 },
  { x: 506, y: 560, r: -22, s: 0.52, o: 0.09 },
  { x: 954, y: 636, r: 48, s: 0.54, o: 0.09 },
] as const

function Blossom({
  x,
  y,
  scale = 1,
  rotate = 0,
  opacity = 1,
}: {
  x: number
  y: number
  scale?: number
  rotate?: number
  opacity?: number
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}
      opacity={opacity}
      fill="currentColor"
    >
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-6.2"
          rx="4.4"
          ry="6.6"
          transform={`rotate(${angle})`}
        />
      ))}
      <circle r="2.1" fill="var(--background)" />
      <circle r="0.85" />
    </g>
  )
}

function BlossomBranch({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 280 580"
    >
      <g
        className="text-foreground/35"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M8 576 C44 520 28 468 70 418 C104 378 138 362 158 318 C176 278 168 236 214 190 C228 176 244 166 262 160"
          strokeWidth="8"
        />
        <path d="M68 422 C108 406 134 374 136 340" strokeWidth="5" />
        <path d="M148 338 C116 326 86 294 78 250" strokeWidth="4.5" />
        <path d="M188 234 C164 222 148 194 146 164" strokeWidth="4" />
        <path d="M102 386 C80 382 56 362 44 334" strokeWidth="3.5" />
        <path d="M222 184 C242 190 258 204 268 222" strokeWidth="3" />
        <path d="M126 300 C148 286 166 282 186 284" strokeWidth="3" />
        <path d="M88 282 C72 270 62 252 60 236" strokeWidth="2.5" />
        <path d="M160 328 C176 342 198 348 214 344" strokeWidth="2.5" />
      </g>

      <g className="text-primary">
        <Blossom x={78} y={250} scale={1.15} rotate={10} />
        <Blossom x={98} y={278} scale={0.8} rotate={35} opacity={0.9} />
        <Blossom x={60} y={236} scale={0.85} rotate={60} />
        <Blossom x={136} y={340} scale={1.05} rotate={20} />
        <Blossom x={116} y={318} scale={0.7} rotate={0} opacity={0.85} />
        <Blossom x={158} y={318} scale={0.85} rotate={45} />
        <Blossom x={186} y={284} scale={0.75} rotate={15} opacity={0.9} />
        <Blossom x={214} y={190} scale={1.1} rotate={30} />
        <Blossom x={146} y={164} scale={0.9} rotate={10} />
        <Blossom x={182} y={214} scale={0.65} rotate={70} opacity={0.85} />
        <Blossom x={262} y={160} scale={0.8} rotate={50} />
        <Blossom x={44} y={334} scale={0.85} rotate={15} />
        <Blossom x={70} y={418} scale={0.75} rotate={40} opacity={0.9} />
        <Blossom x={214} y={344} scale={0.7} rotate={20} opacity={0.85} />
        <circle cx="126" cy="300" r="2.8" fill="currentColor" opacity="0.8" />
        <circle cx="188" cy="234" r="2.5" fill="currentColor" opacity="0.75" />
        <circle cx="88" cy="282" r="2.3" fill="currentColor" opacity="0.7" />
      </g>
    </svg>
  )
}

export function SamuraiBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Rising sun */}
      <div
        className="absolute top-24 hidden size-60 border-2 border-primary/30 bg-primary/10 xl:block"
        style={{
          right: "calc((100vw - 768px) / 2 - 252px)",
          borderRadius: "9999px",
        }}
      >
        <div className="absolute inset-4 rounded-full border border-primary/25" />
      </div>

      {/* Blossom branches anchored in the side margins */}
      <div
        className="absolute top-[16%] hidden w-[260px] opacity-90 xl:block"
        style={{ left: "max(-24px, calc((100vw - 768px) / 2 - 244px))" }}
      >
        <BlossomBranch className="h-auto w-full" />
      </div>
      <div
        className="absolute bottom-[7%] hidden w-[270px] -scale-x-100 opacity-90 xl:block"
        style={{ right: "max(-24px, calc((100vw - 768px) / 2 - 244px))" }}
      >
        <BlossomBranch className="h-auto w-full" />
      </div>

      {/* Drifting petals */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 size-full text-primary"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 900"
      >
        <g fill="currentColor">
          {PETALS.map((petal, index) => (
            <path
              key={index}
              d={PETAL_PATH}
              opacity={petal.o}
              transform={`translate(${petal.x} ${petal.y}) rotate(${petal.r}) scale(${petal.s})`}
            />
          ))}
        </g>
      </svg>

      {/* A small hanko-style seal */}
      <div
        className="absolute bottom-8 hidden size-9 -rotate-6 items-center justify-center border-2 border-primary/60 font-serif text-lg text-primary/70 xl:flex"
        style={{ left: "max(20px, calc((100vw - 768px) / 2 - 218px))" }}
      >
        侍
      </div>
    </div>
  )
}
