import type { Locale } from './types'

export type AssistantAnswer = {
  keys: string[]
  text: Record<Locale, string>
}

export const assistantAnswers: AssistantAnswer[] = [
  {
    keys: [
      'what does joel do',
      'what does he do',
      'what do you do',
      'what is his role',
      'what is your role',
      'what he does',
      'his job',
      'your job',
      'que hace joel',
      'que hace',
      'que haces',
      'a que se dedica',
      'se dedica',
      'de que trabaja',
      'en que trabaja',
      'que trabajo hace',
      'quien es joel',
      'quien es',
      'role',
      'rol'
    ],
    text: {
      en: 'Joel is a front-end developer with {yearsPlus} years of experience. His core is the interface: product experiences, design systems, performance, accessibility and security. When a project needs it, he also works across the API and data layer, with CI/CD in the loop. TypeScript, React and Astro are his daily tools.',
      es: 'Joel es desarrollador front-end con más de {years} años de experiencia. Su fuerte es la interfaz: experiencias de producto, sistemas de diseño, rendimiento, accesibilidad y seguridad. Cuando un proyecto lo necesita, también trabaja en la API y la capa de datos, con CI/CD en el ciclo. TypeScript, React y Astro son sus herramientas diarias.'
    }
  },
  {
    keys: [
      'hello',
      'hi',
      'hey',
      'hola',
      'buenas',
      'buenos dias',
      'good morning'
    ],
    text: {
      en: "This is a scripted Q&A, not a live model. I can tell you what Joel does, his selected work, his stack, services, security or whether he's available. What do you want to know?",
      es: 'Esto es un guion de preguntas y respuestas, no un modelo en vivo. Puedo contarte qué hace Joel, su trabajo seleccionado, su stack, servicios, seguridad o si está disponible. ¿Qué quieres saber?'
    }
  },
  {
    keys: [
      'what can he build',
      'what can you build',
      'what do you build',
      'services',
      'capabilities',
      'what does he build',
      'que construye',
      'que puede construir',
      'que puede hacer',
      'que sabe hacer',
      'servicios',
      'capacidades',
      'construir'
    ],
    text: {
      en: 'Product interfaces, design systems, complete landing pages and campaigns, and front-end plus API work. He leads the front end, handles the back end when the project calls for it, and builds with security and CI/CD from the start.',
      es: 'Interfaces de producto, sistemas de diseño, landings y campañas completas, y trabajo front-end con API. Se encarga del front-end, resuelve el back-end cuando el proyecto lo necesita y construye con seguridad y CI/CD desde el inicio.'
    }
  },
  {
    keys: [
      'stack',
      'tech',
      'tools',
      'technologies',
      'react',
      'astro',
      'typescript',
      'solid',
      'tanstack',
      'bun',
      'language',
      'tecnologias',
      'herramientas',
      'pila',
      'con que trabaja',
      'que tecnologias usa',
      'con que herramientas'
    ],
    text: {
      en: 'His daily stack is TypeScript, React and Astro, with SolidJS and TanStack Start when the project calls for it. On the server side: Node.js, Bun, Hono and PostgreSQL. On the editorial side: Arc XP, Piano.io and headless CMS. The tools are only half the story — accessibility, security, performance budgets and clean component APIs matter just as much, backed by Docker and CI/CD in the delivery pipeline.',
      es: 'Su stack diario es TypeScript, React y Astro, con SolidJS y TanStack Start cuando el proyecto lo pide. Del lado del servidor: Node.js, Bun, Hono y PostgreSQL. En el lado editorial: Arc XP, Piano.io y CMS headless. Las herramientas son solo la mitad: accesibilidad, seguridad, presupuestos de rendimiento e interfaces de componentes limpias importan igual, con Docker y CI/CD en el flujo de entrega.'
    }
  },
  {
    keys: [
      'selected work',
      'work',
      'projects',
      'project',
      'case',
      'cases',
      'case study',
      'case studies',
      'portfolio',
      'trabajo',
      'trabajos',
      'proyectos',
      'proyecto',
      'caso',
      'casos',
      'caso de estudio',
      'casos de estudio',
      'portafolio'
    ],
    text: {
      en: 'The selected work section has three cases. Editorial campaigns (2022–{year}): complete landings with sections, forms, APIs and integrations, plus Piano.io experiences and templates. Cash and approvals: a private finance platform with role-based approvals, built full-stack. Aligera: an image optimizer for web and desktop, built with Bun, React and Tauri, that processes batches offline. Each case opens with role, constraint, decision and result.',
      es: 'La sección de trabajo seleccionado tiene tres casos. Campañas editoriales (2022–{year}): landings completas con secciones, formularios, APIs e integraciones, más experiencias y plantillas en Piano.io. Caja y aprobaciones: una plataforma privada de finanzas con aprobaciones por rol, construida full-stack. Aligera: un optimizador de imágenes para web y escritorio, construido con Bun, React y Tauri, que procesa lotes sin conexión. Cada caso abre con rol, restricción, decisión y resultado.'
    }
  },
  {
    keys: [
      'this site',
      'inside this site',
      'the site',
      'the build',
      'build notes',
      'built',
      'build',
      'site',
      'inside',
      'sitio',
      'dentro',
      'este sitio',
      'dentro de este sitio',
      'notas de build'
    ],
    text: {
      en: 'This site is a case study: a design system with a point of view, a bilingual EN/ES architecture with static routes and a scripted Q&A — built with Astro and Bun, with TypeScript for the interactive parts. The Selected work section collects the cases; each one opens with role, constraint, decision and result.',
      es: 'Esta página es un caso de estudio: un sistema de diseño con identidad propia, una arquitectura bilingüe EN/ES con rutas estáticas y un guion de preguntas y respuestas, construida con Astro y Bun, con TypeScript para las partes interactivas. La sección de trabajo seleccionado reúne los casos; cada uno abre con rol, restricción, decisión y resultado.'
    }
  },
  {
    keys: [
      'ai',
      'ia',
      'copilot',
      'copiloto',
      'gpt',
      'llm',
      'artificial',
      'automation',
      'inteligencia',
      'automatizacion',
      'usa la ia',
      'como usa la ia',
      'flujo con ia',
      'inteligencia artificial'
    ],
    text: {
      en: "AI helps with exploration, scaffolding, tests and documentation. It doesn't make product decisions: architecture, accessibility and the final review stay with Joel.",
      es: 'La IA ayuda a explorar, armar componentes, escribir pruebas y documentar. No toma decisiones de producto: la arquitectura, la accesibilidad y la revisión final quedan en manos de Joel.'
    }
  },
  {
    keys: [
      'available',
      'availability',
      'hire',
      'job',
      'role',
      'freelance',
      'contact',
      'email',
      'cv',
      'resume',
      'curriculum',
      'disponible',
      'contratar',
      'trabajar',
      'trabaja',
      'contacto',
      'correo',
      'esta disponible',
      'puedo contratarlo',
      'remote',
      'remoto',
      'remota'
    ],
    text: {
      en: 'Yes — Joel is open to front-end roles and select freelance projects, and can cover the API or data layer when needed. Remote-friendly. You can ask for his CV or start a conversation at joelgaray2020@gmail.com.',
      es: 'Sí, Joel está disponible para puestos front-end y proyectos freelance seleccionados, y puede cubrir la API o la capa de datos cuando hace falta. Remoto. Puedes pedir su CV o empezar una conversación en joelgaray2020@gmail.com.'
    }
  },
  {
    keys: [
      'experience',
      'platform experience',
      'platforms',
      'cms',
      'arc xp',
      'arc',
      'piano',
      'piano io',
      'paywall',
      'paywalls',
      'subscriptions',
      'suscripciones',
      'plataformas',
      'experiencia',
      'editorial',
      'publishing',
      'media'
    ],
    text: {
      en: "Joel has {yearsPlus} years of experience on editorial and subscription products with Arc XP, Piano.io and headless CMSs — content models, paywalls, entitlements, Piano.io templates, Composer experiences and front-end integration. From 2022 to {year} he built campaign landings with sections, forms, APIs and integrations. It's the kind of work where the CMS, the paywall and the interface have to cooperate.",
      es: 'Joel tiene más de {years} años de experiencia en productos editoriales y de suscripción con Arc XP, Piano.io y CMS headless: modelos de contenido, muros de pago, permisos, plantillas de Piano.io, experiencias en Composer e integración front-end. Entre 2022 y {year} construyó landings de campaña con secciones, formularios, APIs e integraciones. Es el tipo de trabajo donde el CMS, el muro de pago y la interfaz tienen que coordinarse.'
    }
  },
  {
    keys: [
      'about',
      'who',
      'experience',
      'background',
      'biography',
      'sobre',
      'quien',
      'experiencia',
      'trayectoria'
    ],
    text: {
      en: 'Joel is a front-end developer focused on the space between design and engineering. His core is the interface; when needed, he can also take the API and data layer. He cares about clean component APIs, motion with a purpose, accessibility and security from the first commit, with CI/CD in the loop.',
      es: 'Joel es un desarrollador front-end enfocado en el espacio entre diseño e ingeniería. Su fuerte es la interfaz; cuando hace falta, también puede hacerse cargo de la API y la capa de datos. Le importan las interfaces de componentes limpias, el movimiento con propósito, la accesibilidad y la seguridad desde el primer commit, con CI/CD en el ciclo.'
    }
  },
  {
    keys: [
      'performance',
      'accessible',
      'accessibility',
      'seo',
      'speed',
      'vitals',
      'rendimiento',
      'accesibilidad',
      'optimizacion',
      'core web vitals'
    ],
    text: {
      en: 'Performance and accessibility are constraints from day one, not clean-up tasks. Think semantic HTML, keyboard-first flows, Core Web Vitals budgets and component APIs that are hard to misuse.',
      es: 'Rendimiento y accesibilidad son restricciones desde el día uno, no tareas de limpieza. HTML semántico, flujos con teclado, presupuestos de Core Web Vitals e interfaces de componentes difíciles de usar mal.'
    }
  },
  {
    keys: [
      'ci/cd',
      'ci cd',
      'cicd',
      'continuous delivery',
      'continuous deployment',
      'deploy',
      'deployment',
      'security',
      'secure',
      'app security',
      'owasp',
      'auth',
      'authentication',
      'validation',
      'despliegue',
      'entrega continua',
      'seguridad',
      'seguro',
      'autenticacion',
      'validacion'
    ],
    text: {
      en: 'Security is a constraint from the first commit: validation on both sides, least privilege, controlled dependencies and security headers. CI/CD closes the loop with automated checks, previews and reproducible deploys — security is reviewed in every change, not at the end.',
      es: 'La seguridad es una restricción desde el primer commit: validación en ambos lados, permisos mínimos, dependencias controladas y cabeceras de seguridad. CI/CD cierra el ciclo con comprobaciones automáticas, vistas previas y despliegues reproducibles; la seguridad se revisa en cada cambio, no al final.'
    }
  },
  {
    keys: ['thanks', 'thank you', 'gracias', 'thx', 'te agradezco'],
    text: {
      en: 'Anytime. If you want to take the conversation further, the fastest route is joelgaray2020@gmail.com.',
      es: 'Cuando quieras. Si quieres llevar la conversación más lejos, la vía más rápida es joelgaray2020@gmail.com.'
    }
  }
]

export const assistantFallback: Record<Locale, string> = {
  en: "I didn't catch that one. This is a scripted Q&A, so it works best with direct questions. Try: “What does Joel do?”, “What work has he done?”, “What's his stack?”, “How does he handle security?” or “Is he available?”",
  es: 'No te entendí del todo. Esto es un guion de preguntas y respuestas, así que funciona mejor con preguntas directas. Prueba: «¿Qué hace Joel?», «¿Qué trabajos ha hecho?», «¿Cuál es su stack?», «¿Cómo maneja la seguridad?» o «¿Está disponible?».'
}
