import { useMediaQuery } from '@/hooks/useMediaQuery'

/** True when the visitor has asked their device to reduce motion. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
