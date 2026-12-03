import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'
import { preferredScrollBehavior } from '@/lib/scroll'

type CarouselProps = {
  /** Names the carousel for screen readers, e.g. "Customer reviews". */
  label: string
  /** One child per slide. */
  children: ReactNode
  /** Word used in the "Showing 1–3 of 9 …" status. */
  itemNoun?: string
  /** Extra controls shown beside the arrows, e.g. a "View on Google" link. */
  extra?: ReactNode
}

const arrowClasses =
  'inline-flex size-11 items-center justify-center rounded-lg border border-white/15 bg-site-panel text-white transition-[background-color,border-color,opacity,transform] enabled:hover:-translate-y-0.5 enabled:hover:border-site-accent enabled:hover:text-site-accent disabled:cursor-not-allowed disabled:opacity-35 focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none'

/**
 * A row of slides that scrolls sideways: swipe on touch screens, arrows
 * everywhere. Uses native scroll snapping, so there is no drag code.
 */
export function Carousel({
  label,
  children,
  itemNoun = 'items',
  extra,
}: CarouselProps) {
  const trackRef = useRef<HTMLUListElement>(null)
  const slides = Children.toArray(children)
  const count = slides.length
  const [view, setView] = useState({ first: 0, perView: 1, atStart: true, atEnd: count <= 1 })

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const perView = Number(getComputedStyle(track).getPropertyValue('--per-view')) || 1
    const firstSlide = track.firstElementChild as HTMLElement | null
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0
    const step = (firstSlide?.offsetWidth ?? track.clientWidth) + gap
    const first = step > 0 ? Math.round(track.scrollLeft / step) : 0
    setView({
      first,
      perView,
      atStart: track.scrollLeft <= 1,
      atEnd: track.scrollLeft + track.clientWidth >= track.scrollWidth - 1,
    })
  }, [])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    measure()
    track.addEventListener('scroll', onScroll, { passive: true })
    const resize = new ResizeObserver(onScroll)
    resize.observe(track)
    return () => {
      cancelAnimationFrame(frame)
      track.removeEventListener('scroll', onScroll)
      resize.disconnect()
    }
  }, [measure, count])

  const page = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return
    const style = getComputedStyle(track)
    const gap = parseFloat(style.columnGap) || 0
    const perView = Number(style.getPropertyValue('--per-view')) || 1
    const step = ((track.firstElementChild as HTMLElement | null)?.offsetWidth ?? 0) + gap
    track.scrollBy({ left: direction * perView * step, behavior: preferredScrollBehavior() })
  }

  const last = Math.min(view.first + view.perView, count)
  const scrollable = !(view.atStart && view.atEnd)

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <ul
        ref={trackRef}
        className={`-mx-2 flex snap-x snap-mandatory gap-(--gap) scroll-px-2 overflow-x-auto overscroll-x-contain px-2 pt-1 pb-3 [--gap:16px] [scrollbar-width:none] focus-visible:ring-4 focus-visible:ring-site-accent/40 focus-visible:outline-none md:[--gap:20px] [&::-webkit-scrollbar]:hidden [--per-view:1] md:[--per-view:2] lg:[--per-view:3]`}
        // Lets keyboard users scroll a row whose slides have nothing to focus.
        tabIndex={0}
        aria-label={`${label}, scroll sideways for more`}
      >
        {slides.map((slide, i) => (
          <li
            key={i}
            className="flex shrink-0 grow-0 basis-[calc((100%-var(--gap)*(var(--per-view)-1))/var(--per-view))] snap-start"
          >
            {slide}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-[0.92rem] text-site-soft-text/80 tabular-nums" aria-live="polite">
          {count > 0 && `Showing ${view.first + 1 === last ? last : `${view.first + 1}–${last}`} of ${count} ${itemNoun}`}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {extra}
          {scrollable && (
            <>
              <button type="button" className={arrowClasses} aria-label={`Previous ${itemNoun}`} title={`Previous ${itemNoun}`} disabled={view.atStart} onClick={() => page(-1)}>
                <FaChevronLeft aria-hidden />
              </button>
              <button type="button" className={arrowClasses} aria-label={`Next ${itemNoun}`} title={`Next ${itemNoun}`} disabled={view.atEnd} onClick={() => page(1)}>
                <FaChevronRight aria-hidden />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
