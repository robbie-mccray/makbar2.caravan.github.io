import { FaRegStar, FaStar } from 'react-icons/fa6'

type StarsProps = {
  rating: number
}

/** Five stars, filled up to the rounded rating. */
export function Stars({ rating }: StarsProps) {
  const filled = Math.max(0, Math.min(5, Math.round(rating)))
  return (
    <span
      className="inline-flex gap-[3px] text-site-flame"
      role="img"
      aria-label={`${filled} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) =>
        i < filled ? <FaStar key={i} aria-hidden /> : <FaRegStar key={i} aria-hidden />,
      )}
    </span>
  )
}
