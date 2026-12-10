// Every component, so pages can import from '@/components'.
// (AreaMap is left out on purpose: import it directly so Leaflet only loads
// on the page that uses it.)

// Layout: the frame shared by every page.
export { Footer } from './layout/Footer'
export { Header } from './layout/Header'
export { Layout } from './layout/Layout'
export { PageIntro } from './layout/PageIntro'

// Sections: full-width homepage blocks.
export { ContactCta } from './sections/ContactCta'
export { Hero, type HeroVideo } from './sections/Hero'
export { ReviewsCarousel } from './sections/ReviewsCarousel'
export { ServicesTabs } from './sections/ServicesTabs'
export { SocialSection, type SocialProfile } from './sections/SocialSection'
export { Statement, type StatementImage } from './sections/Statement'
export { WhyMe } from './sections/WhyMe'

// UI: small building blocks used inside sections.
export { ActionButtons, type ActionButton } from './ui/ActionButtons'
export { Carousel } from './ui/Carousel'
export { AwsBadge, MceaBadge } from './ui/MceaBadge'
export { NextSteps } from './ui/NextSteps'
export { ReviewsSummary } from './ui/ReviewsSummary'
export { SectionHeading } from './ui/SectionHeading'
export { Stars } from './ui/Stars'
