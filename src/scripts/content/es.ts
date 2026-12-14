export const es = {
  'meta.title': 'Joel — Desarrollador Front-end · Portafolio',
  'meta.description':
    'Portafolio de Joel, desarrollador front-end que crea interfaces de producto rápidas y accesibles y sistemas de diseño con React, Astro, TypeScript y Node.js.',
  'meta.personDescription':
    'Desarrollador front-end con más de {years} años de experiencia creando interfaces de producto rápidas y accesibles, sistemas de diseño y las APIs que hay detrás.',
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
  'aria.consoleLog': 'Preguntas y respuestas sobre Joel',
  'aria.ask': 'Pregunta algo sobre Joel',
  'aria.send': 'Enviar pregunta',

  'hero.kicker': 'Desarrollador front-end · Interfaces y APIs',
  'hero.remote': 'Remoto · Disponible en todo el mundo',
  'hero.title1': 'Interfaz con precisión',
  'hero.title2': '<em>Producto con criterio</em><i class="accent">.</i>',
  'hero.lede':
    'Soy Joel, desarrollador front-end con más de <span data-years>{years}</span> años de experiencia. Construyo interfaces de producto rápidas, accesibles y cuidadas al detalle, y los sistemas que hay detrás.',
  'hero.ctaWork': 'Ver el trabajo',
  'hero.ctaAsk': 'Haz una pregunta',

  'work.label': 'Trabajo seleccionado',
  'work.title': 'Trabajo real,<br>en producción.',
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
  'work.case1.meta': '2025–{year}',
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
    'Arc XP · Piano.io · TypeScript · SolidJS · Angular · React',
  'work.case2.meta': '2022–{year}',
  'work.case2.role':
    'Front-end y especialista en Piano.io: estructura de la landing, secciones, interacción, formularios, APIs, integraciones y plantillas.',
  'work.case2.constraint':
    'Cada campaña tenía su propio diseño y una fecha fija, pero todas compartían el mismo CMS, el muro de pago y la necesidad de cargar rápido en móvil. Además había que integrar formularios, APIs y piezas de Piano.io sin comprometer el rendimiento.',
  'work.case2.decision':
    'Construí cada campaña como una landing completa, con secciones, interacción, formularios y consumo de APIs sobre componentes reutilizables. En Piano.io configuré experiencias en Composer (segmentos, reglas y pruebas) y optimicé las plantillas de oferta para reducir su peso y tiempo de carga.',
  'work.case2.result':
    'Campañas entregadas de principio a fin, con formularios e integraciones funcionando; las plantillas optimizadas redujeron el peso de la página sin romper el muro de pago ni las analíticas.',
  'work.case3.name': 'Aligera',
  'work.case3.desc':
    'Optimizador de imágenes para web y escritorio: comprime lotes sin cambiar el formato y, en la app, sin subir una sola foto a un servidor.',
  'work.case3.tags': 'Bun · React · Tauri · TypeScript',
  'work.case3.meta': '{year}',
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
  'work.case3.previewResult': 'Lotes de 16 imágenes · sin conexión',
  'work.ask': 'Hablemos de tu proyecto',

  'about.label': 'Sobre mí',
  'about.title': 'Diseño con criterio.<br>Rendimiento primero.',
  'about.lede':
    'Llevo productos de una idea inicial a una interfaz funcional, y me quedo para el último 10%.',
  'about.p1':
    'Mi trabajo empieza donde termina la maqueta. Construyo el sistema de componentes, cuido sus interfaces, el movimiento con propósito y la accesibilidad desde el primer commit.',
  'about.p2':
    'Construyo sistemas que escalan y páginas que cargan rápido. Mi terreno principal es el navegador, con CI/CD y presupuestos de rendimiento en el ciclo desde el primer commit.',
  'about.facts.based': 'Modalidad',
  'about.facts.remote': 'Remoto',
  'about.facts.languages': 'Idiomas',
  'about.facts.languagesValue': 'Inglés · Español',
  'about.principle1.title': 'El rendimiento es parte del producto',
  'about.principle1.text':
    'La velocidad percibida es parte del diseño. La protejo con bundles livianos, una caché bien planificada y presupuestos de Core Web Vitals.',
  'about.principle2.title': 'Accesibilidad por defecto',
  'about.principle2.text':
    'HTML semántico, flujos con teclado y contraste son la base. Si solo funciona con mouse, no funciona.',
  'about.principle3.title': 'Los detalles son el producto',
  'about.principle3.text':
    'El último 10% es lo que hace que una interfaz se sienta terminada. Cuido el espaciado, los estados, el movimiento y los casos borde.',

  'services.label': 'Servicios',
  'services.title': 'Lo que puedo<br>resolver.',
  'services.intro':
    'Me responsabilizo del desarrollo front-end, desde el primer componente hasta el último detalle.',
  'services.1.title': 'Interfaces de producto',
  'services.1.text':
    'Paneles, herramientas y flujos que se sienten rápidos, claros y terminados.',
  'services.2.title': 'Front-end + API',
  'services.2.text':
    'La API y la capa de datos detrás de la interfaz: autenticación, validación, CI/CD y despliegue.',
  'services.3.title': 'Landings y sitios',
  'services.3.text':
    'Sitios adaptables y editoriales, construidos para velocidad, SEO y conversión.',
  'services.4.title': 'Sistemas de diseño',
  'services.4.text':
    'Tokens, componentes y documentación que mantienen el producto consistente mientras crece.',
  'services.foot':
    'Rendimiento, accesibilidad y seguridad son parte de cada proyecto.',
  'services.cta': 'Cuéntame qué estás construyendo',

  'ai.label': 'Demo interactiva',
  'ai.title': 'Esto funciona.<br>Compruébalo.',
  'ai.lede':
    'Un pequeño asistente guionado que responde preguntas sobre Joel, el sitio y el stack. Lo que importa es la interfaz que lo rodea.',
  'ai.step1.title': 'La restricción',
  'ai.step1.text':
    'Sin modelo, sin backend, sin API keys. Solo una demo guionada que corre entera en el navegador.',
  'ai.step2.title': 'La interfaz',
  'ai.step2.text':
    'Respuestas escritas, sugerencias rápidas y anuncios para lectores de pantalla; así la conversación funciona para todos.',
  'ai.step3.title': 'El resultado',
  'ai.step3.text':
    'Una respuesta útil en segundos. Cuando no sabe, lo dice y te orienta.',
  'ai.greeting':
    'Esta es una demo guionada. Pregúntame qué hace Joel, su trabajo seleccionado, su stack, servicios, seguridad o disponibilidad.',
  'ai.example.question': '¿Qué hace Joel?',
  'ai.example.answer':
    'Es desarrollador front-end con más de <span data-years>{years}</span> años de experiencia. Construye interfaces de producto y sistemas de diseño.',
  'ai.prompts.label': 'Preguntas',
  'ai.prompt.role': '¿Qué hace Joel?',
  'ai.prompt.stack': '¿Cuál es su stack?',
  'ai.prompt.work': '¿Qué trabajos ha hecho Joel?',
  'ai.prompt.services': '¿Qué puedes construir?',
  'ai.prompt.experience':
    '¿Cuál es su experiencia con CMS y plataformas editoriales?',
  'ai.prompt.security': '¿Cómo maneja Joel la seguridad?',
  'ai.prompt.availability': '¿Está disponible para trabajar?',
  'ai.placeholder': 'Escribe otra pregunta...',
  'ai.note': 'Respuestas guionadas · corren enteras en tu navegador',
  'ai.error.required': 'Escribe una pregunta primero.',
  'ai.error.long': 'Máximo 140 caracteres.',

  'stack.label': 'Stack',
  'stack.title': 'Las herramientas cambian.<br>Los fundamentos no.',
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
    'También en el flujo: sistemas de diseño, movimiento, pruebas, presupuestos de rendimiento y Core Web Vitals.',

  'contact.label': 'Contacto',
  'contact.status': 'Disponible',
  'contact.title': '¿Lanzamos<br><em>tu producto?</em>',
  'contact.copy':
    'Disponible para puestos front-end a tiempo completo y proyectos freelance seleccionados. Trabajo en remoto; CV disponible a solicitud.',
  'contact.email': 'Correo',
  'footer.backTop': 'Volver arriba',
  'footer.credit': 'Diseñado y construido con precisión.'
} as const
