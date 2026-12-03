import { FaArrowUpRightFromSquare, FaAward } from 'react-icons/fa6'
import { contact } from '@/data/contact'

/** "Registered with the MCEA", linking to the listing in the MCEA directory. */
export function MceaBadge() {
  return (
    <a
      href={contact.mcea}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-4 rounded-xl border border-white/10 bg-white/4 py-3 pr-5 pl-3 text-left transition-[border-color,transform] hover:-translate-y-0.5 hover:border-site-accent/60 focus-visible:ring-4 focus-visible:ring-site-accent/50 focus-visible:outline-none"
    >
      <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-lg bg-site-green/22 text-[1.35rem] text-site-mint" aria-hidden="true">
        <FaAward />
      </span>
      <span className="grid gap-0.5">
        <span className="text-[1.05rem] font-bold text-white">Registered with the MCEA</span>
        <span className="inline-flex items-center gap-1.5 text-[0.9rem] text-site-soft-text/80 transition-colors group-hover:text-site-accent">
          View my listing <FaArrowUpRightFromSquare aria-hidden className="text-[0.7rem]" />
        </span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
