# Joel — Portfolio (Astro + Bun)

Bilingual editorial portfolio for a front-end developer. Built with **Astro 7**, **Bun**, route-based i18n, global CSS, self-hosted subsetted fonts, CSS-first motion and a small TypeScript layer for the theme, navigation, anchor alignment and the scripted interactive Q&A.

## Commands

```sh
bun install
bun run dev           # http://localhost:3001
bun run check         # TypeScript 7.1 type check (includes .astro via content mapper)
bun run format        # Biome: format Astro/TS/JSON/CSS
bun run format:check  # Biome: format check
bun run lint          # Biome: lint
bun run lint:fix      # Biome: safe lint fixes
bun run biome:check   # Biome: format + lint + import sorting
bun run fonts:subset  # Re-subset the webfonts to the glyphs used in src/
bun run build         # check + static build to dist/
bun run preview       # preview the build on port 3001
```

Port **3001** is used intentionally; port 3000 is reserved locally.

## How it is built

- **Astro** provides the pages, layout, components, static routes, native i18n and native cross-document view transitions.
- **Bun** installs dependencies and runs scripts.
- **CSS custom properties** power the design system, light/dark themes and responsive layout.
- **Self-hosted fonts** start from the latin subsets downloaded from Google Fonts and are reduced again with HarfBuzz (`subset-font`) to the glyphs the site actually uses: 128 glyphs for Inter Tight, 121 for Instrument Serif italic (ASCII plus Spanish and typography) and only the digits for JetBrains Mono, which renders the 01-07 folios. The result is about 46 KB across the three woff2 files. They are preloaded, declared with `font-display: swap` and paired with metric-matched fallbacks so the swap does not move the layout. Run `bun run fonts:subset` after changing copy that adds new characters; the full latin sources live in `scripts/fonts/`.
- **Vanilla TypeScript** handles theme persistence with a View Transitions reveal, the mobile dialog menu, active navigation, hash alignment, the floating project preview and the scripted Q&A. Scroll progress, the auto-hiding header and reveal-on-scroll are CSS-only.
- Page copy lives in `src/scripts/content/en.ts` and `src/scripts/content/es.ts` and is rendered server-side through `src/i18n.ts`; the scripted Q&A answers live in `src/scripts/assistant.ts` and load on the first interaction with the Q&A.

## TypeScript

- Strict Astro config: `tsconfig.json` extends `astro/tsconfigs/strict` and registers `@astrojs/ts-content-mapper` under `contentMappers` for `.astro` files, so TypeScript 7.1 (`tsc`) checks components directly.
- `bun run check` runs `tsc --noEmit --runExternalCode`. The `--runExternalCode` flag is required by TypeScript because content mappers execute package code during compilation.
- `@astrojs/check` is no longer needed: `astro check` does not support TypeScript 7 and is replaced by the content mapper.
- Shared locale types live in `src/scripts/types.ts`; `TranslationKey` is derived from the English dictionary so missing keys fail at compile time.
- The client entry initializes once per page load; `scroll.ts` centralizes offset-aware anchor scrolling.
- Behaviour is split by responsibility: `theme.ts`, `menu.ts`, `navigation.ts`, `project-preview.ts` and `console.ts` are initialized from `main.ts`, which Astro emits as a single client entry. One entry avoids one script request per component and the shared-chunk chain between them.
- `theme.ts` uses the View Transitions API for the tilted-page theme reveal: a sheet angled at about 8° grows from the click to dark and folds back to light, with a narrower polygon below 640px. It falls back to an instant change when the API is unavailable and respects `prefers-reduced-motion`. The reveal itself is CSS (`themes.css`); JS starts the transition, persists the choice and updates the meta tags.
- The Q&A form validates questions with native string checks, so no validation library ships to the browser.
- Bun runtime types come from `@types/bun`; there is no direct `@types/node` dependency.

## i18n

Language content is route-based:

- `/` — language selector: reads the browser/system language and redirects
- `/en/` — English
- `/es/` — Spanish

The selector prefers the first supported language in `navigator.languages` and falls back to English. Both language routes are statically rendered with translated content and metadata, `<html lang>`, canonical links and `hreflang` alternates. The `EN / ES` switch is a pair of links between the routes, so the current language is shareable through the URL; no separate language preference is stored. The alternate route is prefetched only on intent (hovering or focusing the switch, or opening the mobile menu), so the initial load does not download the other locale. The theme is the only client-side preference and it remains in `localStorage`.

## CSS architecture

CSS stays global, split by responsibility under `src/styles/`. It is **not** CSS Modules: the design system, theme overrides and the TypeScript modules rely on shared class names.

`build.inlineStylesheets: 'always'` in `astro.config.ts` inlines the shared stylesheet into each static page, so CSS is not a render-blocking request. The site has one page per language, which makes the caching trade-off acceptable.

- `global.css` only contains imports; order matters.
- `fonts.css` declares the downloaded faces and the metric-matched local fallbacks.
- `tokens.css` / `base.css` hold the design tokens and reset.
- `layout/` contains header, menu and footer.
- `sections/` contains one file per page section, plus shared section primitives.
- `themes.css`, `responsive.css` and `motion.css` are cross-cutting and imported last.

## Biome

The project uses **Biome 2.6.11** for formatting and linting:

- Config: `biome.json`
- Scope: Astro, JS, TS, JSON and CSS.
- Astro formatting/linting uses Biome's experimental full support (`html.experimentalFullSupportEnabled` and `html.formatter.enabled`). `tsc --noEmit --runExternalCode` validates the Astro types through the content mapper.
- Rules: single quotes, no semicolons, 80-column width, 2-space indentation, recommended lint preset.
- Prettier is not required.

## `bunfig.toml`

The project respects the existing Bun configuration:

- `exact = true` — pinned dependency versions.
- `linker = "isolated"` — isolated installs.
- `ignoreScripts = true` — no package lifecycle scripts.
- `minimumReleaseAge = 432000` — packages must be at least 5 days old.
- `[run] bun = true` — run scripts with Bun.

Dependencies are pinned to exact versions. The 5-day release-age rule is bypassed for `astro`, `typescript` and the TypeScript platform binaries `@typescript/typescript-win32-x64` and `@typescript/typescript-linux-x64` through `minimumReleaseAgeExcludes`, which allows Astro **7.5.2** with TypeScript **7.1.2** on Windows and Linux CI; any other package still has to be at least 5 days old. Keep `bun.lock` committed and review the exclusions before bumping dependencies.

## Structure

```txt
src/
  assets/fonts/              Subsetted woff2 files generated by scripts/subset-fonts.ts
  pages/index.astro          Language selector (/)
  pages/en/index.astro       English route (/en/)
  pages/es/index.astro       Spanish route (/es/)
  pages/llms.txt.ts          Generated /llms.txt for AI agents
  pages/robots.txt.ts        Generated /robots.txt with the sitemap URL
  pages/sitemap.xml.ts       Generated /sitemap.xml with hreflang alternates
  layouts/HomePage.astro     Shared page composition per locale
  layouts/BaseLayout.astro   Head, metadata, header, menu, footer, scripts
  components/                Hero, Work, About, Services, Demo, Stack, Contact
  i18n.ts                    t(lang, key) helper + locale exports
  scripts/
    main.ts                  Single client entry for all page behaviour
    theme.ts                 Theme persistence and view-transition reveal
    menu.ts                  Mobile dialog menu
    navigation.ts            Header state, active nav, hash sync and anchor alignment
    prefetch.ts              Intent-based prefetch for the alternate locale
    scroll.ts                Offset-aware anchor scrolling
    dom.ts                   Typed query helpers
    types.ts                 Locale type
    translations.ts          Dictionary assembly + TranslationKey
    content/en.ts            English copy
    content/es.ts            Spanish copy
    assistant.ts             Scripted Q&A answers (lazy-loaded)
    project-preview.ts       Floating preview for Work
    console.ts               Scripted Q&A logic for Demo
  styles/
    global.css               Imports only (fonts first)
    fonts.css                @font-face (swap) + metric-matched fallbacks
    tokens.css               Design tokens
    base.css                 Reset, base elements, scroll progress
    layout/                  header.css, menu.css, footer.css
    sections/                shared.css, hero.css, work.css, about.css, services.css, demo.css, stack.css, contact.css
    themes.css               Light/dark overrides
    responsive.css           Breakpoints
    motion.css               Reveal + reduced motion
  env.d.ts
public/
  favicon.svg
  grain-light.svg
  grain-dark.svg
  og-en-light.png            1200x630 Open Graph image, English, light theme
  og-en-dark.png             1200x630 Open Graph image, English, dark theme
  og-es-light.png            1200x630 Open Graph image, Spanish, light theme
  og-es-dark.png             1200x630 Open Graph image, Spanish, dark theme
  _headers                   Cache and security headers for Cloudflare Pages / Netlify
  .nojekyll                  Keeps _astro/ working on branch-based GitHub Pages deploys
scripts/
  fonts/                     Full latin woff2 sources for subsetting
  subset-fonts.ts            Rebuilds src/assets/fonts from scripts/fonts
  subset-font.d.ts           Types for subset-font
.github/workflows/
  deploy.yml                 Biome check + build + GitHub Pages deploy
astro.config.ts
biome.json
bunfig.toml
docs/
  animaciones-js-vs-css.md   Audit of what stays in JS and why
```

## Customize

- **Name / email / social links**: `src/layouts/BaseLayout.astro`, `src/components/Contact.astro`, `src/scripts/content/` and the Open Graph `og:url` in `BaseLayout.astro`.
- **Site copy, work cases and Q&A answers**: `src/scripts/content/en.ts`, `src/scripts/content/es.ts`, `src/scripts/assistant.ts` and `src/components/Work.astro`. After adding new characters to the copy, run `bun run fonts:subset`.
- **Fonts**: replace the full latin woff2 sources in `scripts/fonts/`, then update `src/styles/fonts.css`, the preloads in `src/layouts/BaseLayout.astro` and the fallback metrics, and run `bun run fonts:subset` to regenerate `src/assets/fonts/`.
- **Language routes and locales**: `astro.config.ts`, `src/pages/`, `src/layouts/HomePage.astro`.
- **Theme and layout CSS**: `src/styles/` (fonts, tokens, base, layout, sections, themes, responsive, motion).
- **Client behaviour**: `src/scripts/` - all modules initialized from one client entry (theme, menu, navigation, Work preview and Demo Q&A).
- **Social preview**: `public/og-en-light.png`, `og-en-dark.png`, `og-es-light.png` and `og-es-dark.png` (1200×630, around 60 KB each) plus the Open Graph tags in `BaseLayout.astro`. Each locale uses its own pair; most scrapers use the first image, and the dark variant is declared as a second `og:image`.

## Deploy to GitHub Pages

1. Run `bun run build`. Set the public origin and, for a project site, the base path:

```sh
SITE_URL="https://joelgaraydev.github.io" BASE_PATH="/portfolio/" bun run build
```

`SITE_URL` and `BASE_PATH` are read by `astro.config.ts`; the defaults are `https://joelgaraydev.github.io` and `/`. Change them before publishing, or pass them at build time.
2. Publish the `dist/` folder.

The favicon, language links, canonical, hreflang tags and Open Graph image use `import.meta.env.BASE_URL` / `Astro.site`; Astro rewrites bundled assets with the base path. With `BASE_PATH="/portfolio/"`, the language routes become `/portfolio/en/` and `/portfolio/es/`, and `/portfolio/` is the language selector.

`public/.nojekyll` ships with the build, so `_astro/` is served even if `dist/` is published to a branch that still runs Jekyll.

`public/_headers` adds long-lived immutable caching for `_astro/*` and basic security headers (`nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`) for hosts that read the `_headers` format, such as Cloudflare Pages or Netlify. GitHub Pages ignores it.

On a GitHub Pages project site (`joelgaraydev.github.io/portfolio/`), crawlers only read `/robots.txt` at the domain root, while the generated file is served at `/portfolio/robots.txt`; `/llms.txt` is served at `/portfolio/llms.txt` for the same reason. Submit `/portfolio/sitemap.xml` directly in Search Console, or use a custom domain or user site so `robots.txt`, `llms.txt` and the sitemap are served from the root. A custom domain also lets a host that supports `_headers` apply the cache rules.

## Notes

- The light/dark preference is stored in `localStorage` once the user toggles the theme; until then it follows the system `prefers-color-scheme`. Language is not stored: `/` redirects on every visit based on `navigator.languages`.
- Route changes use native cross-document view transitions (`@view-transition`); the theme toggle uses the View Transitions API and changes instantly when it is unavailable. Both respect `prefers-reduced-motion`. Firefox falls back to instant navigation.
- `/llms.txt` describes the site for AI agents, including the GitHub profile, and the head links to it as a `text/plain` alternate. `/robots.txt` allows crawling and points to `/sitemap.xml`; the sitemap lists both language routes with `hreflang` alternates. All three are emitted at the site root at build time.
- `BaseLayout.astro` adds localized `Person`, `WebSite` and `ProfilePage` JSON-LD, with the GitHub profile linked as `sameAs`.
- Fonts are self-hosted, subsetted to the glyphs used by the site (`bun run fonts:subset`) and declared with `font-display: swap` plus metric-matched fallbacks: text paints immediately with the fallback and swaps to the webfont without a noticeable layout shift.
- CI (`.github/workflows/deploy.yml`) runs `bun run biome:check` and `bun run build` (which includes `tsc`) before deploying to GitHub Pages.
- The GitHub profile README lives in a separate repo (`joelgaraydev/joelgaraydev`), outside this portfolio.
- The Q&A is a scripted demo: no API keys, no network requests and no data collection.
