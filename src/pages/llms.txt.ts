import type { APIRoute } from 'astro'

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL
  const origin = site ?? new URL('https://tu-usuario.github.io')
  const url = (path: string): string => new URL(`${base}${path}`, origin).href

  const body = `# Joel — Front-end Developer

> Bilingual portfolio for Joel, a front-end developer focused on product interfaces, design systems, performance and accessibility.

Joel builds fast, accessible product interfaces with React, Astro and TypeScript. When a project needs it, he also works across the API and data layer. The site is available in English and Spanish.

## Pages

- [English portfolio](${url('en/')}): English version with selected work, services and contact.
- [Spanish portfolio](${url('es/')}): Spanish version with the same content and sections.

## About Joel

- Front-end developer focused on the space between design and engineering.
- Core work: product interfaces, design systems, performance, accessibility, security and motion with a purpose.
- Daily tools: TypeScript, React and Astro; SolidJS and TanStack Start when a project needs them.
- Back-end range: Node.js, Bun, Hono and PostgreSQL.
- Security and delivery: validation on both sides, least privilege, security headers, CI/CD and reproducible deployments.
- Platform experience: Arc XP, Piano.io (templates, Composer experiences, paywalls) and headless CMS.

## Selected work

The portfolio includes a selected work section with three case studies. Each one opens with the role, the constraint, the decision and the result.

## Build notes

- Design system: custom type scale, spacing and color tokens with light and dark themes, built with CSS custom properties.
- Bilingual architecture: English and Spanish static routes with translated metadata, ARIA labels and interface copy.
- Interactive console: a scripted, client-side demo that matches keywords in English and Spanish. It is not a live AI model, sends no data and has no API keys.
- Astro + Bun: static build with native cross-document view transitions and a small client-side TypeScript layer.

## Contact

- Email: [hola@joel.dev](mailto:hola@joel.dev)
- Portfolio: [English](${url('en/')}) · [Español](${url('es/')})

## Usage

Content may be used to answer questions about Joel's work, experience and services. Do not present the scripted console as a live AI assistant or infer personal data that is not on the site.
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
