import { FaEnvelope, FaFacebookF, FaInstagram, FaPhone } from 'react-icons/fa6'
import {
  ActionButtons,
  AwsBadge,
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

// Brand colours for the social profiles, with a darker hover shade. White
// passes 4.5:1 on all of them (Instagram's purple-pink 5.1:1).
const facebookColor = { bg: '#3b5998', hover: '#30497d' }
const instagramColor = { bg: '#c13584', hover: '#a22c6f' }

// Contact is the campfire call to action, Call the site green, and the social
// profiles their brand colours.
const heroButtons: ActionButton[] = [
  { label: 'Contact', href: `mailto:${contact.email}`, icon: <FaEnvelope aria-hidden />, variant: 'accent' },
  { label: 'Call', href: `tel:${contact.phone}`, icon: <FaPhone aria-hidden /> },
  { label: 'Facebook', href: contact.facebook, icon: <FaFacebookF aria-hidden />, color: facebookColor, external: true },
  { label: 'Instagram', href: contact.instagram, icon: <FaInstagram aria-hidden />, color: instagramColor, external: true },
]

const socialProfiles: SocialProfile[] = [
  {
    name: 'Facebook',
    handle: 'Country Caravan Care',
    href: contact.facebook,
    icon: FaFacebookF,
    blurb: 'Follow Country Caravan Care on Facebook.',
    color: facebookColor.bg,
  },
  {
    name: 'Instagram',
    handle: '@countrycaravancareuk',
    href: contact.instagram,
    icon: FaInstagram,
    blurb: 'Follow Country Caravan Care on Instagram.',
    color: instagramColor.bg,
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
        footer={
          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <MceaBadge />
            <AwsBadge />
          </div>
        }
      >
        Hello! My name’s <Statement.Mark>{ownerName}</Statement.Mark>. I’m an experienced caravan engineer,{' '}
        <Statement.Mark>registered with the MCEA</Statement.Mark> and <Statement.Mark>approved by the AWS</Statement.Mark>. Your
        caravan is your second home, so I look after it like one.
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
        intro="Follow Country Caravan Care on Facebook and Instagram."
        profiles={socialProfiles}
        photos={gallery}
      />
    </Layout>
  )
}
