import type { ReactNode } from 'react'
import { FaArrowUpRightFromSquare } from 'react-icons/fa6'

type CredentialBadgeProps = {
  /** e.g. "Registered with the MCEA". */
  title: string
  /** The listing in the scheme's directory. Opens in a new tab. */
  href: string
  icon: ReactNode
}

/** A credential, linking to its listing in the scheme's directory. */
export function CredentialBadge({ title, href, icon }: CredentialBadgeProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/4 py-3 pr-4 pl-3 text-left transition-[border-color,transform] hover:-translate-y-0.5 hover:border-site-accent/60 focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
    >
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-site-green/22 text-[1.35rem] text-site-mint transition-colors group-hover:bg-site-accent/15 group-hover:text-site-accent group-focus-visible:bg-site-accent/15 group-focus-visible:text-site-accent" aria-hidden="true">
        {icon}
      </span>
      <span className="grid gap-0.5">
        <span className="text-[1.05rem] font-bold text-white">{title}</span>
        <span className="inline-flex items-center gap-1.5 text-[0.9rem] text-site-soft-text/80 transition-colors group-hover:text-site-accent">
          View my listing <FaArrowUpRightFromSquare aria-hidden className="text-[0.7rem]" />
        </span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
