import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { FaArrowRight, FaCheck, FaChevronDown, FaEnvelope } from 'react-icons/fa6'
import { contact } from '@/data/contact'
import type { Service } from '@/data/services'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { SectionHeading } from '@/components/ui/SectionHeading'

type ServicesTabsProps = {
  id?: string
  kicker?: string
  title: string
  intro?: string
  services: Service[]
  /** Page that has a section per service, e.g. "/services/". */
  servicesPageHref?: string
}

/**
 * The services overview: tabs on desktop, an accordion below 992px. Both
 * share one "open service" so resizing keeps your place.
 */
export function ServicesTabs({ id, kicker, title, intro, services, servicesPageHref = '/services/' }: ServicesTabsProps) {
  const isDesktop = useMediaQuery('(width >= 62rem)', true)
  const [openId, setOpenId] = useState<string | null>(services[0]?.id ?? null)
  const titleId = id ? `${id}-title` : undefined

  return (
    <section id={id} aria-labelledby={titleId} className="bg-site-panel py-[clamp(3rem,6.5vw,4.5rem)]">
      <div className="site-container">
        <SectionHeading
          kicker={kicker}
          title={title}
          titleId={titleId}
          intro={intro}
          aside={
            <a
              href={servicesPageHref}
              className="inline-flex items-center gap-2 rounded-md font-bold text-white underline decoration-site-accent decoration-2 underline-offset-[6px] hover:text-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
            >
              All services <FaArrowRight aria-hidden />
            </a>
          }
        />
        {isDesktop ? (
          <Tabs services={services} activeId={openId ?? services[0]?.id} onSelect={setOpenId} servicesPageHref={servicesPageHref} />
        ) : (
          <Accordion services={services} openId={openId} onToggle={(sid) => setOpenId((cur) => (cur === sid ? null : sid))} servicesPageHref={servicesPageHref} />
        )}
      </div>
    </section>
  )
}

type TabsProps = {
  services: Service[]
  activeId: string | undefined
  onSelect: (id: string) => void
  servicesPageHref: string
}

function Tabs({ services, activeId, onSelect, servicesPageHref }: TabsProps) {
  const baseId = useId()
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const active = services.find((s) => s.id === activeId) ?? services[0]
  if (!active) return null

  // Arrow keys move between tabs and open them (WAI-ARIA tabs pattern).
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = {
      ArrowDown: index + 1,
      ArrowRight: index + 1,
      ArrowUp: index - 1,
      ArrowLeft: index - 1,
      Home: 0,
      End: services.length - 1,
    }
    if (!(event.key in keys)) return
    event.preventDefault()
    const next = (keys[event.key] + services.length) % services.length
    onSelect(services[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8">
      <div role="tablist" aria-orientation="vertical" aria-label="Services" className="grid content-start gap-2">
        {services.map((service, i) => {
          const selected = service.id === active.id
          const Icon = service.icon
          return (
            <button
              key={service.id}
              ref={(el) => {
                tabRefs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${service.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => onSelect(service.id)}
              onKeyDown={(event) => onKeyDown(event, i)}
              className={`relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 rounded-xl border px-5 py-4 text-left transition-[background-color,border-color] duration-200 focus-visible:ring-4 focus-visible:ring-site-accent/45 focus-visible:outline-none ${
                selected
                  ? 'border-site-accent/55 bg-site-panel'
                  : 'border-transparent bg-transparent hover:border-white/10 hover:bg-site-panel/60'
              }`}
            >
              <span
                className={`row-span-2 inline-flex size-11 items-center justify-center rounded-lg text-[1.2rem] transition-colors ${
                  selected ? 'bg-site-accent/15 text-site-accent' : 'bg-site-green/20 text-site-mint'
                }`}
                aria-hidden="true"
              >
                <Icon />
              </span>
              <span className="text-[1.1rem] font-bold text-white">{service.name}</span>
              <span className="text-[0.92rem] text-site-soft-text/75">{service.summary}</span>
            </button>
          )
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${active.id}`}
        tabIndex={0}
        className="sticky top-32 self-start rounded-2xl border border-white/8 bg-site-panel p-8 focus-visible:ring-4 focus-visible:ring-site-accent/40 focus-visible:outline-none"
      >
        <ServiceDetail service={active} servicesPageHref={servicesPageHref} />
      </div>
    </div>
  )
}

type AccordionProps = {
  services: Service[]
  openId: string | null
  onToggle: (id: string) => void
  servicesPageHref: string
}

function Accordion({ services, openId, onToggle, servicesPageHref }: AccordionProps) {
  const baseId = useId()
  return (
    <div className="grid gap-3">
      {services.map((service) => {
        const open = service.id === openId
        const Icon = service.icon
        const panelId = `${baseId}-${service.id}`
        return (
          <div key={service.id} className={`rounded-xl border bg-site-panel transition-colors ${open ? 'border-site-accent/55' : 'border-white/8'}`}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => onToggle(service.id)}
                className="flex w-full items-center gap-4 rounded-xl px-4 py-4 text-left focus-visible:ring-4 focus-visible:ring-site-accent/45 focus-visible:outline-none"
              >
                <span
                  className={`inline-flex size-10 shrink-0 items-center justify-center rounded-lg text-[1.1rem] ${open ? 'bg-site-accent/15 text-site-accent' : 'bg-site-green/20 text-site-mint'}`}
                  aria-hidden="true"
                >
                  <Icon />
                </span>
                <span className="grid min-w-0 grow">
                  <span className="text-[1.05rem] font-bold text-white">{service.name}</span>
                  <span className="text-[0.9rem] text-site-soft-text/75">{service.summary}</span>
                </span>
                <FaChevronDown aria-hidden className={`shrink-0 text-site-soft-text transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
              </button>
            </h3>
            <div id={panelId} role="region" aria-label={service.name} hidden={!open} className="px-4 pb-5">
              <ServiceDetail service={service} servicesPageHref={servicesPageHref} compact />
            </div>
          </div>
        )
      })}
    </div>
  )
}

type ServiceDetailProps = {
  service: Service
  servicesPageHref: string
  /** Inside the accordion: no repeated heading. */
  compact?: boolean
}

function ServiceDetail({ service, servicesPageHref, compact = false }: ServiceDetailProps) {
  const bookHref = `mailto:${contact.email}?subject=${encodeURIComponent(`Booking enquiry: ${service.name}`)}`
  return (
    <div className="grid gap-5">
      {!compact && (
        <div>
          <h3 className="m-0 text-[1.75rem] leading-tight font-display font-semibold">{service.name}</h3>
        </div>
      )}
      <p className="m-0 max-w-[60ch] text-[1.05rem] leading-relaxed text-site-soft-text">{service.description}</p>
      {service.includes && service.includes.length > 0 && (
        <ul className="m-0 grid list-none gap-2.5 p-0 sm:grid-cols-2">
          {service.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-site-soft-text/90">
              <FaCheck aria-hidden className="mt-1 shrink-0 text-site-mint" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
      {service.price && (
        <p className="m-0 inline-flex items-center gap-2 justify-self-start rounded-full border border-site-accent/45 bg-site-accent/10 px-3.5 py-1.5 text-[0.95rem] font-semibold text-site-accent">
          {service.price}
        </p>
      )}
      <div className="mt-1 flex flex-wrap items-center gap-x-6 gap-y-3">
        <a
          href={bookHref}
          className="inline-flex items-center gap-2 rounded-lg border border-site-ember bg-site-ember bg-site-ember-glow px-4 py-2.5 font-bold text-white shadow-[inset_0_1px_0_rgb(245_182_66/0.35)] transition-transform hover:-translate-y-0.5 hover:bg-site-ember-glow-hover focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none"
        >
          <FaEnvelope aria-hidden />
          Enquire now
        </a>
        <a
          href={`${servicesPageHref}#${service.id}`}
          className="inline-flex items-center gap-2 rounded font-bold text-white underline decoration-white/35 decoration-2 underline-offset-[6px] hover:decoration-site-accent focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
        >
          More about this <FaArrowRight aria-hidden />
        </a>
      </div>
    </div>
  )
}
