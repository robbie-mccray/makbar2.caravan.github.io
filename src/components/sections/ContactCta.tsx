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

        <div className="grid gap-4">
          <ContactBox
            icon={<FaEnvelope aria-hidden />}
            label="Email"
            value={<EmailAddress email={contact.email} />}
            button={{ label: 'Contact', href: `mailto:${contact.email}`, icon: <FaEnvelope aria-hidden />, variant: 'accent', ...iconOnly }}
          />
          <ContactBox
            icon={<FaPhone aria-hidden />}
            label="Call"
            value={formatPhone(contact.phone)}
            button={{ label: 'Call', href: `tel:${contact.phone}`, icon: <FaPhone aria-hidden />, ...iconOnly }}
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

// The boxes are container queries on their own width, not the screen's, as
// they are full width on tablets but narrow beside the heading on laptops.
// Narrower than 29.5rem, the detail and a labelled button don't fit on one
// row, so the button shows only its icon, as a square.
const iconOnly = {
  labelClassName: '@max-[29.5rem]:sr-only',
  className: '@max-[29.5rem]:size-11 @max-[29.5rem]:justify-center @max-[29.5rem]:p-0',
}

/** Lets a long address wrap after the @ rather than mid-word. */
function EmailAddress({ email }: { email: string }) {
  const [user, domain] = email.split('@')
  return (
    <>
      {user}@<wbr />
      {domain}
    </>
  )
}

/**
 * One way to get in touch: what it is, the detail, and its button on the right.
 * Narrower than 24rem, the green icon square goes too, so the email fits.
 */
function ContactBox({ icon, label, value, button }: ContactBoxProps) {
  return (
    <div className={`${boxClasses} @container flex items-center justify-between gap-4 p-6`}>
      <div className="flex min-w-0 items-center gap-4">
        <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-site-green/22 text-[1.25rem] text-site-mint @max-[24rem]:hidden" aria-hidden="true">
          {icon}
        </span>
        <div className="min-w-0">
          <p className="m-0 text-[0.8rem] font-bold tracking-[0.12em] text-site-accent uppercase">{label}</p>
          <p className="m-0 text-[1.05rem] font-semibold text-white">{value}</p>
        </div>
      </div>
      <div className="shrink-0">
        <ActionButtons buttons={[button]} />
      </div>
    </div>
  )
}
