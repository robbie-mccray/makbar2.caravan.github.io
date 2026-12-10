import { FaAward, FaCaravan, FaCircleCheck, FaEnvelope, FaFacebookF, FaInstagram, FaPhone } from 'react-icons/fa6'
import { contact, formatPhone } from '@/data/contact'
import { locations } from '@/data/locations'
import { sitePages, siteName } from '@/data/site'

const linkClasses =
  'rounded text-site-soft-text/85 underline-offset-4 hover:text-white hover:underline focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none'

// Read once when the page loads, not on every render.
const year = new Date().getFullYear()

/** Site footer. The contact call to action above it is ContactCta. */
export function Footer() {
  return (
    <footer className="bg-[#1a1d20]">
      <div className="site-container grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div className="grid content-start gap-4">
          <a href="/" className="inline-flex items-center gap-2.5 justify-self-start rounded font-display text-[1.2rem] font-semibold text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none">
            <FaCaravan aria-hidden className="text-[1.4rem] text-site-accent" />
            {siteName}
          </a>
          <p className="m-0 max-w-[36ch] text-site-soft-text/80">
            Caravan servicing and repairs, motorhome and campervan habitation checks, solar panel installations and much more.
          </p>
          <ul className="m-0 flex list-none flex-wrap items-center gap-3 p-0">
            <li>
              <a
                href={contact.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteName} on Facebook (opens in a new tab)`}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-site-accent hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
              >
                <FaFacebookF aria-hidden />
              </a>
            </li>
            <li>
              <a
                href={contact.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteName} on Instagram (opens in a new tab)`}
                className="inline-flex size-10 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-site-accent hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
              >
                <FaInstagram aria-hidden />
              </a>
            </li>
            <li>
              <a
                href={contact.mcea}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-[0.9rem] font-semibold text-white transition-colors hover:border-site-accent hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
              >
                <FaAward aria-hidden className="text-site-mint" />
                MCEA
                <span className="sr-only">listing (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={contact.aws}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-[0.9rem] font-semibold text-white transition-colors hover:border-site-accent hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
              >
                <FaCircleCheck aria-hidden className="text-site-mint" />
                AWS
                <span className="sr-only">(Approved Workshop Scheme) listing (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mt-0 mb-4 text-[0.8rem] font-bold tracking-[0.12em] text-site-accent uppercase">Get in touch</h2>
          <ul className="m-0 grid list-none gap-3 p-0">
            <li>
              <a className={`${linkClasses} inline-flex items-center gap-2.5`} href={`tel:${contact.phone}`}>
                <FaPhone aria-hidden className="text-site-accent" />
                {formatPhone(contact.phone)}
              </a>
            </li>
            <li>
              <a className={`${linkClasses} inline-flex items-center gap-2.5 break-all`} href={`mailto:${contact.email}`}>
                <FaEnvelope aria-hidden className="shrink-0 text-site-accent" />
                {contact.email}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer pages">
          <h2 className="mt-0 mb-4 text-[0.8rem] font-bold tracking-[0.12em] text-site-accent uppercase">Pages</h2>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {sitePages.map((page) => (
              <li key={page.id}>
                <a className={linkClasses} href={page.href}>
                  {page.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Areas covered">
          <h2 className="mt-0 mb-4 text-[0.8rem] font-bold tracking-[0.12em] text-site-accent uppercase">Areas covered</h2>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {locations.map((location) => (
              <li key={location.id}>
                <a className={linkClasses} href={`/locations/#${location.id}`}>
                  {location.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/8">
        <div className="site-container flex flex-wrap justify-between gap-2 py-5 text-[0.88rem] text-site-soft-text/65">
          <p className="m-0">© {year} {siteName}</p>
          <p className="m-0">Covering Cheshire, Stockport, Knutsford, High Peak and Anglesey</p>
        </div>
      </div>
    </footer>
  )
}
