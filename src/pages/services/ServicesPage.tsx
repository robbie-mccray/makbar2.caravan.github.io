import { FaCheck, FaEnvelope } from 'react-icons/fa6'
import { Layout, PageIntro } from '@/components'
import { contact } from '@/data/contact'
import { isFeatured, REPAIRS_SECTION_ID, services, type Service } from '@/data/services'
import { useLocationHash } from '@/hooks/useLocationHash'

const enquireHref = (service: Service) =>
  `mailto:${contact.email}?subject=${encodeURIComponent(`Enquiry: ${service.name}`)}`

const enquireClasses =
  'inline-flex items-center gap-2 justify-self-start rounded-lg border border-site-ember bg-site-ember bg-site-ember-glow px-4 py-2.5 font-bold text-white shadow-[inset_0_1px_0_rgb(245_182_66/0.35)] hover:bg-site-ember-glow-hover focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none'

// Services with a checklist (the full service and habitation check) get a
// full-width section; the rest share a grid of cards in one section. Header
// links to a card scroll to that section and put the card's id in the
// address (/services/#fridge-repairs), which highlights the card.
export function ServicesPage() {
  const featured = services.filter(isFeatured)
  const others = services.filter((s) => !isFeatured(s))
  const hash = useLocationHash()

  return (
    <Layout page="services">
      <PageIntro
        eyebrow="Services"
        title="Caravan and motorhome services"
        copy="Caravan servicing and repairs, motorhome and campervan habitation checks, solar panel installations and much more. If you have any questions, get in touch."
        images={{ first: '/media/services-banner-caravan.webp', second: '/media/services-banner-motorhome.webp' }}
      />

      <div className="bg-site-panel">
        {featured.map((service) => {
          const Icon = service.icon
          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-title`}
              className="py-[clamp(3rem,7vw,4.5rem)]"
            >
              <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <div className="grid content-start gap-4">
                  <span className="inline-flex size-14 items-center justify-center rounded-xl bg-site-accent/15 text-[1.5rem] text-site-accent" aria-hidden="true">
                    <Icon />
                  </span>
                  <h2 id={`${service.id}-title`} className="m-0 font-display text-[length:clamp(1.8rem,3vw,2.4rem)] leading-tight font-semibold">
                    {service.name}
                  </h2>
                  <p className="m-0 max-w-[52ch] text-[1.08rem] leading-relaxed text-site-soft-text">{service.description}</p>
                  {service.price && (
                    <p className="m-0 justify-self-start rounded-full border border-site-accent/45 bg-site-accent/10 px-3.5 py-1.5 font-semibold text-site-accent">
                      {service.price}
                    </p>
                  )}
                  <a href={enquireHref(service)} className={`mt-2 ${enquireClasses}`}>
                    <FaEnvelope aria-hidden /> Enquire now
                  </a>
                </div>
                <div className="self-start rounded-2xl lg:self-center border border-white/8 bg-site-dark/60 p-6 lg:p-8">
                  <h3 className="mt-0 mb-4 text-[0.8rem] font-bold tracking-[0.12em] text-site-mint uppercase">What’s covered</h3>
                  <ul className="m-0 grid list-none gap-3 p-0">
                    {service.includes?.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-site-soft-text">
                        <FaCheck aria-hidden className="mt-1 shrink-0 text-site-mint" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          )
        })}

        {others.length > 0 && (
          <section id={REPAIRS_SECTION_ID} aria-labelledby="repairs-title" className="border-t border-white/8 py-[clamp(3rem,7vw,4.5rem)]">
            <div className="site-container">
              <h2 id="repairs-title" className="mt-0 mb-8 font-display text-[length:clamp(1.8rem,3vw,2.4rem)] leading-tight font-semibold">
                Repairs, installations and reports
              </h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {others.map((service) => {
                  const Icon = service.icon
                  const selected = hash === `#${service.id}`
                  return (
                    <article
                      key={service.id}
                      id={service.id}
                      aria-labelledby={`${service.id}-title`}
                      aria-current={selected ? 'true' : undefined}
                      className={`flex flex-col gap-3 rounded-2xl border bg-site-panel p-6 transition-[border-color,box-shadow] duration-300 ${
                        selected
                          ? 'border-site-accent shadow-[0_0_0_1px_var(--color-site-accent),0_12px_32px_rgb(242_145_58/0.12)]'
                          : 'border-white/8'
                      }`}
                    >
                      <span className="inline-flex size-11 items-center justify-center rounded-lg bg-site-accent/15 text-[1.2rem] text-site-accent" aria-hidden="true">
                        <Icon />
                      </span>
                      <h3 id={`${service.id}-title`} className="m-0 font-display text-[1.3rem] leading-tight font-semibold">
                        {service.name}
                      </h3>
                      <p className="m-0 grow leading-relaxed text-site-soft-text/90">{service.description}</p>
                      <a
                        href={enquireHref(service)}
                        className="mt-1 inline-flex items-center gap-2 self-start rounded font-bold text-white underline decoration-site-accent decoration-2 underline-offset-[6px] hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
                      >
                        <FaEnvelope aria-hidden /> Enquire
                      </a>
                    </article>
                  )
                })}
              </div>
            </div>
          </section>
        )}
      </div>
    </Layout>
  )
}
