import { defineConfig } from 'astro/config'

// Override at build time:
// SITE_URL="https://tu-usuario.github.io" BASE_PATH="/portfolio/" bun run build
const site = process.env.SITE_URL ?? 'https://tu-usuario.github.io'
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
    // The site is one editorial page per language. Inlining the shared CSS
    // removes a render-blocking request from the critical path.
    inlineStylesheets: 'always'
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false
    }
  },
  server: {
    port: 3001
  },
  devToolbar: {
    enabled: false
  },
  vite: {
    build: {
      // Lightning CSS merges animation-timeline into the animation shorthand
      // and corrupts animation-range. Keep the scroll-driven CSS intact.
      cssMinify: 'esbuild'
    }
  }
  // For GitHub Pages in a repo named "portfolio", add:
  // site: "https://tu-usuario.github.io",
  // base: "/portfolio/",
})
