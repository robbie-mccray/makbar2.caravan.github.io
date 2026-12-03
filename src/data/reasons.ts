import type { IconType } from 'react-icons'
import { FaAward, FaCaravan, FaDroplet, FaScrewdriverWrench, FaSterlingSign, FaVanShuttle } from 'react-icons/fa6'

// "Why work with me" cards. Every point is taken from what
// countrycaravancare.co.uk says; keep new ones to facts stated there.
export type Reason = {
  icon: IconType
  title: string
  text: string
}

export const reasons: Reason[] = [
  {
    icon: FaAward,
    title: 'Registered with the MCEA',
    text: 'An experienced caravan engineer, registered with the MCEA.',
  },
  {
    icon: FaVanShuttle,
    title: 'Caravans, motorhomes and campervans',
    text: 'Caravan servicing and repairs, plus habitation checks for motorhomes and campervans.',
  },
  {
    icon: FaDroplet,
    title: 'Damp report included',
    text: 'A full damp report comes with every caravan service and habitation check.',
  },
  {
    icon: FaSterlingSign,
    title: 'Clear starting prices',
    text: 'A full caravan service starts at £240 for a single axle and £280 for a twin axle.',
  },
  {
    icon: FaScrewdriverWrench,
    title: 'Repairs and installations',
    text: 'Water heaters, fridges, toilets, chassis, 12V and 230V systems and solar panels.',
  },
  {
    icon: FaCaravan,
    title: 'A caravanner myself',
    text: 'I grew up going on holidays in a touring caravan.',
  },
]
