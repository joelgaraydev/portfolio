import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL
  const origin = site ?? new URL('https://joelgaraydev.github.io')
  const sitemap = new URL(`${base}sitemap.xml`, origin).href
  const body = `User-agent: *
Allow: /

Sitemap: ${sitemap}
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
