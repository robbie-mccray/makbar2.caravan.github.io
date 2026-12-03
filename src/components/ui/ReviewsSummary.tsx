import { getReviewStats, type Review } from '@/lib/reviews'
import { Stars } from '@/components/ui/Stars'

type ReviewsSummaryProps = {
  reviews: Review[]
  /** "overlay" for a frosted badge over a photo or video; "inline" in the page. */
  placement?: 'overlay' | 'inline'
}

export function ReviewsSummary({ reviews, placement = 'inline' }: ReviewsSummaryProps) {
  const { average, count } = getReviewStats(reviews)

  const classes = [
    'grid min-w-[176px] gap-1 rounded-lg border border-site-accent/50 bg-site-green/22 px-4 py-3.5',
  ]
  if (placement === 'overlay') {
    classes.push('shadow-[0_18px_42px_rgba(0,0,0,0.28)] backdrop-blur-[10px]')
  }

  return (
    <div className={classes.join(' ')}>
      <span className="text-[2rem] leading-none font-extrabold text-white">{average.toFixed(1)}</span>
      <Stars rating={average} />
      <span className="text-[0.92rem] text-[#dce8e2]">
        {count ? `${count} Google reviews` : 'Reviews unavailable'}
      </span>
    </div>
  )
}
