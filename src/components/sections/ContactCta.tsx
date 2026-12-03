import type { ReactNode } from 'react'
import { FaEnvelope, FaPhone } from 'react-icons/fa6'
import { contact, formatPhone } from '@/data/contact'
import { ActionButtons, type ActionButton } from '@/components/ui/ActionButtons'

/**
 * The contact call to action, shown above the footer on every page. Its id is
 * the #contact target for the header's Contact button.
 *
 * A solid green band. The content sits in charcoal boxes, so the buttons keep
 * their usual colours.
 */
export function ContactCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-site-green py-[clamp(3.5rem,8vw,5.5rem)]"
    >
      <div className="site-container grid gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className={`${boxClasses} flex flex-col justify-center gap-3 p-[clamp(1.5rem,4vw,2.75rem)]`}>
          <h2
            id="contact-title"
            className="m-0 text-balance text-[length:clamp(1.8rem,3.4vw,2.6rem)] leading-[1.1] font-display font-semibold text-white"
          >
            Have a question or want to book? <span className="text-site-accent">Get in touch.</span>
          </h2>
          <p className="m-0 text-[1.05rem] text-site-soft-text/90">Email or call me about any of my services.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <ContactBox
            icon={<FaEnvelope aria-hidden />}
            label="Email"
            value={<span className="break-all">{contact.email}</span>}
            button={{ label: 'Contact', href: `mailto:${contact.email}`, icon: <FaEnvelope aria-hidden />, variant: 'accent' }}
          />
          <ContactBox
            icon={<FaPhone aria-hidden />}
            label="Call"
            value={formatPhone(contact.phone)}
            button={{ label: 'Call', href: `tel:${contact.phone}`, icon: <FaPhone aria-hidden /> }}
          />
        </div>
      </div>
    </section>
  )
}

const boxClasses = 'rounded-2xl border border-white/8 bg-site-panel shadow-[0_18px_40px_rgb(0_0_0/0.28)]'

type ContactBoxProps = {
  icon: ReactNode
  label: string
  value: ReactNode
  button: ActionButton
}

/** One way to get in touch: what it is, the detail, and the button. */
function ContactBox({ icon, label, value, button }: ContactBoxProps) {
  return (
    <div className={`${boxClasses} flex flex-wrap items-center justify-between gap-x-6 gap-y-4 p-6`}>
      <div className="flex min-w-0 items-center gap-4">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-site-green/22 text-[1.25rem] text-site-mint">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="m-0 text-[0.8rem] font-bold tracking-[0.12em] text-site-accent uppercase">{label}</p>
          <p className="m-0 text-[1.05rem] font-semibold text-white">{value}</p>
        </div>
      </div>
      <ActionButtons buttons={[button]} />
    </div>
  )
}
