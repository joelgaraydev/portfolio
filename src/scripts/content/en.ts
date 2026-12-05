/* =========================================================
   Portfolio copy — English / Español
   ========================================================= */

export const en = {
  'meta.title': 'Joel — Front-end Developer',
  'meta.description':
    'Joel is a front-end developer focused on product interfaces and design systems, with the back-end depth to ship complete products. React, Astro, TypeScript and Node.js.',
  'meta.ogAltLight': 'Joel — Front-end Developer, light theme',
  'meta.ogAltDark': 'Joel — Front-end Developer, dark theme',
  skip: 'Skip to content',

  'nav.work': 'Work',
  'nav.about': 'About',
  'nav.services': 'Services',
  'nav.demo': 'Demo',
  'nav.stack': 'Stack',
  'nav.contact': 'Contact',
  'nav.talk': "Let's talk",
  'nav.menu': 'Menu',
  'nav.close': 'Close',
  'common.openToWork': 'Open to work',

  'aria.language': 'Language',
  'aria.theme': 'Dark mode',
  'aria.primary': 'Primary',
  'aria.mobile': 'Mobile',
  'aria.navigation': 'Navigation',
  'aria.home': 'Joel — home',
  'aria.closeMenu': 'Close menu',
  'aria.consoleLog': 'Portfolio assistant conversation',
  'aria.ask': 'Ask a question about Joel',
  'aria.send': 'Send question',

  'hero.kicker': 'Front-end developer · Interfaces & APIs',
  'hero.remote': 'Remote-first · Available worldwide',
  'hero.title1': 'Precise interface',
  'hero.title2': '<em>Product with judgment</em><i class="accent">.</i>',
  'hero.lede':
    "I'm Joel, a front-end developer with 4+ years of experience. I build fast, accessible, carefully crafted product interfaces — and I work across the API and data when a project calls for it.",
  'hero.ctaWork': 'See the work',
  'hero.ctaAI': 'Talk to Joel.ai',
  'hero.spec.role': 'Role',
  'hero.spec.roleValue': 'Front-end developer',
  'hero.spec.focus': 'Focus',
  'hero.spec.focusValue': 'Product interfaces & design systems',
  'hero.spec.stack': 'Stack',
  'hero.spec.stackValue': 'TypeScript · React · Astro · Bun · PostgreSQL',
  'hero.spec.status': 'Status',
  'hero.spec.statusValue': 'Open to work',

  'marquee.accessibility': 'Accessibility',
  'marquee.apis': 'APIs',
  'marquee.fullstack': 'Full-stack',
  'marquee.designSystems': 'Design systems',

  'work.label': 'Selected work',
  'work.note': '2026 · Case studies',
  'work.title': 'Real work,<br><em>in production.</em>',
  'work.intro':
    'Three projects, three constraints. The problem, the decision and what changed. Open a case to see the full breakdown.',
  'work.detail.role': 'Role',
  'work.detail.constraint': 'Constraint',
  'work.detail.decision': 'Decision',
  'work.detail.result': 'Result',
  'work.case1.name': 'Cash and approvals',
  'work.case1.desc':
    'Private platform for a savings and credit organization: money requests, role-based approvals, loans and cash control. Client and data withheld for confidentiality.',
  'work.case1.tags': 'TanStack Start · SolidJS · PostgreSQL',
  'work.case1.meta': '2025–2026',
  'work.case1.role': 'Full-stack: interface, API and data model.',
  'work.case1.constraint':
    'Every cash operation moves real money, and in the old system it passed through several hands. There was no single source of who requested, processed and approved it.',
  'work.case1.decision':
    'I modeled every operation as a pending request with a required approver (subtreasurer), rather than a record written directly into the ledger.',
  'work.case1.result':
    'Approval became a core rule of the system, visible in the interface: every new operation shows who requested it, who processed it and who approved it.',
  'work.case2.name': 'Editorial campaigns',
  'work.case2.desc':
    'Complete landing pages and campaigns for a news publication: sections, interactivity, forms, API usage and integrations, plus Piano.io experience configuration and templates.',
  'work.case2.tags':
    'Arc XP · Piano.io · JavaScript · TypeScript · SolidJS · Angular · React',
  'work.case2.meta': '2022–2026',
  'work.case2.role':
    'Front-end and Piano.io specialist: landing structure, sections, interaction, forms, APIs, integrations and templates.',
  'work.case2.constraint':
    'Each campaign had its own design and a fixed date, but all shared the same CMS, paywall and the need to load fast on mobile. Forms, APIs and Piano.io pieces also had to be integrated without compromising performance.',
  'work.case2.decision':
    'I built each campaign as a complete landing — sections, interaction, forms and API calls — on reusable components. In Piano.io I configured experiences in Composer (segments, rules and tests) and optimized the offer templates to reduce their weight and load time.',
  'work.case2.result':
    'Campaigns shipped end to end with working forms and integrations; the optimized templates reduced page weight without breaking the paywall or analytics.',
  'work.case3.name': 'Aligera',
  'work.case3.desc':
    'Image optimizer for web and desktop: compresses batches without changing the format and, in the app, without uploading a single photo to a server.',
  'work.case3.tags': 'Bun · React · Tauri · TypeScript',
  'work.case3.meta': '2026',
  'work.case3.role':
    'Product and full-stack development: interface, optimization API, desktop packaging and tests.',
  'work.case3.constraint':
    'Compress without converting formats (a JPG had to stay a JPG), keep visual quality and never send a photo to a server.',
  'work.case3.decision':
    'I used native Bun.Image to recompress in the same format and packaged the same Bun back end as a Tauri sidecar: the offline app reuses the API instead of rewriting it.',
  'work.case3.result':
    'Web and desktop share the same engine; the app processes batches of up to 16 images offline, and 41 automated tests cover validation, EXIF handling and compression.',
  'work.preview.flow.request': 'Request',
  'work.preview.flow.approval': 'Approval',
  'work.preview.flow.cash': 'Cash',
  'work.preview.compress.before': 'Before',
  'work.preview.compress.after': 'After',
  'work.preview.compress.same': 'Same format',
  'work.case1.previewCategory': 'Private',
  'work.case1.previewRole': 'Full-stack',
  'work.case1.previewResult': 'Role-based approval',
  'work.case2.previewCategory': 'Editorial',
  'work.case2.previewRole': 'Front-end + Piano.io',
  'work.case2.previewResult': 'Sections, forms and APIs',
  'work.case3.previewCategory': 'Own product',
  'work.case3.previewRole': 'Web + desktop',
  'work.case3.previewResult': '16-image batches · offline',
  'work.more': 'Every case opens with role, constraint, decision and result.',
  'work.ask': "Let's talk about your project",
  'work.fact1.label': 'Selected cases',
  'work.fact2.label': 'Years of experience',
  'work.fact3.label': 'Languages',
  'work.fact4.label': 'Custom code',

  'about.label': 'About',
  'about.note': 'Front-end, end to end',
  'about.title': 'Design-minded.<br><em>Performance-obsessed.</em>',
  'about.lede':
    "I take products from an early idea to a working interface — and I'm comfortable in the API and data layer when the project calls for it.",
  'about.p1':
    'My job starts where the mockup ends. I build the component system, care about clean component APIs, motion with a purpose, accessibility and security from the first commit.',
  'about.p2':
    'I build systems that scale and pages that load fast. My core is the browser; when a feature needs it, I can also move through the API and the database, with CI/CD and security in the loop.',
  'about.facts.based': 'Based',
  'about.facts.remote': 'Remote-first',
  'about.facts.languages': 'Languages',
  'about.facts.languagesValue': 'English · Spanish',
  'about.facts.focus': 'Focus',
  'about.facts.focusValue':
    'Product interfaces · Design systems · APIs when the product needs them',
  'about.facts.status': 'Status',
  'about.facts.statusValue': 'Open to front-end roles',
  'about.principle1.title': 'Performance is a feature',
  'about.principle1.text':
    'Perceived speed is part of the design. I protect it with lean bundles, deliberate caching and Core Web Vitals budgets.',
  'about.principle2.title': 'Accessibility by default',
  'about.principle2.text':
    'Semantic HTML, keyboard flows and contrast are the baseline. If it only works with a mouse, it does not work.',
  'about.principle3.title': 'The details are the product',
  'about.principle3.text':
    'The last 10% is what makes an interface feel finished. I sweat the spacing, states, motion and edge cases.',
  'about.principle4.title': 'Security at every layer',
  'about.principle4.text':
    'Validation on both sides, least privilege and controlled dependencies from the first commit. CI/CD closes the loop with automated checks and reproducible deploys.',

  'services.label': 'Services',
  'services.note': 'For teams & freelance work',
  'services.title': 'What I can<br><em>solve.</em>',
  'services.intro':
    'I take responsibility for the front end and contribute to the API and data layer when the project requires it.',
  'services.1.title': 'Product interfaces',
  'services.1.text':
    'Dashboards, tools and flows that feel fast, clear and finished.',
  'services.2.title': 'Front-end + API',
  'services.2.text':
    'The API and data layer behind the interface: auth, validation, CI/CD and deployment when the project calls for it.',
  'services.3.title': 'Landing pages & sites',
  'services.3.text':
    'Responsive, editorial sites built for speed, SEO and conversion.',
  'services.4.title': 'Design systems',
  'services.4.text':
    'Tokens, components and documentation that keep a product consistent as it grows.',
  'services.foot':
    'Performance, accessibility and security are part of every build.',
  'services.cta': "Tell me what you're building",

  'ai.label': 'Interactive demo',
  'ai.title': 'It works.<br><em>Try it.</em>',
  'ai.lede':
    'A small scripted assistant that answers questions about Joel, the site and the stack. No backend, no API keys and no data leaves your browser. The interface around it is the point.',
  'ai.step1.title': 'The constraint',
  'ai.step1.text':
    'No model, no backend, no API keys. Just a small scripted demo that runs entirely in the browser.',
  'ai.step2.title': 'The interface',
  'ai.step2.text':
    'Typed answers, quick prompts and a live region so the conversation works for everyone.',
  'ai.step3.title': 'The result',
  'ai.step3.text':
    "A useful answer in seconds. When it doesn't know, it says so and points you somewhere useful.",
  'ai.console.title': 'joel.ai / scripted demo',
  'ai.console.ready': 'ready',
  'ai.greeting':
    "Hi — I'm a small scripted demo. Ask me what Joel does, his selected work, his stack, services, security or availability.",
  'ai.you': 'You',
  'ai.prompt.role': 'What he does',
  'ai.prompt.stack': 'His stack',
  'ai.prompt.work': 'Selected work',
  'ai.prompt.services': 'Services',
  'ai.prompt.experience': 'Experience',
  'ai.prompt.security': 'Security',
  'ai.prompt.availability': 'Availability',
  'ai.placeholder': 'Ask about his work, stack, services or security...',
  'ai.note': 'Scripted demo · no API keys · nothing leaves your browser',
  'ai.error.required': 'Type a question first.',
  'ai.error.long': 'Keep it to 140 characters or fewer.',

  'stack.label': 'Toolkit',
  'stack.note': 'Chosen for the long run',
  'stack.title': "Tools change.<br><em>Fundamentals don't.</em>",
  'stack.intro':
    'A practical stack, chosen for speed, maintainability and a developer experience that does not get in the way.',
  'stack.languages': 'Languages',
  'stack.frameworks': 'Frameworks',
  'stack.runtime': 'Runtime & data',
  'stack.platforms': 'Platforms',
  'stack.delivery': 'Delivery & security',
  'stack.security': 'Security',
  'stack.auth': 'Auth',
  'stack.validation': 'Validation',
  'stack.craft': 'Craft',
  'stack.accessibility': 'Accessibility',
  'stack.aiPairing': 'AI pair programming',
  'stack.footer':
    'Also in the loop: design systems, motion, testing, security reviews, performance budgets and Core Web Vitals.',

  'contact.label': 'Contact',
  'contact.status': 'Open to work',
  'contact.title': 'Shall we ship<br><em>your product?</em>',
  'contact.copy':
    'Available for full-time front-end roles, plus select freelance projects. Comfortable in the API and data layer when the project calls for it. Remote-first. CV available on request.',
  'contact.email': 'Email',
  'footer.backTop': 'Back to top ↑',
  'footer.credit': 'Designed and built with care.'
} as const
