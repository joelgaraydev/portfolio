import type { APIRoute } from 'astro'

const escapeXml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;')

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL
  const origin = site ?? new URL('https://joelgaraydev.github.io')
  const absolute = (path: string): string =>
    new URL(`${base}${path}`, origin).href
  const pages = [
    { path: 'en/', lang: 'en' },
    { path: 'es/', lang: 'es' }
  ]

  const urls = pages
    .map((page) => {
      const alternates = [
        ...pages.map(
          (alternate) =>
            `    <xhtml:link rel="alternate" hreflang="${alternate.lang}" href="${escapeXml(absolute(alternate.path))}" />`
        ),
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(absolute('en/'))}" />`
      ].join('\n')

      return `  <url>
    <loc>${escapeXml(absolute(page.path))}</loc>
${alternates}
  </url>`
    })
    .join('\n')

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  })
}
