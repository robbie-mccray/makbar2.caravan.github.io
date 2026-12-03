import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect, useRef } from 'react'
import { townId, type Location } from '@/data/locations'
import { setHash } from '@/lib/scroll'

type AreaMapProps = {
  locations: Location[]
  /** The highlighted area's id, or null for none. */
  selectedId: string | null
  /** The highlighted town's id (see townId), or null for none. */
  selectedTownId?: string | null
  /** Accessible name for the map. */
  label: string
  className?: string
}

// A map pin drawn in SVG; its colour comes from CSS (.area-map-pin--area /
// --town), so the same shape serves both kinds. Its tip sits on the spot.
const pinSvg =
  '<svg viewBox="0 0 24 32" aria-hidden="true"><path d="M12 31s10-11.2 10-19A10 10 0 0 0 2 12c0 7.8 10 19 10 19z"/><circle cx="12" cy="12" r="4"/></svg>'

const pinIcon = (kind: 'area' | 'town') => {
  const [w, h] = kind === 'area' ? [30, 40] : [18, 24]
  return L.divIcon({
    className: `area-map-pin area-map-pin--${kind}`,
    html: pinSvg,
    iconSize: [w, h],
    iconAnchor: [w / 2, h],
    tooltipAnchor: [0, -h],
  })
}

/** Bounds around an area: its own pin and every town pin under it. */
const boundsOf = (location: Location) =>
  L.latLngBounds([location.pin, ...location.towns.map((town) => town.pin)])

/** Bounds around every area. */
const boundsOfAll = (locations: Location[]) =>
  locations.reduce((all, location) => all.extend(boundsOf(location)), L.latLngBounds([]))

const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

type AreaPins = { area: L.Marker; towns: { id: string; marker: L.Marker; pin: [number, number] }[] }

/**
 * Map of the areas covered: an orange pin per area, labelled, and a grey pin
 * per town in it. Clicking a pin selects its area or town (puts it in the
 * address, which highlights its card); selecting an area anywhere, including
 * the header's links, zooms the map to it and labels its towns, and selecting
 * a town zooms in on that town.
 * Map data © OpenStreetMap.
 */
export function AreaMap({ locations, selectedId, selectedTownId = null, label, className = '' }: AreaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<L.Map | null>(null)
  const pinsRef = useRef(new Map<string, AreaPins>())
  // The area the map last showed as selected; undefined right after it is
  // built. The town too, so a change of town alone still zooms.
  const shownRef = useRef<string | null | undefined>(undefined)
  const shownTownRef = useRef<string | null>(null)

  // Build the map once.
  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    const pins = pinsRef.current

    // On touch screens one finger keeps scrolling the page; use + and − to zoom.
    const touch = window.matchMedia('(pointer: coarse)').matches
    const map = L.map(container, {
      scrollWheelZoom: false,
      dragging: !touch,
      zoomSnap: 0.25,
    })
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 17,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map)
    // Set the view before adding pins: Leaflet only creates a pin's element
    // once the map has a view, and the listeners below need those elements.
    map.fitBounds(boundsOfAll(locations), { padding: [32, 32] })

    for (const location of locations) {
      // Selecting keeps the page where it is, so the map stays in view; the
      // area's card (above the map) is highlighted.
      const select = (hash: string) => () => setHash(hash)
      // Pins are focusable buttons; Enter or Space selects, as a click does.
      const onKey = (choose: () => void) => (event: KeyboardEvent) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        choose()
      }

      // Town pins: their names show on hover or keyboard focus, and stay up
      // while their area is selected.
      const towns = location.towns.map((town) => {
        const id = townId(town.name)
        const chooseTown = select(`#${id}`)
        const marker = L.marker(town.pin, {
          icon: pinIcon('town'),
          title: `${town.name}, ${location.name}`,
          keyboard: true,
        })
          .bindTooltip(town.name, { permanent: true, direction: 'top', className: 'area-map-label area-map-label--town' })
          .on('click', chooseTown)
          .addTo(map)
        const showName = (show: boolean) => () =>
          marker.getTooltip()?.getElement()?.classList.toggle('is-visible', show || shownRef.current === location.id)
        marker.on('mouseover', showName(true)).on('mouseout', showName(false))
        marker.getElement()?.addEventListener('focus', showName(true))
        marker.getElement()?.addEventListener('blur', showName(false))
        marker.getElement()?.addEventListener('keydown', onKey(chooseTown))
        return { id, marker, pin: town.pin }
      })

      // The area's own pin sits above its towns' pins.
      const area = L.marker(location.pin, {
        icon: pinIcon('area'),
        title: location.name,
        keyboard: true,
        zIndexOffset: 1000,
      })
        .bindTooltip(location.name, { permanent: true, direction: 'top', className: 'area-map-label' })
        .on('click', select(`#${location.id}`))
        .addTo(map)
      area.getElement()?.addEventListener('keydown', onKey(select(`#${location.id}`)))

      pins.set(location.id, { area, towns })
    }

    mapRef.current = map
    shownRef.current = undefined
    shownTownRef.current = null
    return () => {
      map.stop() // end any zoom animation before the map goes away
      map.remove()
      pins.clear()
      mapRef.current = null
    }
  }, [locations])

  // Highlight the selected area (and town) and zoom to it, or back out to all.
  useEffect(() => {
    const map = mapRef.current
    if (!map) return

    const firstDraw = shownRef.current === undefined
    const changed = shownRef.current !== selectedId || shownTownRef.current !== selectedTownId
    shownRef.current = selectedId
    shownTownRef.current = selectedTownId

    let selectedTownPin: [number, number] | null = null
    for (const [id, { area, towns }] of pinsRef.current) {
      const selected = id === selectedId
      area.getElement()?.classList.toggle('is-selected', selected)
      area.getTooltip()?.getElement()?.classList.toggle('is-selected', selected)
      for (const town of towns) {
        const current = town.id === selectedTownId
        if (current) selectedTownPin = town.pin
        town.marker.getElement()?.classList.toggle('is-selected', selected)
        town.marker.getElement()?.classList.toggle('is-current', current)
        town.marker.getTooltip()?.getElement()?.classList.toggle('is-visible', selected)
        town.marker.getTooltip()?.getElement()?.classList.toggle('is-current', current)
        town.marker.setZIndexOffset(current ? 2000 : 0)
      }
    }

    // A fresh map already shows every area.
    if (!changed || (firstDraw && !selectedId)) return
    const instant = firstDraw || reducedMotion()

    // A town: centre on it, close enough to see its streets.
    if (selectedTownPin) {
      if (instant) map.setView(selectedTownPin, 12)
      else map.flyTo(selectedTownPin, 12, { duration: 0.8 })
      return
    }

    const selected = locations.find((l) => l.id === selectedId)
    const bounds = selected ? boundsOf(selected) : boundsOfAll(locations)
    const options = { padding: [48, 48] as L.PointTuple, maxZoom: 12 }
    // Jump straight there on first draw (e.g. a /locations/#anglesey link).
    if (instant) map.fitBounds(bounds, options)
    else map.flyToBounds(bounds, { ...options, duration: 0.8 })
  }, [selectedId, selectedTownId, locations])

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={label}
      className={`area-map relative isolate z-0 overflow-hidden rounded-2xl border border-white/8 ${className}`}
    />
  )
}
