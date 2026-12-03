import type { ReactNode } from 'react'

type SectionHeadingProps = {
  /** Small label above the title. */
  kicker?: string
  title: ReactNode
  /** id for the <h2>, so the section can be labelled by it. */
  titleId?: string
  intro?: ReactNode
  /** Shown to the right on wide screens, e.g. a "View all" link or carousel arrows. */
  aside?: ReactNode
}

/** The kicker, title and intro that open each homepage section. */
export function SectionHeading({ kicker, title, titleId, intro, aside }: SectionHeadingProps) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
      <div className="max-w-[640px] min-w-0">
        {kicker && (
          <p className="mb-3 inline-flex items-center gap-2.5 text-[0.8rem] font-bold tracking-[0.12em] text-site-accent uppercase">
            <span className="h-0.5 w-6 rounded-full bg-site-accent" aria-hidden="true" />
            {kicker}
          </p>
        )}
        <h2 id={titleId} className="m-0 text-balance text-[length:clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] font-display font-semibold tracking-[-0.005em]">
          {title}
        </h2>
        {intro && <p className="mt-4 mb-0 max-w-[60ch] text-[1.05rem] leading-relaxed text-site-soft-text/90">{intro}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </div>
  )
}
