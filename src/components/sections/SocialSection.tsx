import type { CSSProperties } from 'react'
import type { IconType } from 'react-icons'
import { FaArrowUpRightFromSquare, FaImage } from 'react-icons/fa6'
import type { GalleryPhoto } from '@/data/gallery'
import { SectionHeading } from '@/components/ui/SectionHeading'

export type SocialProfile = {
  name: string
  /** e.g. "@countrycaravancare" */
  handle: string
  href: string
  icon: IconType
  /** One line on what people will find there. */
  blurb: string
  /** Brand colour for the icon tile; white text must pass 4.5:1 on it. */
  color: string
}

type SocialSectionProps = {
  id?: string
  kicker?: string
  title: string
  intro?: string
  profiles: SocialProfile[]
  photos: GalleryPhoto[]
}

/** Follow cards for each profile, then a strip of job photos. */
export function SocialSection({ id, kicker, title, intro, profiles, photos }: SocialSectionProps) {
  const titleId = id ? `${id}-title` : undefined
  // With no photos yet, show labelled placeholders while developing only.
  const showPlaceholders = photos.length === 0 && import.meta.env.DEV
  // Tablets fit up to 5 tiles a row and desktop up to 9. More than that is
  // split into evenly filled rows (11 → 6 + 5) rather than full rows and a
  // few strays (9 + 2).
  const tileCount = photos.length || 6
  const evenColumns = (max: number) => Math.ceil(tileCount / Math.ceil(tileCount / max))
  const gridColumns = { '--tablet-columns': evenColumns(5), '--desktop-columns': evenColumns(9) } as CSSProperties

  return (
    <section id={id} aria-labelledby={titleId} className="bg-site-panel py-[clamp(3rem,6.5vw,4.5rem)]">
      <div className="site-container">
        <SectionHeading kicker={kicker} title={title} titleId={titleId} intro={intro} />

        <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
          {profiles.map(({ name, handle, href, icon: Icon, blurb, color }) => (
            <li key={name} className="flex">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-5 rounded-xl border border-white/8 bg-site-panel p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1 hover:border-site-accent/50 focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
              >
                <span
                  className="inline-flex size-14 items-center justify-center rounded-xl text-[1.6rem] text-white"
                  style={{ backgroundColor: color }}
                  aria-hidden="true"
                >
                  <Icon />
                </span>
                <span className="grid min-w-0 gap-0.5">
                  <span className="text-[1.15rem] font-bold text-white">{name}</span>
                  <span className="truncate text-[0.92rem] text-site-mint">{handle}</span>
                  <span className="text-[0.92rem] text-site-soft-text/80">{blurb}</span>
                </span>
                <span className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-3 py-2 text-[0.9rem] font-bold text-white transition-colors group-hover:border-site-accent group-hover:text-site-accent max-sm:hidden">
                  Follow <FaArrowUpRightFromSquare aria-hidden className="text-[0.75rem]" />
                </span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>

        {(photos.length > 0 || showPlaceholders) && (
          // Phones: two per row, and an odd last photo spans both as a wide tile.
          // Tablets and desktop: the column counts above, so the rows fill evenly.
          <ul
            className="m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0 sm:grid-cols-[repeat(var(--tablet-columns),minmax(0,1fr))] lg:grid-cols-[repeat(var(--desktop-columns),minmax(0,1fr))] max-sm:[&>li:last-child:nth-child(odd)]:col-span-2 max-sm:[&>li:last-child:nth-child(odd)]:aspect-[2/1]"
            style={gridColumns}
          >
            {photos.length > 0
              ? photos.map((photo) => (
                  <li key={photo.src} className="aspect-square overflow-hidden rounded-lg bg-site-panel">
                    <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 hover:scale-105" />
                  </li>
                ))
              : Array.from({ length: 6 }, (_, i) => (
                  <li
                    key={i}
                    className="flex aspect-square flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-white/15 bg-site-panel/60 p-3 text-center text-[0.75rem] text-site-soft-text/60"
                  >
                    <FaImage aria-hidden className="text-[1.4rem]" />
                    Add photos in src/data/gallery.ts
                  </li>
                ))}
          </ul>
        )}
      </div>
    </section>
  )
}
