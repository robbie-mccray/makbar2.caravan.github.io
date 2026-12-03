import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { FaCaravan, FaEnvelope } from 'react-icons/fa6'
import { sitePages, siteName, type PageId, type SectionLink } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLocationHash } from '@/hooks/useLocationHash'
import { preferredScrollBehavior, scrollToHash, setHash } from '@/lib/scroll'

/** Where a section link scrolls to: its own element, or a shared section. */
const targetOf = (section: SectionLink) => section.target ?? section.id

type HeaderProps = {
  /** The page being viewed: it is marked current and its sections are listed. */
  current: PageId
  /**
   * Id of a full-bleed section (usually the hero). While that section is
   * under the header, the header is see-through; past it, it turns solid.
   * Leave out to keep the header solid all the time.
   */
  transparentOver?: string
}

const focusRing = 'focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none'

export function Header({ current, transparentOver }: HeaderProps) {
  const headerRef = useRef<HTMLElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [isTransparent, setIsTransparent] = useState(Boolean(transparentOver))

  const page = sitePages.find((p) => p.id === current)
  const sections = page?.sections ?? []
  const activeTarget = useActiveSection([...new Set(sections.map(targetOf))])
  const hash = useLocationHash()

  // A link is current while its target is being read. Links that share a
  // target (the service cards) also need to be the one picked, i.e. in the
  // address.
  const isCurrent = (section: SectionLink) =>
    targetOf(section) === activeTarget && (!section.target || hash === `#${section.id}`)

  // See-through while the section is still visible below the header. An
  // IntersectionObserver fires only when that changes, not on every scroll.
  useEffect(() => {
    const section = transparentOver ? document.getElementById(transparentOver) : null
    if (!section) return

    const headerHeight = headerRef.current?.offsetHeight ?? 0
    const observer = new IntersectionObserver(
      ([entry]) => setIsTransparent(entry.isIntersecting),
      { rootMargin: `-${headerHeight}px 0px 0px 0px` },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [transparentOver])

  // On first load, honour a #hash in the URL once React has drawn the page,
  // scrolling to the link's shared section where it has one.
  useEffect(() => {
    const { hash: initial } = window.location
    if (!initial) return
    const link = sitePages.find((p) => p.id === current)?.sections.find((s) => `#${s.id}` === initial)
    scrollToHash(link ? `#${targetOf(link)}` : initial, 'auto')
  }, [current])

  // Back and Forward between section links scroll to the right place too.
  useEffect(() => {
    const onPopState = () => {
      const { hash: now } = window.location
      const link = sitePages.find((p) => p.id === current)?.sections.find((s) => `#${s.id}` === now)
      // A frame later, so it lands after the browser restores its own position.
      if (link) requestAnimationFrame(() => scrollToHash(`#${targetOf(link)}`, 'auto'))
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [current])

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  // In-page links scroll smoothly; links to other pages navigate as normal.
  // `scrollTo` is where to scroll when that differs from the address's hash.
  const handleSectionClick = (event: MouseEvent<HTMLAnchorElement>, hash: string, scrollTo = hash) => {
    if (!scrollToHash(scrollTo, preferredScrollBehavior())) return
    event.preventDefault()
    setHash(hash)
    setIsOpen(false)
  }

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, section: SectionLink) =>
    handleSectionClick(event, `#${section.id}`, `#${targetOf(section)}`)

  const solid = !isTransparent || isOpen

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 z-20 w-full transition-[background-color,box-shadow] duration-[350ms] ease-[ease] ${
        solid ? 'bg-site-green shadow-[0_12px_32px_rgba(0,0,0,0.22)]' : 'bg-[rgba(20,24,26,0.28)] backdrop-blur-[14px]'
      }`}
    >
      <div className="site-container">
        <nav aria-label="Main" className="flex min-h-14 items-center gap-4 py-2">
          <a
            href="/"
            className={`mr-auto inline-flex items-center gap-2.5 rounded font-display text-[1.15rem] font-semibold text-white ${focusRing}`}
            onClick={current === 'home' ? (event) => handleSectionClick(event, '#top') : undefined}
          >
            <FaCaravan aria-hidden className="text-[1.35rem]" />
            {siteName}
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {sitePages.map((p) => (
              <li key={p.id}>
                <a
                  href={p.href}
                  aria-current={p.id === current ? 'page' : undefined}
                  className={`block rounded px-3 py-2 text-white underline-offset-[6px] decoration-2 hover:underline aria-[current=page]:font-bold aria-[current=page]:underline ${focusRing}`}
                  onClick={p.id === current ? (event) => handleSectionClick(event, '#top') : undefined}
                >
                  {p.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            onClick={(event) => handleSectionClick(event, '#contact')}
            className={`hidden items-center gap-2 rounded-lg border border-site-ember bg-site-ember bg-site-ember-glow px-4 py-2 font-bold text-white shadow-[inset_0_1px_0_rgb(245_182_66/0.35)] transition-transform hover:-translate-y-0.5 hover:bg-site-ember-glow-hover sm:inline-flex ${focusRing}`}
          >
            <FaEnvelope aria-hidden />
            Contact
          </a>

          <button
            className={`rounded-md border border-white/40 px-3 py-1 text-[1.25rem] leading-none text-white transition-colors hover:border-white lg:hidden ${focusRing}`}
            type="button"
            aria-controls="site-menu"
            aria-expanded={isOpen}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsOpen((open) => !open)}
          >
            <svg className="size-[1.5em]" viewBox="0 0 30 30" aria-hidden="true">
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2"
                d={isOpen ? 'M7 7l16 16M23 7L7 23' : 'M4 7h22M4 15h22M4 23h22'}
              />
            </svg>
          </button>
        </nav>

        {/* Phone and tablet menu: pages, with this page's sections nested. */}
        <div id="site-menu" className={`pb-4 lg:hidden ${isOpen ? 'block' : 'hidden'}`}>
          <ul className="grid gap-1 border-t border-white/15 pt-3">
            {sitePages.map((p) => (
              <li key={p.id}>
                <a
                  href={p.href}
                  aria-current={p.id === current ? 'page' : undefined}
                  className={`block rounded px-2 py-2 text-[1.05rem] text-white aria-[current=page]:font-bold ${focusRing}`}
                  onClick={p.id === current ? (event) => handleSectionClick(event, '#top') : undefined}
                >
                  {p.label}
                </a>
                {p.id === current && sections.length > 0 && (
                  <ul className="mb-1 ml-2 grid border-l-2 border-white/25 pl-3" aria-label={`On the ${p.label} page`}>
                    {sections.map((s) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className={`block rounded px-2 py-1.5 text-white/90 hover:text-white ${focusRing}`}
                          onClick={(event) => handleLinkClick(event, s)}
                        >
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="sm:hidden">
              <a
                href="#contact"
                onClick={(event) => handleSectionClick(event, '#contact')}
                className={`mt-2 flex items-center justify-center gap-2 rounded-lg bg-site-ember bg-site-ember-glow px-4 py-2.5 font-bold text-white ${focusRing}`}
              >
                <FaEnvelope aria-hidden />
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Desktop "on this page" row for the current page's sections. */}
      {sections.length > 0 && (
        <div
          className={`hidden border-t lg:block ${
            solid ? 'border-white/10 bg-site-panel/92' : 'border-white/10 bg-black/20'
          }`}
        >
          <div className="site-container">
            <nav aria-label={`On the ${page?.label} page`}>
              <ul className="flex items-center gap-1 overflow-x-auto py-1">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      aria-current={isCurrent(s) ? 'location' : undefined}
                      onClick={(event) => handleLinkClick(event, s)}
                      className={`relative block rounded px-3 py-2 text-[0.92rem] whitespace-nowrap text-site-soft-text/85 transition-colors after:absolute after:inset-x-3 after:bottom-0.5 after:h-0.5 after:rounded-full after:bg-site-accent after:opacity-0 after:transition-opacity hover:text-white aria-[current=location]:text-white aria-[current=location]:after:opacity-100 ${focusRing}`}
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
