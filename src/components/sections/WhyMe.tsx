import type { ReactNode } from 'react'
import type { Reason } from '@/data/reasons'

type WhyMeProps = {
  id?: string
  kicker?: string
  title: string
  intro?: string
  reasons: Reason[]
  /** Shown under the cards, e.g. <NextSteps />. */
  footer?: ReactNode
}

/**
 * "Why work with me": every reason at once, in charcoal cards on a green band.
 * Orange text is too faint on the green, so the kicker is white and only its
 * rules are orange.
 */
export function WhyMe({ id, kicker, title, intro, reasons, footer }: WhyMeProps) {
  const titleId = id ? `${id}-title` : undefined

  return (
    <section id={id} aria-labelledby={titleId} className="bg-site-green py-[clamp(3.5rem,8vw,5.5rem)]">
      <div className="site-container">
        <div className="mx-auto mb-9 max-w-[720px] text-center">
          {kicker && (
            <p className="mb-3 inline-flex items-center gap-2.5 text-[0.8rem] font-bold tracking-[0.12em] text-white uppercase">
              <span className="h-0.5 w-6 rounded-full bg-site-accent" aria-hidden="true" />
              {kicker}
              <span className="h-0.5 w-6 rounded-full bg-site-accent" aria-hidden="true" />
            </p>
          )}
          <h2 id={titleId} className="m-0 text-balance text-[length:clamp(1.9rem,3.4vw,2.75rem)] leading-[1.08] font-display font-semibold tracking-[-0.005em] text-white">
            {title}
          </h2>
          {intro && <p className="mx-auto mt-4 mb-0 max-w-[60ch] text-[1.05rem] leading-relaxed text-white">{intro}</p>}
        </div>

        {/* auto-rows-fr gives every row, and so every card, the same height.
            Phones stack one card per row, so they keep their natural heights. */}
        <ul className="m-0 grid list-none gap-4 p-0 sm:auto-rows-fr sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
          {reasons.map(({ icon: Icon, title: reasonTitle, text }) => (
            <li key={reasonTitle} className="flex">
              <article className="group flex w-full gap-4 rounded-xl border border-white/8 bg-site-panel p-6 shadow-[0_18px_40px_rgb(0_0_0/0.28)] transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-site-accent/50">
                <span
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-site-green/30 text-[1.35rem] text-site-mint transition-colors duration-300 group-hover:bg-site-accent/15 group-hover:text-site-accent"
                  aria-hidden="true"
                >
                  <Icon />
                </span>
                <div className="grid content-start gap-2">
                  <h3 className="m-0 text-[1.25rem] leading-tight font-display font-semibold">{reasonTitle}</h3>
                  <p className="m-0 leading-relaxed text-site-soft-text/90">{text}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>

        {footer && <div className="mt-8">{footer}</div>}
      </div>
    </section>
  )
}
