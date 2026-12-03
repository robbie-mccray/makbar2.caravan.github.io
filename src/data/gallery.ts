// Job photos for the social section's photo strip. 
// Put the image files in public/media/gallery/ and list them here. 
// Until there are photos, the strip shows labelled placeholders in `npm run dev` and is hidden on the live site.
export type GalleryPhoto = {
  /** Path under public/, e.g. '/media/gallery/damp-reseal.jpg'. */
  src: string
  /** Describe what the photo shows, for screen readers. */
  alt: string
}

export const gallery: GalleryPhoto[] = [
  // From the 1 November Facebook post about an AC installation in Glossop.
  { src: '/media/gallery/truma-ac-glossop.webp', alt: 'A newly installed Truma air conditioning unit on a motorhome roof in Glossop' },
  { src: '/media/gallery/brake-shoes-hub.webp', alt: 'A caravan brake with the drum removed, showing the shoes, adjuster and hub' },
  { src: '/media/gallery/motor-mover-wheel.webp', alt: 'An Easydriver Pro 2.0 motor mover fitted in front of a caravan wheel' },
  { src: '/media/gallery/water-pump-filter.webp', alt: 'A clear water pump strainer filter under a caravan sink' },
  { src: '/media/gallery/brake-assembly.webp', alt: 'A caravan brake assembly with the drum off, showing the shoes and springs' },
  { src: '/media/gallery/brake-drum-jacked.webp', alt: 'A caravan brake drum and hub with the wheel off, the caravan raised on a trolley jack' },
  { src: '/media/gallery/motor-mover-hatch.webp', alt: 'An open caravan service hatch with the mains hook-up socket, beside an Easydriver motor mover' },
  { src: '/media/gallery/gas-pipework.webp', alt: 'Copper gas pipework and brass fittings connected to a gas valve inside a caravan' },
  { src: '/media/gallery/caravan-fridge.webp', alt: 'A tall black fridge freezer fitted in a caravan kitchen' },
  { src: '/media/gallery/thule-door-lock.webp', alt: 'A Thule door frame security lock fitted beside a caravan door' },
  { src: '/media/gallery/interior-door-catch.webp', alt: 'A metal locking catch fitted inside a caravan' },
  { src: '/media/gallery/van-on-street.webp', alt: 'The Country Caravan Care van parked on a residential street' },
]
