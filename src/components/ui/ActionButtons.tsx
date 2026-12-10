import type { CSSProperties, ReactNode } from 'react'

export type ActionButton = {
  label: string
  href: string
  icon?: ReactNode
  /** "accent" is the campfire ember call to action; otherwise site green. */
  variant?: 'accent'
  /**
   * A brand colour, e.g. Facebook blue, in place of the variant's colour, with
   * its hover shade. White text must pass 4.5:1 on both.
   */
  color?: { bg: string; hover: string }
  /**
   * Classes for the label, e.g. "@max-[32rem]:sr-only" to show only the icon
   * in a narrow container. The label stays readable to screen readers.
   */
  labelClassName?: string
  /** Extra classes for the button, e.g. to square it up when it shows only its icon. */
  className?: string
  /** Opens in a new tab, e.g. a social profile. */
  external?: boolean
}

type ActionButtonsProps = {
  buttons: ActionButton[]
}

const baseClasses =
  'inline-flex items-center gap-2 rounded-lg border border-(--button-bg) bg-(--button-bg) px-4 py-2 text-[1.2rem] font-semibold text-white transition-[transform,background-color,border-color] hover:-translate-y-0.5 hover:border-(--button-hover-bg) hover:bg-(--button-hover-bg) focus-visible:ring-4 focus-visible:ring-white/40 focus-visible:outline-none'

export function ActionButtons({ buttons }: ActionButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {buttons.map((button) => {
        const isAccent = button.variant === 'accent'
        const style = {
          '--button-bg': button.color?.bg ?? (isAccent ? 'var(--color-site-ember)' : 'var(--color-site-green)'),
          '--button-hover-bg': button.color?.hover ?? (isAccent ? 'var(--color-site-ember-hover)' : 'var(--color-site-green-hover)'),
        } as CSSProperties

        return (
          <a
            key={button.label}
            href={button.href}
            className={`${
              isAccent
                ? `${baseClasses} bg-site-ember-glow shadow-[inset_0_1px_0_rgb(245_182_66/0.35)] hover:bg-site-ember-glow-hover`
                : baseClasses
            } ${button.className ?? ''}`}
            style={style}
            {...(button.external && { target: '_blank', rel: 'noopener noreferrer' })}
          >
            {button.icon}
            {button.labelClassName ? <span className={button.labelClassName}>{button.label}</span> : button.label}
            {button.external && <span className="sr-only">(opens in a new tab)</span>}
          </a>
        )
      })}
    </div>
  )
}
