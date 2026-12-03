import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { FaChevronLeft, FaChevronRight, FaExpand, FaGoogle, FaReply, FaXmark } from 'react-icons/fa6'
import { getInitials, truncateText, type Review } from '@/lib/reviews'
import { Carousel } from '@/components/ui/Carousel'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stars } from '@/components/ui/Stars'

type ReviewsCarouselProps = {
  reviews: Review[]
  /** Section id, so nav links can point at it. */
  id?: string
  kicker?: string
  title: string
  /** Link for the "View on Google" button; the button is hidden without it. */
  googleUrl?: string
  /** Name shown on owner replies. */
  ownerName?: string
  /** Characters of review text shown on a card before it is cut off. */
  previewLength?: number
}

export function ReviewsCarousel({
  reviews,
  id,
  kicker,
  title,
  googleUrl,
  ownerName = 'Todd',
  previewLength = 170,
}: ReviewsCarouselProps) {
  // Only reviews with written text get a card.
  // Only written 5-star reviews are shown as cards.
  const written = reviews.filter((review) => review.rating === 5 && review.review?.trim())
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const titleId = id ? `${id}-title` : undefined

  return (
    <section className="bg-site-panel py-[clamp(3rem,6.5vw,4.5rem)] text-white" id={id} aria-labelledby={titleId}>
      <div className="site-container">
        <SectionHeading kicker={kicker} title={title} titleId={titleId} />

        {written.length === 0 ? (
          <p className="m-0 rounded-lg border border-white/8 bg-site-dark p-[18px] text-site-soft-text">Reviews are not available right now.</p>
        ) : (
          <Carousel
            label={title}
            itemNoun="reviews"
            extra={
              googleUrl && (
                <a
                  className="mr-2 inline-flex items-center gap-2 rounded-md font-bold text-white underline decoration-white/35 decoration-2 underline-offset-[6px] hover:decoration-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
                  href={googleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGoogle aria-hidden />
                  <span>View on Google</span>
                </a>
              )
            }
          >
            {written.map((review, i) => (
              <ReviewCard
                key={`${review.reviewer}-${i}`}
                review={review}
                ownerName={ownerName}
                previewLength={previewLength}
                onOpen={() => setOpenIndex(i)}
              />
            ))}
          </Carousel>
        )}
      </div>

      <ReviewDialog
        reviews={written}
        index={openIndex}
        ownerName={ownerName}
        onChange={setOpenIndex}
      />
    </section>
  )
}

type ReviewCardProps = {
  review: Review
  ownerName: string
  previewLength: number
  onOpen: () => void
}

function ReviewCard({ review, ownerName, previewLength, onOpen }: ReviewCardProps) {
  const preview = truncateText(review.review ?? '', previewLength)
  const hasMore = preview.truncated || Boolean(review.owner_response)

  return (
    <article className="flex w-full flex-col gap-4 rounded-xl border border-white/8 bg-site-dark p-6 shadow-[0_18px_40px_rgba(0,0,0,0.18)]">
      <ReviewerLine review={review} />
      <Stars rating={review.rating} />
      <p className="m-0 leading-[1.6] wrap-break-word text-site-soft-text">“{preview.text}”</p>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
        {review.owner_response ? (
          <span className="inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-site-mint">
            <FaReply aria-hidden /> {ownerName} replied
          </span>
        ) : (
          <span />
        )}
        {hasMore && (
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-2 rounded-md px-1 py-1 text-[0.92rem] font-bold text-white underline decoration-site-accent decoration-2 underline-offset-[5px] hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
            aria-label={`Read ${review.reviewer}’s full review`}
          >
            <FaExpand aria-hidden className="text-[0.8rem]" />
            Read full review
          </button>
        )}
      </div>
    </article>
  )
}

function ReviewerLine({ review, large = false }: { review: Review; large?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className={`inline-flex shrink-0 items-center justify-center rounded-full bg-site-green font-extrabold text-white ${large ? 'size-13 text-[1.1rem]' : 'size-11'}`}
        aria-hidden
      >
        {getInitials(review.reviewer) || 'CC'}
      </div>
      <div className="min-w-0">
        <h3 className={`m-0 leading-[1.2] font-extrabold wrap-break-word ${large ? 'text-[1.3rem]' : 'text-base'}`}>{review.reviewer}</h3>
        <p className="mt-0.5 mb-0 text-[0.88rem] text-site-soft-text/70">{review.date}</p>
      </div>
    </div>
  )
}

type ReviewDialogProps = {
  reviews: Review[]
  /** Which review is open, or null when closed. */
  index: number | null
  ownerName: string
  onChange: (index: number | null) => void
}

/** The enlarged review: full text and the owner's reply, in a modal dialog. */
function ReviewDialog({ reviews, index, ownerName, onChange }: ReviewDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const review = index === null ? null : reviews[index]

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (review && !dialog.open) dialog.showModal()
    if (!review && dialog.open) dialog.close()
  }, [review])

  // A click on the dimmed backdrop (outside the panel) closes it.
  const onBackdropClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) onChange(null)
  }

  const step = (direction: 1 | -1) => {
    if (index === null) return
    onChange((index + direction + reviews.length) % reviews.length)
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={() => onChange(null)}
      onClick={onBackdropClick}
      aria-labelledby="review-dialog-title"
      className="m-auto max-h-[min(88svh,760px)] w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-white/10 bg-site-panel p-0 text-white shadow-[0_30px_80px_rgba(0,0,0,0.5)] backdrop:bg-black/70 backdrop:backdrop-blur-sm"
    >
      {review && (
        <div className="flex max-h-[min(88svh,760px)] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-white/8 px-6 pt-6 pb-5">
            <div className="grid gap-3">
              <h2 id="review-dialog-title" className="sr-only">
                Review from {review.reviewer}
              </h2>
              <ReviewerLine review={review} large />
              <Stars rating={review.rating} />
            </div>
            <button
              type="button"
              onClick={() => onChange(null)}
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[1.15rem] text-white hover:border-site-accent hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
              aria-label="Close review"
            >
              <FaXmark aria-hidden />
            </button>
          </div>

          <div className="grid gap-5 overflow-y-auto px-6 py-6">
            <p className="m-0 text-[1.08rem] leading-[1.7] wrap-break-word text-site-soft-text">“{review.review}”</p>
            {review.owner_response && (
              <div className="rounded-r-lg border-l-[3px] border-site-accent bg-site-accent/10 px-4 py-3.5">
                <span className="mb-1 flex flex-wrap items-baseline gap-x-2 text-[0.9rem] font-extrabold text-site-accent">
                  <span className="inline-flex items-center gap-1.5">
                    <FaReply aria-hidden /> {ownerName} replied
                  </span>
                  {review.owner_response_date && (
                    <span className="font-normal text-site-soft-text/70">{review.owner_response_date}</span>
                  )}
                </span>
                <p className="m-0 leading-[1.55] wrap-break-word text-site-soft-text">{review.owner_response}</p>
              </div>
            )}
          </div>

          {reviews.length > 1 && index !== null && (
            <div className="flex items-center justify-between gap-3 border-t border-white/8 px-6 py-4">
              <button type="button" onClick={() => step(-1)} className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 font-bold text-white hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none">
                <FaChevronLeft aria-hidden /> Previous
              </button>
              <span className="text-[0.9rem] text-site-soft-text/75 tabular-nums" aria-live="polite">
                {index + 1} of {reviews.length}
              </span>
              <button type="button" onClick={() => step(1)} className="inline-flex items-center gap-2 rounded-md px-2 py-1.5 font-bold text-white hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none">
                Next <FaChevronRight aria-hidden />
              </button>
            </div>
          )}
        </div>
      )}
    </dialog>
  )
}
