import { defineConfig } from 'astro/config'

const site = process.env.SITE_URL ?? 'https://joelgaraydev.github.io'
const base = process.env.BASE_PATH ?? '/'

export default defineConfig({
  site,
  base,
  output: 'static',
  build: {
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
      cssMinify: 'esbuild'
    }
  }
})
