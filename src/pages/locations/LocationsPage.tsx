import { useRef, type MouseEvent } from 'react'
import { FaEnvelope, FaLocationDot } from 'react-icons/fa6'
import { Layout, PageIntro } from '@/components'
// Imported directly (not via @/components) so Leaflet only loads on this page.
import { AreaMap } from '@/components/ui/AreaMap'
import { contact } from '@/data/contact'
import { AREAS_SECTION_ID, locations, selectionFromHash, townId } from '@/data/locations'
import { useLocationHash } from '@/hooks/useLocationHash'
import { preferredScrollBehavior, setHash } from '@/lib/scroll'

// One card per area, all in a single section. Header links to an area scroll
// to that section and put the area's id in the address
// (/locations/#high-peak), which highlights its card. Each card, and each town
// pill in it (/locations/#glossop), is a link that selects it and shows it on
// the map. Areas and their town pills are edited in src/data/locations.ts.
export function LocationsPage() {
  const hash = useLocationHash()
  const { areaId: selectedId, townId: selectedTownId } = selectionFromHash(hash)
  const mapRef = useRef<HTMLDivElement>(null)

  // Select the card or pill without jumping to it, then bring the map into
  // view (if it isn't already) so the visitor sees where it is.
  const handleSelect = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setHash(event.currentTarget.getAttribute('href') ?? '')
    mapRef.current?.scrollIntoView({ behavior: preferredScrollBehavior(), block: 'nearest' })
  }

  return (
    <Layout page="locations">
      <PageIntro
        eyebrow="Areas covered"
        title="The areas I cover"
        copy="Caravan servicing, repairs and habitation checks in Cheshire, Stockport, Knutsford, the High Peak and Anglesey."
        // TODO before going live: locations-banner.webp is currently the
        // watermarked iStock preview (image 1292399669). Buy the licence and
        // replace the file with the clean download, keeping the same name.
        image="/media/locations-banner.webp"
      />
      <section
        id={AREAS_SECTION_ID}
        aria-label="Areas covered"
        className="bg-site-panel py-[clamp(3rem,7vw,4.5rem)]"
      >
        <div className="site-container grid gap-8">
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((location) => {
              const selected = location.id === selectedId
              return (
                <li
                  key={location.id}
                  id={location.id}
                  className={`group relative flex flex-col gap-4 rounded-2xl border bg-site-panel p-6 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 ${
                    selected
                      ? 'border-site-accent shadow-[0_0_0_1px_var(--color-site-accent),0_12px_32px_rgb(242_145_58/0.12)]'
                      : 'border-white/8 hover:border-site-accent/50'
                  }`}
                >
                  <h2 className="m-0 font-display text-[1.5rem] leading-tight font-semibold">
                    {/* The whole card is this link: its ::after covers the card. */}
                    <a
                      href={`#${location.id}`}
                      onClick={handleSelect}
                      aria-current={selected ? 'true' : undefined}
                      className="inline-flex items-center gap-3 rounded text-white after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:ring-4 focus-visible:after:ring-site-accent/50"
                    >
                      <FaLocationDot aria-hidden className="shrink-0 text-site-accent" />
                      {location.name}
                    </a>
                  </h2>
                  {location.towns.length > 0 && (
                    // Above the card's link, so each pill is its own link.
                    <ul className="relative z-10 m-0 flex list-none flex-wrap gap-2 p-0" aria-label={`Towns in ${location.name}`}>
                      {location.towns.map((town) => {
                        const id = townId(town.name)
                        const current = id === selectedTownId
                        return (
                          <li key={id}>
                            <a
                              id={id}
                              href={`#${id}`}
                              onClick={handleSelect}
                              aria-current={current ? 'true' : undefined}
                              className={`inline-block rounded-full border px-3 py-1 text-[0.92rem] transition-colors focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none ${
                                current
                                  ? 'border-site-accent bg-site-accent/15 font-semibold text-white'
                                  : 'border-white/12 text-site-soft-text hover:border-site-accent hover:text-white'
                              }`}
                            >
                              {town.name}
                            </a>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
          <div ref={mapRef} className="scroll-mt-28 scroll-mb-4">
            <AreaMap
              locations={locations}
              selectedId={selectedId}
              selectedTownId={selectedTownId}
              label="Map of the areas covered, with a pin for each area and each town. Select a pin, card or town to show it on the map."
              className="h-80 sm:h-[26rem] lg:h-[32rem]"
            />
          </div>
          {/* Key for the map's two pin colours. */}
          <ul className="-mt-4 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-[0.92rem] text-site-soft-text/85" aria-label="Map key">
            <li className="inline-flex items-center gap-2">
              <FaLocationDot aria-hidden className="text-[1.1rem] text-site-accent" /> Main areas
            </li>
            <li className="inline-flex items-center gap-2">
              <FaLocationDot aria-hidden className="text-[0.9rem] text-[#9aa3ab]" /> Towns also covered
            </li>
          </ul>
          <p className="m-0 flex flex-wrap items-center gap-x-4 gap-y-3 text-[1.05rem] text-site-soft-text">
            Not sure if you’re in my area? Get in touch.
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center gap-2 rounded font-bold text-white underline decoration-site-accent decoration-2 underline-offset-[6px] hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
            >
              <FaEnvelope aria-hidden /> {contact.email}
            </a>
          </p>
        </div>
      </section>
    </Layout>
  )
}
