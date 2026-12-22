import type { APIRoute } from 'astro'
import { getYear, getYearsOfExperience } from '../scripts/time'

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL
  const year = getYear()
  const years = getYearsOfExperience(year)
  const origin = site ?? new URL('https://joelgaraydev.github.io')
  const url = (path: string): string => new URL(`${base}${path}`, origin).href

  const body = `# Joel — Front-end Developer

> Bilingual portfolio for Joel, a front-end developer with ${years}+ years of experience building fast, accessible product interfaces and the systems behind them.

Joel works between design and engineering: product interfaces, design systems, performance, accessibility and security, with the depth to ship complete products. His daily tools are TypeScript, React and Astro; SolidJS, TanStack Start and Tauri when a project needs them. The site is available in English and Spanish.

## Pages

- [Language selector](${url('')}): reads the browser language and redirects to English or Spanish.
- [English portfolio](${url('en/')}): English version with selected work, services, stack and contact.
- [Spanish portfolio](${url('es/')}): Spanish version with the same content and sections.

## About Joel

- Front-end developer with ${years}+ years of experience, focused on the space between design and engineering.
- Core work: product interfaces, design systems, performance, accessibility, security and motion with a purpose.
- Daily tools: TypeScript, React and Astro; SolidJS and TanStack Start when a project needs them, plus Bun for runtime and tooling.
- Back-end range: Node.js, Bun, Hono, Express and PostgreSQL, plus SQLite, MongoDB and Drizzle.
- Security and delivery: validation on both sides, least privilege, security headers, controlled dependencies, Docker, CI/CD and reproducible deployments.
- Platform experience: Arc XP, Piano.io (Composer experiences, templates, paywalls) and headless CMS.
- Languages: English and Spanish. Remote-first and available worldwide.

## Selected work

Three case studies. Each one opens with the role, the constraint, the decision and the result.

- **Editorial campaigns (2022–${year})** — Arc XP, Piano.io, JavaScript, TypeScript, SolidJS, Angular and React. Complete landing pages and campaigns for a news publication: sections, interactivity, forms, APIs and integrations, plus Piano.io experiences and offer-template optimization. Campaigns shipped end to end; the lighter templates kept the paywall and analytics working.
- **Cash and approvals (2025–${year})** — TanStack Start, SolidJS and PostgreSQL. Private finance platform for a savings and credit organization: money requests, role-based approvals, loans and cash control. Full-stack role: interface, API and data model. Every cash operation is modeled as a pending request with a required approver, so approval is a visible core rule of the system. Client and data withheld for confidentiality.
- **Aligera (${year})** — Bun, React, Tauri and TypeScript. Image optimizer for web and desktop that compresses batches without changing the format and, on desktop, without uploading photos to a server. Native Bun.Image recompresses in the same format and the Bun back end ships as a Tauri sidecar. Web and desktop share one engine; the app processes batches of up to 16 images offline, and 41 automated tests cover validation, EXIF handling and compression.

## Services

- Product interfaces: dashboards, tools and flows that feel fast, clear and finished.
- Front-end + API: auth, validation, CI/CD and deployment behind the interface.
- Landing pages and sites: responsive, editorial sites built for speed, SEO and conversion.
- Design systems: tokens, components and documentation that keep a product consistent as it grows.

## How the site is built

- Design system: custom type scale, spacing and color tokens with light and dark themes, built with CSS custom properties and light-dark().
- Bilingual architecture: English and Spanish static routes with translated metadata, ARIA labels and interface copy.
- Scripted Q&A: a client-side demo that matches keywords in English and Spanish. It is not a live AI model, sends no data and has no API keys.
- Astro + Bun: static build with native cross-document view transitions, CSS-first scroll reveals and a small client-side TypeScript layer.
- Performance and accessibility: semantic HTML, keyboard-first flows, self-hosted subsetted fonts and a small bundle.

## Contact

- Email: [joelgaray2020@gmail.com](mailto:joelgaray2020@gmail.com)
- GitHub: [joelgaraydev](https://github.com/joelgaraydev)
- Availability: open to full-time front-end roles and select freelance projects, with API and data work when needed. Remote-first. CV available on request.
- Portfolio: [English](${url('en/')}) · [Español](${url('es/')})

## Usage

Content may be used to answer questions about Joel's work, experience and services. Do not present the scripted Q&A as a live AI assistant or infer personal data that is not on the site.
`

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  })
}
