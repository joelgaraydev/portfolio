/* =========================================================
   Portfolio copy — English / Español
   ========================================================= */

export const es = {
  'meta.title': 'Joel — Desarrollador Front-end',
  'meta.description':
    'Joel es un desarrollador front-end enfocado en interfaces de producto y sistemas de diseño, con experiencia back-end para llevar productos completos. React, Astro, TypeScript y Node.js.',
  'meta.ogAltLight': 'Joel — Desarrollador Front-end, tema claro',
  'meta.ogAltDark': 'Joel — Desarrollador Front-end, tema oscuro',
  skip: 'Saltar al contenido',

  'nav.work': 'Trabajo',
  'nav.about': 'Sobre mí',
  'nav.services': 'Servicios',
  'nav.demo': 'Demo',
  'nav.stack': 'Stack',
  'nav.contact': 'Contacto',
  'nav.talk': 'Hablemos',
  'nav.menu': 'Menú',
  'nav.close': 'Cerrar',
  'common.openToWork': 'Disponible',

  'aria.language': 'Idioma',
  'aria.theme': 'Modo oscuro',
  'aria.primary': 'Principal',
  'aria.mobile': 'Móvil',
  'aria.navigation': 'Navegación',
  'aria.home': 'Joel — inicio',
  'aria.closeMenu': 'Cerrar menú',
  'aria.consoleLog': 'Conversación con el asistente del portfolio',
  'aria.ask': 'Pregunta algo sobre Joel',
  'aria.send': 'Enviar pregunta',

  'hero.kicker': 'Desarrollador front-end · Interfaces y APIs',
  'hero.remote': 'Remoto · Disponible en todo el mundo',
  'hero.title1': 'Interfaz con precisión',
  'hero.title2': '<em>Producto con criterio</em><i class="accent">.</i>',
  'hero.lede':
    'Soy Joel, desarrollador front-end con +4 años de experiencia. Construyo interfaces de producto rápidas, accesibles y cuidadas al detalle; cuando el proyecto lo requiere, también trabajo en la API y los datos.',
  'hero.ctaWork': 'Ver el trabajo',
  'hero.ctaAI': 'Habla con Joel.ai',
  'hero.spec.role': 'Rol',
  'hero.spec.roleValue': 'Desarrollador front-end',
  'hero.spec.focus': 'Enfoque',
  'hero.spec.focusValue': 'Interfaces de producto y sistemas de diseño',
  'hero.spec.stack': 'Stack',
  'hero.spec.stackValue': 'TypeScript · React · Astro · Bun · PostgreSQL',
  'hero.spec.status': 'Estado',
  'hero.spec.statusValue': 'Disponible',

  'marquee.accessibility': 'Accesibilidad',
  'marquee.apis': 'APIs',
  'marquee.fullstack': 'Full-stack',
  'marquee.designSystems': 'Sistemas de diseño',

  'work.label': 'Trabajo seleccionado',
  'work.note': '2026 · Casos',
  'work.title': 'Trabajo real,<br><em>en producción.</em>',
  'work.intro':
    'Tres proyectos, tres restricciones. El problema, la decisión y lo que cambió. Abre un caso para ver el detalle completo.',
  'work.detail.role': 'Rol',
  'work.detail.constraint': 'Restricción',
  'work.detail.decision': 'Decisión',
  'work.detail.result': 'Resultado',
  'work.case1.name': 'Caja y aprobaciones',
  'work.case1.desc':
    'Plataforma privada para una organización de ahorro y crédito: solicitudes de dinero, aprobaciones por rol, préstamos y control de caja. Cliente y datos omitidos por confidencialidad.',
  'work.case1.tags': 'TanStack Start · SolidJS · PostgreSQL',
  'work.case1.meta': '2025–2026',
  'work.case1.role': 'Full-stack: interfaz, API y modelo de datos.',
  'work.case1.constraint':
    'Toda operación de caja mueve dinero real y, en el sistema anterior, pasaba por varias manos. No existía una fuente única de quién pedía, procesaba y aprobaba.',
  'work.case1.decision':
    'Modelé cada operación como una solicitud pendiente con aprobador obligatorio (subtesorero), en lugar de un registro que se ingresaba directamente en la caja.',
  'work.case1.result':
    'La aprobación quedó como una regla central del sistema, visible en la interfaz: cada operación nueva muestra quién la pidió, quién la procesó y quién la aprobó.',
  'work.case2.name': 'Campañas editoriales',
  'work.case2.desc':
    'Landings y campañas completas para un diario: secciones, interactividad, formularios, uso de APIs e integraciones, más la configuración de experiencias y plantillas en Piano.io.',
  'work.case2.tags':
    'Arc XP · Piano.io · JavaScript · TypeScript · SolidJS · Angular · React',
  'work.case2.meta': '2022–2026',
  'work.case2.role':
    'Front-end y especialista en Piano.io: estructura de la landing, secciones, interacción, formularios, APIs, integraciones y plantillas.',
  'work.case2.constraint':
    'Cada campaña tenía su propio diseño y una fecha fija, pero todas compartían el mismo CMS, el paywall y la necesidad de cargar rápido en móvil. Además había que integrar formularios, APIs y piezas de Piano.io sin comprometer el rendimiento.',
  'work.case2.decision':
    'Construí cada campaña como una landing completa, con secciones, interacción, formularios y consumo de APIs sobre componentes reutilizables. En Piano.io configuré experiencias en Composer (segmentos, reglas y tests) y optimicé las plantillas de oferta para reducir su peso y tiempo de carga.',
  'work.case2.result':
    'Campañas entregadas de principio a fin, con formularios e integraciones funcionando; las plantillas optimizadas redujeron el peso de la página sin romper el paywall ni las analíticas.',
  'work.case3.name': 'Aligera',
  'work.case3.desc':
    'Optimizador de imágenes para web y escritorio: comprime lotes sin cambiar el formato y, en la app, sin subir una sola foto a un servidor.',
  'work.case3.tags': 'Bun · React · Tauri · TypeScript',
  'work.case3.meta': '2026',
  'work.case3.role':
    'Producto y desarrollo full-stack: interfaz, API de optimización, empaquetado de escritorio y pruebas.',
  'work.case3.constraint':
    'Comprimir sin convertir formatos (un JPG tenía que seguir siendo JPG), mantener la calidad visual y no enviar las fotos a un servidor.',
  'work.case3.decision':
    'Usé Bun.Image nativo para recomprimir en el mismo formato y empaqueté el mismo back-end Bun como sidecar de Tauri: la app offline reutiliza la API en vez de reescribirla.',
  'work.case3.result':
    'Web y escritorio comparten el mismo motor; la app procesa lotes de hasta 16 imágenes sin conexión, y 41 pruebas automatizadas cubren validación, EXIF y compresión.',
  'work.preview.flow.request': 'Solicitud',
  'work.preview.flow.approval': 'Aprobación',
  'work.preview.flow.cash': 'Caja',
  'work.preview.compress.before': 'Antes',
  'work.preview.compress.after': 'Después',
  'work.preview.compress.same': 'Mismo formato',
  'work.case1.previewCategory': 'Privado',
  'work.case1.previewRole': 'Full-stack',
  'work.case1.previewResult': 'Aprobación por rol',
  'work.case2.previewCategory': 'Editorial',
  'work.case2.previewRole': 'Front-end + Piano.io',
  'work.case2.previewResult': 'Secciones, formularios y APIs',
  'work.case3.previewCategory': 'Producto propio',
  'work.case3.previewRole': 'Web + escritorio',
  'work.case3.previewResult': 'Lotes de 16 · sin conexión',
  'work.more': 'Cada caso abre con rol, restricción, decisión y resultado.',
  'work.ask': 'Hablemos de tu proyecto',
  'work.fact1.label': 'Casos seleccionados',
  'work.fact2.label': 'Años de experiencia',
  'work.fact3.label': 'Idiomas',
  'work.fact4.label': 'Código a medida',

  'about.label': 'Sobre mí',
  'about.note': 'Front-end, de punta a punta',
  'about.title': 'Diseño con criterio.<br><em>Rendimiento primero.</em>',
  'about.lede':
    'Llevo productos de una idea inicial a una interfaz funcional, y me muevo con soltura en la API y la capa de datos cuando el proyecto lo requiere.',
  'about.p1':
    'Mi trabajo empieza donde termina el mockup. Construyo el sistema de componentes, cuido las APIs limpias, el movimiento con propósito, la accesibilidad y la seguridad desde el primer commit.',
  'about.p2':
    'Construyo sistemas que escalan y páginas que cargan rápido. Mi terreno principal es el navegador; cuando una funcionalidad lo necesita, también me muevo por la API y la base de datos, con CI/CD y seguridad en el ciclo.',
  'about.facts.based': 'Ubicación',
  'about.facts.remote': 'Remoto',
  'about.facts.languages': 'Idiomas',
  'about.facts.languagesValue': 'Inglés · Español',
  'about.facts.focus': 'Enfoque',
  'about.facts.focusValue':
    'Interfaces de producto · Sistemas de diseño · APIs cuando el proyecto lo requiere',
  'about.facts.status': 'Estado',
  'about.facts.statusValue': 'Disponible para roles front-end',
  'about.principle1.title': 'El rendimiento es parte del producto',
  'about.principle1.text':
    'La velocidad percibida es parte del diseño. La protejo con bundles livianos, una caché bien planificada y presupuestos de Core Web Vitals.',
  'about.principle2.title': 'Accesibilidad por defecto',
  'about.principle2.text':
    'HTML semántico, flujos con teclado y contraste son la base. Si solo funciona con mouse, no funciona.',
  'about.principle3.title': 'Los detalles son el producto',
  'about.principle3.text':
    'El último 10% es lo que hace que una interfaz se sienta terminada. Cuido el espaciado, los estados, el movimiento y los casos borde.',
  'about.principle4.title': 'Seguridad en cada capa',
  'about.principle4.text':
    'Validación en ambos lados, permisos mínimos y dependencias controladas desde el primer commit. CI/CD cierra el ciclo con checks automáticos y despliegues reproducibles.',

  'services.label': 'Servicios',
  'services.note': 'Para equipos y trabajo freelance',
  'services.title': 'Lo que puedo<br><em>resolver.</em>',
  'services.intro':
    'Me responsabilizo del desarrollo front-end y participo en la API y la capa de datos cuando el proyecto lo requiere.',
  'services.1.title': 'Interfaces de producto',
  'services.1.text':
    'Paneles, herramientas y flujos que se sienten rápidos, claros y terminados.',
  'services.2.title': 'Front-end + API',
  'services.2.text':
    'La API y la capa de datos detrás de la interfaz: autenticación, validación, CI/CD y despliegue cuando el proyecto lo necesita.',
  'services.3.title': 'Landings y sitios',
  'services.3.text':
    'Sitios responsive y editoriales, construidos para velocidad, SEO y conversión.',
  'services.4.title': 'Sistemas de diseño',
  'services.4.text':
    'Tokens, componentes y documentación que mantienen el producto consistente mientras crece.',
  'services.foot':
    'Rendimiento, accesibilidad y seguridad son parte de cada proyecto.',
  'services.cta': 'Cuéntame qué estás construyendo',

  'ai.label': 'Demo interactiva',
  'ai.title': 'Esto funciona.<br><em>Compruébalo.</em>',
  'ai.lede':
    'Un pequeño asistente guionado que responde preguntas sobre Joel, el sitio y el stack. Sin backend, sin API keys y sin enviar datos fuera de tu navegador. Lo que importa es la interfaz que lo rodea.',
  'ai.step1.title': 'La restricción',
  'ai.step1.text':
    'Sin modelo, sin backend, sin API keys. Solo una demo guionada que corre entera en el navegador.',
  'ai.step2.title': 'La interfaz',
  'ai.step2.text':
    'Respuestas escritas, prompts rápidos y una región accesible en vivo para que la conversación funcione para todos.',
  'ai.step3.title': 'El resultado',
  'ai.step3.text':
    'Una respuesta útil en segundos. Cuando no sabe, lo dice y te orienta.',
  'ai.console.title': 'joel.ai / demo guionada',
  'ai.console.ready': 'listo',
  'ai.greeting':
    'Hola, soy una pequeña demo guionada. Pregúntame qué hace Joel, su trabajo seleccionado, su stack, servicios, seguridad o disponibilidad.',
  'ai.you': 'Tú',
  'ai.prompt.role': 'Qué hace',
  'ai.prompt.stack': 'Su stack',
  'ai.prompt.work': 'Trabajo',
  'ai.prompt.services': 'Servicios',
  'ai.prompt.experience': 'Experiencia',
  'ai.prompt.security': 'Seguridad',
  'ai.prompt.availability': 'Disponibilidad',
  'ai.placeholder': 'Pregunta por su trabajo, stack, servicios o seguridad...',
  'ai.note': 'Demo guionada · sin API keys · nada sale de tu navegador',
  'ai.error.required': 'Escribe una pregunta primero.',
  'ai.error.long': 'Máximo 140 caracteres.',

  'stack.label': 'Herramientas',
  'stack.note': 'Elegidas para durar',
  'stack.title': 'Las herramientas cambian.<br><em>Los fundamentos no.</em>',
  'stack.intro':
    'Un stack práctico, elegido por velocidad, mantenibilidad y una experiencia de desarrollo que no se interpone.',
  'stack.languages': 'Lenguajes',
  'stack.frameworks': 'Frameworks',
  'stack.runtime': 'Runtime y datos',
  'stack.platforms': 'Plataformas',
  'stack.delivery': 'Entrega y seguridad',
  'stack.security': 'Seguridad',
  'stack.auth': 'Autenticación',
  'stack.validation': 'Validación',
  'stack.craft': 'Flujo de trabajo',
  'stack.accessibility': 'Accesibilidad',
  'stack.aiPairing': 'Programación asistida por IA',
  'stack.footer':
    'También en el flujo: sistemas de diseño, movimiento, testing, revisiones de seguridad, presupuestos de rendimiento y Core Web Vitals.',

  'contact.label': 'Contacto',
  'contact.status': 'Disponible',
  'contact.title': '¿Lanzamos<br><em>tu producto?</em>',
  'contact.copy':
    'Disponible para roles front-end a tiempo completo y proyectos freelance seleccionados. También me muevo con soltura en la API y la capa de datos cuando el proyecto lo requiere. Remoto. CV disponible a solicitud.',
  'contact.email': 'Correo',
  'footer.backTop': 'Volver arriba ↑',
  'footer.credit': 'Diseñado y construido con cuidado.'
} as const
