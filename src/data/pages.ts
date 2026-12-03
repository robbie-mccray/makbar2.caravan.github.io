// Every page on the site: its address, nav label and the <title> and
// description search engines and link previews show. vite.config.ts builds
// one HTML file per page from src/template.html using this list, and the
// header reads it through site.ts.
//
// Keep this file free of imports: it is also loaded by the Vite config.
// To add a page, add it here, give it a src/pages/<id>/main.tsx entry, and
// list its sections in site.ts.

export const siteName = 'Country Caravan Care'

export type PageMeta = {
  /** Folder under src/pages/ that holds the page's main.tsx. */
  id: string
  /** Address on the site; ends in a slash. */
  path: string
  /** Text for the nav links. */
  label: string
  /** The browser tab and search result title. */
  title: string
  /** One or two sentences for search results and link previews. */
  description: string
}

export const pages = [
  {
    id: 'home',
    path: '/',
    label: 'Home',
    title: `${siteName} | Mobile Caravan Servicing & Repairs`,
    description: 'Mobile caravan servicing and repairs across Cheshire, Stockport, Knutsford, High Peak and Anglesey.',
  },
  {
    id: 'services',
    path: '/services/',
    label: 'Services',
    title: `Services | ${siteName}`,
    description:
      'Caravan servicing and repairs, motorhome and campervan habitation checks, damp reports, solar panel installations and more.',
  },
  {
    id: 'locations',
    path: '/locations/',
    label: 'Locations',
    title: `Areas Covered | ${siteName}`,
    description: 'Mobile caravan servicing and repairs in Cheshire, Stockport, Knutsford, the High Peak and Anglesey.',
  },
] as const satisfies readonly PageMeta[]

export type PageId = (typeof pages)[number]['id']
