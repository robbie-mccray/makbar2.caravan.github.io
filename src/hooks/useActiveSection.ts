import { useEffect, useState } from 'react'

/**
 * Id of the section currently under the reading line (just below the fixed
 * header), or null above the first one. Drives the header's highlight.
 */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join('|')

  useEffect(() => {
    const sectionIds = key ? key.split('|') : []
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!elements.length) return

    // Which sections cross a thin band about a third of the way down.
    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }
        // The last one in page order wins when two touch the band.
        const current = sectionIds.filter((id) => visible.has(id)).at(-1) ?? null
        setActive(current)
      },
      { rootMargin: '-30% 0px -69% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [key])

  return active
}
