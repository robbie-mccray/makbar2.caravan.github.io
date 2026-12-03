/**
 * Scrolls to the element a hash points at. Returns false if there is none.
 * The fixed header is allowed for by `scroll-padding-top` in src/styles/theme.css.
 */
export function scrollToHash(hash: string, behavior: ScrollBehavior) {
  if (!hash || hash === '#') return false

  const id = decodeURIComponent(hash.slice(1))
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior })
    return true
  }

  const target = document.getElementById(id)
  if (!target) return false
  target.scrollIntoView({ behavior, block: 'start' })
  return true
}

/** Smooth unless the visitor prefers reduced motion. */
export function preferredScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

/**
 * onClick for an in-page link ("#reviews"): glides to the target the way the
 * header's links do and updates the address. Links to other pages, or to an
 * id that isn't on this page, are left to the browser.
 */
export function handleHashLinkClick(event: { currentTarget: HTMLAnchorElement; preventDefault: () => void }) {
  const hash = event.currentTarget.getAttribute('href') ?? ''
  if (!hash.startsWith('#') || !scrollToHash(hash, preferredScrollBehavior())) return
  event.preventDefault()
  setHash(hash)
}

/** Fired after setHash changes the address; history.pushState fires nothing. */
export const HASH_CHANGE_EVENT = 'site:hashchange'

/**
 * Puts `hash` in the address bar without the browser's own jump (we scroll
 * ourselves) and tells useLocationHash listeners about it.
 */
export function setHash(hash: string) {
  if (window.location.hash !== hash) history.pushState(null, '', hash)
  window.dispatchEvent(new Event(HASH_CHANGE_EVENT))
}
