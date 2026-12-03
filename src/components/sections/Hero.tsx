import { useEffect, useRef, useState, type ReactNode } from 'react'
import { FaPause, FaPlay } from 'react-icons/fa6'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

export type HeroVideo = {
  /** Path under public/, e.g. '/media/hero.mp4'. Muted, looping, ideally under 3 MB. */
  src: string
  /** Still frame shown before the video loads and when motion is reduced. */
  poster?: string
}

type HeroProps = {
  /** Section id, so nav links can point at it. */
  id?: string
  eyebrow?: string
  /** The headline; wrap a phrase in <span className="text-site-accent"> to light it up. */
  title: ReactNode
  copy?: string
  video?: HeroVideo
  /** Short trust points shown under the buttons. */
  points?: string[]
  /** Shown bottom right on desktop, e.g. <ReviewsSummary placement="overlay" />. */
  badge?: ReactNode
  /** Shown under the copy, e.g. <ActionButtons />. */
  actions?: ReactNode
}

export function Hero({ id, eyebrow, title, copy, video, points, badge, actions }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  // The video plays unless the visitor prefers reduced motion; either way the
  // button lets them change it (WCAG 2.2.2: moving content needs a pause).
  const reduceMotion = usePrefersReducedMotion()
  const [playChoice, setPlayChoice] = useState<boolean | null>(null)
  const [videoFailed, setVideoFailed] = useState(false)
  const isPlaying = playChoice ?? !reduceMotion
  const hasVideo = Boolean(video) && !videoFailed

  useEffect(() => {
    const el = videoRef.current
    if (!el) return
    if (isPlaying) el.play().catch(() => undefined)
    else el.pause()
  }, [isPlaying, hasVideo])

  return (
    <section
      className="relative isolate flex min-h-svh items-center overflow-hidden bg-[#14181a] pt-32 pb-16 lg:pt-40"
      id={id}
    >
      {hasVideo && video ? (
        <video
          ref={videoRef}
          className="absolute inset-0 -z-20 size-full object-cover brightness-[0.78]"
          src={video.src}
          poster={video.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
        />
      ) : (
        // Fallback when there is no video file (yet): a dusk-toned ground.
        <div
          className="absolute inset-0 -z-20 bg-[radial-gradient(90%_70%_at_75%_30%,#2f4a3d_0%,transparent_70%),linear-gradient(160deg,#26302c_0%,#14181a_80%)]"
          aria-hidden="true"
        />
      )}

      {/* Shade behind the text on the left, a fade into the page at the
          bottom, and a faint firelight glow rising from below. */}
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(20_24_26/0.82)_0%,rgb(20_24_26/0.55)_45%,rgb(20_24_26/0.1)_100%),linear-gradient(0deg,var(--color-site-panel)_0%,transparent_22%),radial-gradient(110%_55%_at_30%_112%,rgb(242_145_58/0.3)_0%,transparent_62%)]"
        aria-hidden="true"
      />

      {hasVideo && (
        <button
          type="button"
          className="absolute right-4 bottom-4 z-10 inline-flex size-10 items-center justify-center rounded-full border border-white/40 bg-black/45 text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-black/65 focus-visible:ring-4 focus-visible:ring-white/50 focus-visible:outline-none"
          aria-label={isPlaying ? 'Pause background video' : 'Play background video'}
          title={isPlaying ? 'Pause background video' : 'Play background video'}
          onClick={() => setPlayChoice(!isPlaying)}
        >
          {isPlaying ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" />}
        </button>
      )}

      <div className="site-container grid items-end gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]">
        <div className="min-w-0">
          {eyebrow && (
            <p className="mb-4 inline-flex items-center gap-2.5 text-[0.82rem] font-bold tracking-[0.12em] text-site-accent uppercase">
              <span className="h-0.5 w-8 rounded-full bg-site-accent" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="mb-6 max-w-[14ch] text-balance text-[length:clamp(2.5rem,6.4vw,5rem)] leading-[0.98] font-display font-[650] tracking-[-0.015em]">
            {title}
          </h1>
          {copy && <p className="mb-8 max-w-[52ch] text-[1.15rem] leading-relaxed text-site-soft-text">{copy}</p>}
          {actions}
          {points && points.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[0.95rem] text-site-soft-text">
              {points.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-site-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
        {badge && <div className="justify-self-start lg:justify-self-end">{badge}</div>}
      </div>
    </section>
  )
}
