import { useCallback, useSyncExternalStore } from 'react'

/**
 * True while the media query matches, e.g. useMediaQuery('(width >= 62rem)').
 * `fallback` is used where there is no window (pre-rendering).
 */
export function useMediaQuery(query: string, fallback = false) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query)
      list.addEventListener('change', onChange)
      return () => list.removeEventListener('change', onChange)
    },
    [query],
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => fallback,
  )
}
