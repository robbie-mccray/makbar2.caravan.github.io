import type { CSSProperties, ReactNode } from 'react'

export type ActionButton = {
  label: string
  href: string
  icon?: ReactNode
  /** "accent" is the campfire ember call to action; otherwise site green. */
  variant?: 'accent'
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
          '--button-bg': isAccent ? 'var(--color-site-ember)' : 'var(--color-site-green)',
          '--button-hover-bg': isAccent ? 'var(--color-site-ember-hover)' : 'var(--color-site-green-hover)',
        } as CSSProperties

        return (
          <a
            key={button.label}
            href={button.href}
            className={
              isAccent
                ? `${baseClasses} bg-site-ember-glow shadow-[inset_0_1px_0_rgb(245_182_66/0.35)] hover:bg-site-ember-glow-hover`
                : baseClasses
            }
            style={style}
          >
            {button.icon}
            {button.label}
          </a>
        )
      })}
    </div>
  )
}
