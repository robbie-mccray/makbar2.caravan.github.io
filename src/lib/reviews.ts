import reviewsData from '@/data/reviews.json'

export type Review = {
  reviewer: string
  rating: number
  date: string
  review?: string | null
  owner_response?: string | null
  owner_response_date?: string | null
}

export const reviews: Review[] = reviewsData

/** Average rating (0 if none) and the number of reviews. */
export function getReviewStats(list: Review[]) {
  const rated = list.filter((r) => Number.isFinite(r.rating))
  const average = rated.length
    ? rated.reduce((total, r) => total + r.rating, 0) / rated.length
    : 0
  return { average, count: list.length }
}

/**
 * Shortens text to at most `max` characters, cutting at a word break and
 * adding an ellipsis. `truncated` says whether anything was cut.
 */
export function truncateText(text: string, max: number) {
  const clean = text.trim()
  if (clean.length <= max) return { text: clean, truncated: false }
  const cut = clean.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  const shortened = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(/[\s,.;:!?-]+$/, '')
  return { text: `${shortened}…`, truncated: true }
}

/** Up to two initials for the avatar circle. */
export function getInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')
}
