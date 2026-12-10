import type { ReactNode } from 'react'
import { FaArrowDown, FaArrowRight, FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import { locations } from '@/data/locations'
import { getReviewStats, type Review } from '@/lib/reviews'
import { handleHashLinkClick } from '@/lib/scroll'
import { Stars } from '@/components/ui/Stars'

type NextStepsProps = {
  /** All reviews, so the rating matches the hero badge and Google. */
  reviews: Review[]
  reviewsHref: string
  areasHref: string
  contactHref: string
}

// "Cheshire, Stockport, Knutsford, High Peak and Anglesey"
const areaList = new Intl.ListFormat('en-GB').format(locations.map((location) => location.name))

/** A charcoal bar of three next steps: read the reviews, see the areas, get in touch. */
export function NextSteps({ reviews, reviewsHref, areasHref, contactHref }: NextStepsProps) {
  const { average, count } = getReviewStats(reviews)

  return (
    <nav
      aria-label="Next steps"
      className="grid divide-y divide-white/12 overflow-hidden rounded-[14px] border border-white/8 bg-site-panel shadow-[0_18px_40px_rgb(0_0_0/0.28)] md:grid-cols-3 md:divide-x md:divide-y-0"
    >
      {count > 0 && (
        <StepLink href={reviewsHref} arrow={<FaArrowDown />}>
          <span className="text-[1.9rem] leading-none font-extrabold">{average.toFixed(1)}</span>
          <span className="grid gap-1">
            <Stars rating={average} />
            <span className="text-[0.95rem] font-semibold">Read my {count} Google reviews</span>
          </span>
        </StepLink>
      )}
      <StepLink href={areasHref} arrow={<FaArrowRight />}>
        <StepIcon>
          <FaLocationDot />
        </StepIcon>
        <span className="grid gap-0.5">
          <span className="text-[0.95rem] font-bold">Areas I cover</span>
          <span className="text-[0.88rem] leading-snug text-site-soft-text/85">{areaList}</span>
        </span>
      </StepLink>
      <StepLink href={contactHref} arrow={<FaArrowRight />}>
        <StepIcon>
          <FaEnvelope />
        </StepIcon>
        <span className="grid gap-0.5">
          <span className="text-[0.95rem] font-bold">Get in touch</span>
          <span className="text-[0.88rem] leading-snug text-site-soft-text/85">Email or call me to book</span>
        </span>
      </StepLink>
    </nav>
  )
}

function StepLink({ href, arrow, children }: { href: string; arrow: ReactNode; children: ReactNode }) {
  return (
    <a
      href={href}
      onClick={handleHashLinkClick}
      className="group flex items-center gap-3.5 px-6 py-5 text-white transition-colors hover:bg-white/4 focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none focus-visible:ring-inset"
    >
      <span className="flex min-w-0 grow items-center gap-3.5">{children}</span>
      <span className="shrink-0 text-site-accent transition-transform group-hover:translate-x-0.5" aria-hidden="true">
        {arrow}
      </span>
    </a>
  )
}

function StepIcon({ children }: { children: ReactNode }) {
  return (
    <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-[1.1rem] bg-site-green/30 text-site-mint transition-colors group-hover:bg-site-accent/15 group-hover:text-site-accent group-focus-visible:bg-site-accent/15 group-focus-visible:text-site-accent`} aria-hidden="true">
      {children}
    </span>
  )
}
