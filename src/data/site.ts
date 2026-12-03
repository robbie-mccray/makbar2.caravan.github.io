import { AREAS_SECTION_ID, locations } from '@/data/locations'
import { pages, siteName, type PageId } from '@/data/pages'
import { isFeatured, REPAIRS_SECTION_ID, services } from '@/data/services'

export { siteName, type PageId }
export const ownerName = 'Todd'

// The site map that drives the header: every page from pages.ts, plus the
// anchors that show in the header's "on this page" row while a visitor is on
// that page. Add a section here and give the matching element the same `id`.
export type SectionLink = {
  label: string
  /** Element id on that page, without the #. Also what the address shows. */
  id: string
  /**
   * Id of the element to scroll to, when that differs from `id` (e.g. a card
   * inside a shared section). The element with `id` is then highlighted.
   */
  target?: string
}

export type SitePage = {
  id: PageId
  label: string
  href: string
  sections: SectionLink[]
}

const sectionsByPage: Record<PageId, SectionLink[]> = {
  home: [
    { label: 'Why me', id: 'why' },
    { label: 'What I do', id: 'what-i-do' },
    { label: 'Reviews', id: 'reviews' },
    { label: 'Follow', id: 'follow' },
  ],
  services: services.map((service) => ({
    id: service.id,
    label: service.navLabel,
    target: isFeatured(service) ? undefined : REPAIRS_SECTION_ID,
  })),
  // The area cards share one section, so their links scroll there and the
  // chosen card is highlighted (as with the service cards).
  locations: locations.map(({ id, name }) => ({ id, label: name, target: AREAS_SECTION_ID })),
}

export const sitePages: SitePage[] = pages.map((page) => ({
  id: page.id,
  label: page.label,
  href: page.path,
  sections: sectionsByPage[page.id],
}))
