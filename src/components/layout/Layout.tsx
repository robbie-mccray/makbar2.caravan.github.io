import type { ReactNode } from 'react'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ContactCta } from '@/components/sections/ContactCta'
import type { PageId } from '@/data/site'

type LayoutProps = {
  page: PageId
  /** Id of the opening section the header sits see-through over. */
  transparentOver?: string
  children: ReactNode
}

/** Skip link, header, page content, contact call to action and footer, shared by every page. */
export function Layout({ page, transparentOver, children }: LayoutProps) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-site-dark focus:outline-none focus:ring-4 focus:ring-site-accent"
      >
        Skip to content
      </a>
      <Header current={page} transparentOver={transparentOver} />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <ContactCta />
      <Footer />
    </>
  )
}
