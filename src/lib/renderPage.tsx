import { StrictMode, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '@/styles/theme.css'

/** Mounts a page into #root. Each HTML entry file calls this once. */
export function renderPage(page: ReactNode) {
  createRoot(document.getElementById('root')!).render(<StrictMode>{page}</StrictMode>)
}
