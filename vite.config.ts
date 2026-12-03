import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, normalizePath, type Plugin } from 'vite'
import { pages, type PageMeta } from './src/data/pages.ts'

const fromHere = (path: string) => normalizePath(resolve(import.meta.dirname, path))
const templatePath = fromHere('src/template.html')

const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/** The shared template with one page's details filled in. */
function renderPage(page: PageMeta) {
  const values: Record<string, string> = {
    title: escapeHtml(page.title),
    description: escapeHtml(page.description),
    entry: `/src/pages/${page.id}/main.tsx`,
  }
  return readFileSync(templatePath, 'utf8').replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match)
}

/**
 * Builds every page in src/data/pages.ts from src/template.html, so there is
 * one HTML file to maintain. Each page becomes <path>index.html in dist/
 * (e.g. dist/services/index.html), which is what GitHub Pages serves.
 */
function htmlPages(): Plugin {
  // Virtual file names, e.g. <project>/services/index.html. They never exist
  // on disk; Vite asks this plugin for their contents.
  const byFile = new Map(pages.map((page) => [fromHere(`.${page.path}index.html`), page]))

  return {
    name: 'html-pages',
    config: () => ({
      build: { rolldownOptions: { input: Object.fromEntries(pages.map((p) => [p.id, fromHere(`.${p.path}index.html`)])) } },
    }),
    resolveId: (id) => (byFile.has(normalizePath(id)) ? normalizePath(id) : null),
    load: (id) => {
      const page = byFile.get(id)
      return page ? renderPage(page) : null
    },
    // Dev server: answer /, /services and /services/ with the filled template.
    configureServer(server) {
      server.watcher.add(templatePath)
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url ?? '/').split('?')[0].replace(/index\.html$/, '')
        const page = pages.find((p) => p.path === url || p.path === `${url}/`)
        if (!page) return next()
        const html = await server.transformIndexHtml(page.path, renderPage(page), req.originalUrl)
        res.setHeader('Content-Type', 'text/html')
        res.end(html)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  // Every page is listed in src/data/pages.ts; no other URL falls back to one.
  appType: 'mpa',
  plugins: [
    htmlPages(),
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  resolve: {
    // import { Header } from '@/components' instead of '../../components'.
    alias: { '@': fromHere('src') },
  },
  optimizeDeps: {
    // The pages' HTML is generated, so tell the dev server where the entry
    // scripts are; it then pre-bundles React and icons before the first load.
    entries: ['src/pages/*/main.tsx'],
  },
})
