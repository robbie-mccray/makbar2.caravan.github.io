import type { IconType } from 'react-icons'
import {
  FaBolt,
  FaDroplet,
  FaGears,
  FaScrewdriverWrench,
  FaShieldHalved,
  FaShower,
  FaSnowflake,
  FaSolarPanel,
  FaToilet,
  FaVanShuttle,
} from 'react-icons/fa6'

// The services listed on countrycaravancare.co.uk. Only add a service, price
// or inclusion here once it is offered there too. The homepage tabs and the
// Services page both read this list; each `id` is the anchor on the Services
// page (/services/#full-caravan-service).
export type Service = {
  id: string
  name: string
  /** Short name for the header's "on this page" links. */
  navLabel: string
  icon: IconType
  /** One line for the homepage tab list. */
  summary: string
  /** A short paragraph for the open tab and the Services page. */
  description: string
  /** What is included, shown as a checklist when present. */
  includes?: string[]
  /** Price line, only where the business publishes one. */
  price?: string
}

/**
 * Services with a checklist get their own section on the Services page; the
 * rest are cards inside one section with this id, which their header links
 * scroll to (the chosen card is then highlighted).
 */
export const REPAIRS_SECTION_ID = 'repairs'
export const isFeatured = (service: Service) => Boolean(service.includes?.length)

export const services: Service[] = [
  {
    id: 'full-caravan-service',
    name: 'Full caravan service',
    navLabel: 'Full service',
    icon: FaGears,
    summary: 'A full safety check, with a damp report included.',
    description:
      'A full safety check of all the gas and electric appliances, an inspection of the brakes and chassis and the external and internal components, and a full damp report of the caravan.',
    includes: [
      'Gas, electrical, and plumbing systems',
      'Brakes, chassis, and hitch assembly/inspection',
      'External and internal components',
      'Full damp report',
    ],
    price: 'From £240 single axle · £280 twin axle',
  },
  {
    id: 'motorhome-habitation',
    name: 'Motorhome habitation service',
    navLabel: 'Habitation',
    icon: FaVanShuttle,
    summary: 'Habitation checks for motorhomes and campervans.',
    description:
      'A habitation check of your motorhome or campervan’s gas and water systems and electrics, with a damp report included. Think of it as a spa day for your van.',
    includes: ['Gas, electrical, and plumbing systems', 'External and internal components', 'Full damp report'],
    price: 'From £180',
  },
  {
    id: 'water-heater-repairs',
    name: 'Water heater repairs',
    navLabel: 'Water heaters',
    icon: FaShower,
    summary: 'Hot showers, even when you’re on the move.',
    description: 'Hot showers are a must, even when you’re on the move. I repair caravan and motorhome water heaters.',
  },
  {
    id: 'electrics',
    name: '12V & 230V installations and repairs',
    navLabel: 'Electrics',
    icon: FaBolt,
    summary: 'New power systems set up, existing ones fixed.',
    description: 'Whether it’s setting up a new power system or fixing an existing one, I’ve got the volts covered.',
  },
  {
    id: 'fridge-repairs',
    name: 'Fridge repairs',
    navLabel: 'Fridges',
    icon: FaSnowflake,
    summary: 'Keep your food cold on the road.',
    description: 'Don’t let a malfunctioning fridge spoil your on-the-road feast.',
  },
  {
    id: 'oversealing',
    name: 'Oversealing bonds and joints',
    navLabel: 'Oversealing',
    icon: FaShieldHalved,
    summary: 'Every external bond and joint over-sealed.',
    description: 'Keep the elements at bay by letting me expertly over-seal every external bond and joint of your caravan.',
  },
  {
    id: 'chassis',
    name: 'Chassis service and repairs',
    navLabel: 'Chassis',
    icon: FaScrewdriverWrench,
    summary: 'Looking after your caravan’s backbone.',
    description: 'Your caravan’s chassis is its backbone. I service and repair caravan chassis.',
  },
  {
    id: 'toilet-repairs',
    name: 'Toilet repairs',
    navLabel: 'Toilets',
    icon: FaToilet,
    summary: 'Quick, efficient onboard toilet repairs.',
    description: 'Quick and efficient toilet repairs to have your onboard facilities working flawlessly.',
  },
  {
    id: 'solar-panels',
    name: 'Solar panel installation',
    navLabel: 'Solar panels',
    icon: FaSolarPanel,
    summary: 'Eco-friendly power for your caravan or motorhome.',
    description: 'Embrace eco-friendly power with a solar panel installation.',
  },
  {
    id: 'damp-reports',
    name: 'Damp reports',
    navLabel: 'Damp reports',
    icon: FaDroplet,
    summary: 'Included in every service and habitation check.',
    description: 'A damp report is included in both the full caravan service and the motorhome habitation check.',
  },
]
