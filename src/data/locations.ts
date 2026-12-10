// The areas covered, as listed on countrycaravancare.co.uk ("The areas that I
// cover"). Each area's `id` is its link (/locations/#stockport).
//
// TOWNS: shown as pills under each area, and as grey pins on the map. Edit the
// lists freely: add, remove or reorder towns, and use [] for none.
// CHECK BEFORE GOING LIVE: these town lists are a first draft and are not on
// the current site yet; make sure each one is somewhere you actually cover.
//
// MAP: `pin` (each area's orange pin) and each town's `pin` (grey) are
// [latitude, longitude]. They are approximate town centres; to move one, copy
// the coordinates by right-clicking the spot in Google Maps.

export type Town = {
  name: string
  /** Grey map pin as [latitude, longitude]. */
  pin: [number, number]
}

export type Location = {
  id: string
  name: string
  /** Orange map pin as [latitude, longitude]. */
  pin: [number, number]
  towns: Town[]
}

export const locations: Location[] = [
  {
    id: 'cheshire',
    name: 'Cheshire',
    // The middle of its towns, between Alderley Edge and Macclesfield.
    pin: [53.26, -2.2],
    towns: [
      { name: 'Wilmslow', pin: [53.326, -2.231] },
      { name: 'Macclesfield', pin: [53.259, -2.127] },
      { name: 'Alderley Edge', pin: [53.304, -2.237] },
      { name: 'Congleton', pin: [53.163, -2.213] },
    ],
  },
  {
    id: 'stockport',
    name: 'Stockport',
    pin: [53.411, -2.158],
    towns: [
      { name: 'Bramhall', pin: [53.36, -2.164] },
      { name: 'Cheadle', pin: [53.393, -2.214] },
      { name: 'Hazel Grove', pin: [53.378, -2.111] },
      { name: 'Marple', pin: [53.394, -2.062] },
      { name: 'Poynton', pin: [53.35, -2.117] },
    ],
  },
  {
    id: 'knutsford',
    name: 'Knutsford',
    pin: [53.303, -2.372],
    towns: [
      { name: 'Mobberley', pin: [53.317, -2.333] },
      { name: 'Holmes Chapel', pin: [53.203, -2.354] },
      { name: 'Lymm', pin: [53.381, -2.477] },
      { name: 'Tatton', pin: [53.33, -2.383] },
      { name: 'Northwich', pin: [53.259, -2.518] },
    ],
  },
  {
    id: 'high-peak',
    name: 'High Peak',
    pin: [53.36, -1.93],
    towns: [
      { name: 'Buxton', pin: [53.259, -1.911] },
      { name: 'Glossop', pin: [53.443, -1.949] },
      { name: 'New Mills', pin: [53.365, -2.006] },
      { name: 'Whaley Bridge', pin: [53.33, -1.984] },
      { name: 'Chapel-en-le-Frith', pin: [53.322, -1.914] },
    ],
  },
  {
    id: 'anglesey',
    name: 'Anglesey',
    pin: [53.27, -4.36],
    towns: [
      { name: 'Holyhead', pin: [53.309, -4.633] },
      { name: 'Benllech', pin: [53.322, -4.228] },
      { name: 'Beaumaris', pin: [53.263, -4.092] },
      { name: 'Rhosneigr', pin: [53.229, -4.506] },
      { name: 'Amlwch', pin: [53.411, -4.339] },
    ],
  },
]

/** A town's link id, from its name: "Chapel-en-le-Frith" → "chapel-en-le-frith". */
export const townId = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-')

/**
 * What a #hash selects on the Locations page: an area (#high-peak), or a town
 * (#glossop) and the area it is in. Nulls when it names neither.
 */
export function selectionFromHash(hash: string) {
  const id = hash.replace(/^#/, '')
  for (const location of locations) {
    if (location.id === id) return { areaId: location.id, townId: null }
    if (location.towns.some((town) => townId(town.name) === id)) return { areaId: location.id, townId: id }
  }
  return { areaId: null, townId: null }
}

/** The Locations page section holding every area card; area links scroll to it. */
export const AREAS_SECTION_ID = 'areas'
