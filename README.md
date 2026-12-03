# Country Caravan Care (React)

The Country Caravan Care site rebuilt with React, TypeScript and Vite.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run lint
```

## Layout

```
public/                   Copied to the site as-is (CNAME, favicon, media/)
src/
  template.html           The one HTML shell every page is built from
  pages/                  One folder per page: the page component + main.tsx
    home/                   HomePage.tsx, main.tsx
    services/               ServicesPage.tsx, main.tsx
    locations/              LocationsPage.tsx, main.tsx
  components/
    layout/               Header, Footer, Layout (shared frame), PageIntro
    sections/             Full-width homepage blocks: Hero, Statement, WhyMe,
                          ServicesTabs, ReviewsCarousel, SocialSection
    ui/                   Small pieces: ActionButtons, Carousel,
                          SectionHeading, Stars, ReviewsSummary
    index.ts              Exports everything, so pages import from '@/components'
  data/
    pages.ts              Every page: address, nav label, <title>, description
    site.ts               The header's site map: pages + their section anchors
    ...                   Content: contact, services, locations, reasons,
                          gallery, reviews.json
  hooks/                  useMediaQuery, usePrefersReducedMotion, useActiveSection
  lib/                    renderPage, review helpers, scroll helpers
  styles/theme.css        Tailwind theme: colours, fonts, breakpoints, base styles
```

Imports use the `@/` alias for `src/`, e.g. `import { contact } from '@/data/contact'`.

### Pages and HTML

There is one HTML file, `src/template.html`. A small plugin in `vite.config.ts` fills in each page's `{{title}}`, `{{description}}` and script from `src/data/pages.ts`:

- `npm run build` writes `dist/index.html`, `dist/services/index.html` and so on, so GitHub Pages serves every page with its own title and description already in the HTML (what Google and link previews read).
- `npm run dev` serves the same HTML at `/`, `/services/` and `/locations/`. Unknown addresses return a 404.

To add a page:

1. Add it to `src/data/pages.ts` (id, path, label, title, description).
2. Add `src/pages/<id>/` with a page component wrapped in `<Layout page="<id>">` and a `main.tsx` that renders it.
3. List its section anchors in `src/data/site.ts`.

`src/data/site.ts` is the site map. Each page's sections are the anchors shown in the header's "on this page" row (desktop), or nested under the page in the menu (phones), while visitors are on that page. The highlight follows the section being read.

## Media to add

- `public/media/hero.mp4` - the hero background: rain on a caravan window, a 20 second muted loop at 1280×720, about 3 MB.
- `public/media/hero-poster.webp` - a still frame shown while the video loads and for visitors who prefer reduced motion.
- Job photos in `public/media/gallery/`, listed in `src/data/gallery.ts`. Placeholders show in `npm run dev` only.

## Components

| Component | Props |
| --- | --- |
| `Header` | `current` (page id), `transparentOver` (id of the section it turns see-through over) |
| `Hero` | `id`, `eyebrow`, `title`, `copy`, `video` (`src`, `poster`), `points`, `badge`, `actions` |
| `Statement` | `children` (wrap words in `<Statement.Mark>` for ember), `id` |
| `WhyMe` | `id`, `kicker`, `title`, `intro`, `reasons` |
| `ServicesTabs` | `id`, `kicker`, `title`, `intro`, `services`, `servicesPageHref` (tabs from 992px, accordion below) |
| `ReviewsCarousel` | `reviews`, `id`, `kicker`, `title`, `googleUrl`, `ownerName`, `previewLength` |
| `SocialSection` | `id`, `kicker`, `title`, `intro`, `profiles`, `photos` |
| `ContactCta` | none; shown above the footer on every page. Its id is `contact`, the target of every Contact link |
| `Footer` | none |
| `Carousel` | `label`, `children` (slides), `itemNoun`, `extra` |
| `SectionHeading` | `kicker`, `title`, `titleId`, `intro`, `aside` |
| `PageIntro` | `id`, `eyebrow`, `title`, `copy` |
| `ActionButtons` | `buttons` (label, href, icon, variant `'accent'`) |
| `ReviewsSummary` | `reviews`, `placement` (`overlay` or `inline`) |
| `Stars` | `rating` |
| `AreaMap` | `locations`, `selectedId`, `label`, `className`. Leaflet map with an orange pin per area and a grey pin per town; selecting a pin selects its area; import it from `@/components/ui/AreaMap` (not the index) so Leaflet only loads on the Locations page. Pin positions are in `src/data/locations.ts`. |
