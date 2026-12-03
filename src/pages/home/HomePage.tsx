import { FaEnvelope, FaFacebookF, FaPhone } from 'react-icons/fa6'
import {
  ActionButtons,
  Hero,
  Layout,
  MceaBadge,
  NextSteps,
  ReviewsCarousel,
  ReviewsSummary,
  ServicesTabs,
  SocialSection,
  Statement,
  WhyMe,
  type ActionButton,
  type SocialProfile,
} from '@/components'
import { contact } from '@/data/contact'
import { gallery } from '@/data/gallery'
import { reasons } from '@/data/reasons'
import { services } from '@/data/services'
import { ownerName, siteName } from '@/data/site'
import { reviews } from '@/lib/reviews'

// Contact is the campfire call to action and Call the site green.
const heroButtons: ActionButton[] = [
  { label: 'Contact', href: `mailto:${contact.email}`, icon: <FaEnvelope aria-hidden />, variant: 'accent' },
  { label: 'Call', href: `tel:${contact.phone}`, icon: <FaPhone aria-hidden /> },
]

const socialProfiles: SocialProfile[] = [
  {
    name: 'Facebook',
    handle: 'Country Caravan Care',
    href: contact.facebook,
    icon: FaFacebookF,
    blurb: 'Follow Country Caravan Care on Facebook.',
    color: '#3b5998',
  },
]

export function HomePage() {
  return (
    <Layout page="home" transparentOver="top">
      <Hero
        id="top"
        eyebrow={siteName}
        title={
          <>
            Caravan servicing <span className="text-site-accent">that comes to you</span>
          </>
        }
        copy="Caravan servicing and repairs, motorhome and campervan habitation checks, solar panel installations and much more."
        // Rain on a caravan window: 20 s, 1280×720, ~3 MB. The poster is its first frame.
        video={{ src: '/media/hero.mp4', poster: '/media/hero-poster.webp' }}
        points={['Registered with the MCEA', 'Caravans, motorhomes & campervans', 'Full service from £240']}
        badge={<ReviewsSummary reviews={reviews} placement="overlay" />}
        actions={<ActionButtons buttons={heroButtons} />}
      />

      <Statement
        image={{ src: '/media/van.webp', alt: 'The Country Caravan Care van', width: 1280, height: 640 }}
        footer={<MceaBadge />}
      >
        Hello! My name’s <Statement.Mark>{ownerName}</Statement.Mark>. I’m an experienced caravan engineer,{' '}
        <Statement.Mark>registered with the MCEA</Statement.Mark>, and I grew up going on holidays in a touring caravan.
      </Statement>

      <WhyMe
        id="why"
        kicker="Why work with me"
        title="Why choose Country Caravan Care"
        reasons={reasons}
        footer={<NextSteps reviews={reviews} reviewsHref="#reviews" areasHref="/locations/" contactHref="#contact" />}
      />

      <ServicesTabs
        id="what-i-do"
        kicker="What I do"
        title="Services for caravans, motorhomes and campervans"
        intro="Choose a service to see what it covers. If you have any questions, get in touch."
        services={services}
      />

      <ReviewsCarousel
        id="reviews"
        kicker="Google reviews"
        title="Trusted by local caravan owners"
        reviews={reviews}
        googleUrl={contact.googleReviews}
        ownerName={ownerName}
      />

      <SocialSection
        id="follow"
        kicker="Follow along"
        title="Find me online"
        intro="Follow Country Caravan Care on Facebook."
        profiles={socialProfiles}
        photos={gallery}
      />
    </Layout>
  )
}
