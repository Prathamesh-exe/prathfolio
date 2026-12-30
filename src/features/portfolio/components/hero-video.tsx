export function HeroVideo() {
  return (
    <div className="relative h-52 overflow-hidden border-x-2 border-b-2 border-edge bg-foreground select-none sm:h-72 md:h-80">
      <video
        className="block size-full object-cover object-center contrast-125 grayscale"
        src="/videos/hero.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
      />
    </div>
  )
}
