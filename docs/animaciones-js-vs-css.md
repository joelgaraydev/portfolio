# Animaciones y estado: qué sigue en JavaScript y por qué

Auditoría de las partes que todavía usan JavaScript para animar o cambiar estado en el portfolio. El criterio general es **solo se mueve a CSS si el resultado visible y el comportamiento son equivalentes**. La excepción es el reveal: usa `animation-trigger`, que reproduce el fade-up único, pero solo está en Chromium; en el resto de navegadores no hay animación.

## Resumen

| Área | Implementación actual | Estado |
| --- | --- | --- |
| Trigger del reveal | `animation-trigger` + `play-once` | Es CSS en Chromium 146+. En el resto no hay animación: el contenido se muestra estático. |
| Preview de proyectos | `pointerenter`/`pointermove` + rAF + clamp | CSS no conoce la posición del cursor. Anclar con `anchor-positioning` pegaría la tarjeta a la fila, no al puntero; una transición CSS cambiaría el *trailing* del lerp. |
| Typewriter de las respuestas (Q&A) | `setInterval` + `textContent` | El texto es dinámico, multilínea y actualiza un `aria-live`. CSS no puede trocear texto real y mantener esa semántica. |
| Header sticky | Auto-hide con `animation-timeline: scroll(root block)`; clase `is-scrolled` a los 10px para el borde | La ocultación es 100% CSS; el listener de scroll sigue siendo necesario para el borde y el scrollspy. |
| Scrollspy / nav activa | Scroll listener + `aria-current` | `scroll-target-group` + `:target-current` solo está en Chromium y elige la sección activa de otra forma. `aria-current` sigue necesitando JS. |
| Semántica del modal | `showModal()`, `close()`, foco y bloqueo del fondo | CSS anima la apertura y el cierre desde el botón CLOSE (`data-closing`). No puede abrir un `<dialog>` modal, marcarlo como top layer, inertizar el resto, gestionar foco/Escape ni fijar el `body` sin perder el scroll. |
| Cambio de tema | `light-dark()`, `prefers-color-scheme`, `startViewTransition`, `localStorage` | Los colores y el tema del sistema son CSS; JS solo persiste, inicia la View Transition y actualiza el meta. |
| Mensajes de error de la consola | Texto bilingüe + `aria-invalid` + `aria-describedby` | La presentación del borde ya es CSS con `:has()`. El texto dinámico, el foco y el anuncio accesible necesitan JS. |
| Barra de progreso | `animation-timeline: scroll()` | 100% CSS. Sin scroll timelines la barra queda a 0; no hay fallback JS. |
| Scroll a anclas | `scrollToHash()` + clamp + alineación de hash | Hace falta para los deep links y el offset del header. `scroll-padding-top` ya resuelve la parte CSS. |

## Detalle

### 1. Reveal al hacer scroll

- Archivo: `src/styles/motion.css`.
- Ya no hay JS: `timeline-trigger` crea un trigger de vista y `animation-trigger: --reveal play-once` lanza el fade-up de 0.85s una sola vez cuando el bloque entra 80px en el viewport.
- `play-once` conserva el estado final: al subir no se invierte y al volver a bajar no se repite.
- El stagger de 55ms por hermano (máximo 220ms) se mantiene con `animation-delay` en `:nth-child()`.
- `@supports ((animation-trigger: --reveal play-once) and (timeline-trigger: --reveal view()) and (trigger-scope: --reveal))` limita todo a navegadores compatibles. Sin soporte no se aplica ninguna animación y el contenido se ve estático.
- `trigger-scope` evita que los triggers `--reveal` de cada bloque colisionen entre sí.
- No se combina con `animation-timeline` en la misma animación: en Chrome 156 la animación se queda con progreso 0. Son mecanismos distintos: `animation-trigger` dispara una animación temporal y `animation-timeline` ata el progreso al scroll.
- A fecha de esta auditoría `animation-trigger` solo está en Chromium 146+; Firefox y Safari no lo soportan.

### 2. Preview flotante de proyectos

- Archivos: `src/scripts/project-preview.ts`, `src/styles/sections/work.css`.
- El JS calcula:
  - posición del cursor + offset;
  - flip horizontal si la tarjeta se sale por la derecha;
  - clamp vertical y horizontal al viewport;
  - interpolación (`lerp`) con `requestAnimationFrame`.
- CSS no tiene acceso a la posición del puntero. `anchor-positioning` resolvería el anclaje a la fila, pero no el seguimiento del cursor.
- Una transición CSS sobre `translate` podría sustituir el lerp, pero el movimiento, la inercia y el *trailing* cambiarían. Se queda en JS.

### 3. Typewriter de las respuestas (Q&A)

- Archivos: `src/scripts/console.ts` y `src/scripts/assistant.ts`.
- El texto se escribe carácter a carácter con `setInterval`, y al terminar se anuncia la respuesta completa en `aria-live`. Con `prefers-reduced-motion` la respuesta aparece de golpe.
- CSS no puede modificar el contenido de texto de forma progresiva. Un `clip-path` o `mask` revelaría el texto completo de golpe (y por líneas, no por caracteres), además de cambiar lo que lee un lector de pantalla.
- El caret parpadeante sí es CSS (`.qa-answer.is-typing::after`). Se queda en JS el troceado del texto.

### 4. Header sticky y auto-hide

- Archivos: `src/scripts/navigation.ts`, `src/styles/layout/header.css`.
- La ocultación al bajar es CSS: `animation: header-hide` con `animation-timeline: scroll(root block)` y `animation-range: 80px 220px`, dentro de `@supports` y desactivada con `prefers-reduced-motion`. Así el header no tapa las secciones oscuras.
- El listener de scroll añade `.is-scrolled` a partir de 10px solo para mostrar el borde inferior (`border-color` con transición de 0.18s). Ese mismo listener calcula el scrollspy, así que la clase no añade coste aparte.

### 5. Scrollspy y enlaces activos

- Archivo: `src/scripts/navigation.ts`.
- `aria-current` ya es la única fuente del estado visual (la clase `.is-active` se eliminó).
- `scroll-target-group` + `:target-current` permitiría el estado visual sin JS en Chromium, pero:
  - no está en Firefox/Safari;
  - elige la sección activa con otro criterio;
  - el estado accesible (`aria-current`) seguiría necesitando JS.
- Se queda en JS para conservar el comportamiento actual.

### 6. Modal: abrir, cerrar y foco

- Archivos: `src/scripts/menu.ts`, `src/styles/layout/menu.css`.
- La apertura ya es CSS: reveal circular con `clip-path`, backdrop con fade + blur y fade escalonado del contenido. El contenido no usa `translate`, para no ampliar el área scrolleable ni hacer aparecer una scrollbar transitoria que mueva las posiciones.
- El scroll lock ya no toca `html/body`. Se usa `dialog:modal { overscroll-behavior: contain }` y `::backdrop { overflow: hidden; overscroll-behavior: contain }`. Esto evita el salto de scroll que provocaba `overflow: hidden` en la raíz.
- Para evitar el doble scrollbar, la barra de la página conserva su espacio (no hay layout shift) pero su thumb se oculta mientras el diálogo está abierto. Si el contenido del menú desborda, la única barra visible es la del diálogo.
- El fondo queda realmente bloqueado: `menu.ts` guarda `scrollY`, fija el `body` con `position: fixed; top: -scrollY` y lo restaura al cerrar. `navigation.ts` ignora el scrollspy mientras `html.menu-open` está presente para que el hash y el header no cambien durante el bloqueo.
- `html:has(.site-menu[open]) { overflow-y: scroll }` mantiene el gutter de la página durante el bloqueo, así el layout no gana 15px ni se mueven las posiciones al abrir.
- El header del modal reutiliza el orden y los anchos del header móvil: `EN/ES`, tema y cerrar, con el mismo `gap` y `min-width` para que los controles no cambien de sitio. El header no se anima: queda fijo desde el primer frame.
- El cierre animado está solo en el botón **CLOSE**: se añade `data-closing`, el diálogo sigue abierto mientras el `clip-path` se cierra hacia la esquina y el backdrop se desvanece, y JS espera a que terminen las animaciones (`getAnimations()`) antes de llamar a `close()`.
- Las opciones del menú, el backdrop y Escape cierran de inmediato, sin animación, para que la navegación no se retrase.
- Sigue en JS lo que CSS no puede hacer: `showModal()`, `close()`, foco al botón de cierre, devolución del foco al botón de menú, `aria-expanded` y la navegación pendiente.

### 7. Cambio de tema

- Archivos: `src/scripts/theme.ts`, `src/styles/themes.css`, `src/styles/tokens.css`.
- Los colores usan `light-dark()` y `color-scheme`; `prefers-color-scheme` aplica el tema del sistema sin JS. Sin elección guardada no se escribe `data-theme`.
- `html[data-theme='light'/'dark']` solo fuerza `color-scheme` cuando el usuario elige. Los tokens inversos se cambian con `[data-theme]` y con la media query `prefers-color-scheme` para el caso sin atributo.
- La animación sigue en CSS: una hoja inclinada (~8°) definida con `clip-path: polygon()` que crece desde el clic (`--vt-x`/`--vt-y`) hasta cubrir la página en 460 ms al pasar a oscuro. Al volver a claro se invierte: `::view-transition-old(root)` queda encima y la hoja oscura se repliega hacia el clic. En ≤640px hay polígonos propios para mantener el mismo ángulo. `theme-transition` limita la animación al cambio de tema: `:active-view-transition` sola afectaría también a las transiciones EN/ES.
- Sigue en JS: `document.startViewTransition()`, el origen de la hoja, la persistencia en `localStorage`, el `data-theme` cuando hay elección manual y el `meta theme-color`. El meta usa dos etiquetas con `media` para seguir al SO por defecto; al elegir manualmente, JS actualiza ambas.
- `aria-pressed` se sincroniza al cargar y al cambiar de tema. Si el SO cambia con la página abierta y no hay elección manual, el tema cambia por CSS pero el estado ARIA no se actualiza hasta el siguiente click.
- El fallback `fadeTheme`/`theme-fallback` se eliminó: las View Transitions same-document son Baseline; sin soporte el tema cambia de golpe, sin crossfade.
- CSS no puede iniciar una View Transition ni persistir la preferencia entre páginas.

### 8. Formulario del Q&A

- Archivos: `src/scripts/console.ts`, `src/styles/sections/demo.css`.
- El borde inválido ya es CSS: `.qa-form:has(input[aria-invalid='true'])`.
- Siguen en JS: el mensaje bilingüe según el error, `aria-invalid`, `aria-describedby`, el foco al input y el estado ocupado de los botones.
- La validación es propia (el formulario usa `novalidate`), así que no se puede delegar entera a `:user-invalid` sin cambiar mensajes y comportamiento.

### 9. Barra de progreso de scroll

- Archivo: `src/styles/base.css`.
- La barra es 100% CSS: `animation-timeline: scroll(root block)` + `animation-range: 0% 100%` mapean `scaleX()` al progreso real del scroll.
- No hay fallback JS: sin scroll timelines la barra se queda en `scaleX(0)`.
- El build usa esbuild para CSS (`vite.build.cssMinify`) porque Lightning CSS fusionaba `animation-timeline` en el shorthand `animation` y corrompía `animation-range`.

### 10. Scroll a anclas

- Archivos: `src/scripts/scroll.ts`, `src/scripts/navigation.ts`, `src/scripts/menu.ts`.
- `scroll-padding-top` ya está en CSS y el tipo de scroll (smooth/auto) lo decide `scroll-behavior`.
- Sigue en JS el ajuste fino: alinear el hash al cargar, corregirlo cuando las fuentes terminan de asentarse y hacer clamp al rango real de scroll. No es una animación, es navegación/estado.

## Lo que ya es CSS

Para evitar duplicarlo en el futuro:

- Barra de progreso de scroll (`animation-timeline: scroll()`, sin JS).
- Stagger del reveal (`:nth-child()` + `animation-delay`).
- Reveal al scroll (`animation-trigger` + `play-once`, sin JS).
- Tema del sistema con `light-dark()` + `prefers-color-scheme`; `color-scheme` por tema en `tokens.css`.
- `meta theme-color` con dos etiquetas `media` para seguir al SO.
- Cambio de tema sin fallback JS: View Transitions same-document o cambio instantáneo.
- Minificador CSS con esbuild para conservar timeline y range.
- Scroll lock del modal (`overscroll-behavior` + `::backdrop`).
- Borde de error del formulario (`:has()` + `aria-invalid`).
- Estado activo de nav e idioma (`[aria-current]`).
- Reveal reducido por `prefers-reduced-motion` (media query CSS).
- Scroll suave/reducido (`scroll-behavior` CSS).
- Hoja inclinada del cambio de tema (`clip-path: polygon()` a ~8° con origen en el clic, polígonos propios ≤640px y repliegue al volver a claro).
- Auto-hide del header al bajar (`animation-timeline: scroll(root block)`, rango 80–220px, sin animación con reduced-motion).
- Scrollbar del modal sin doble barra (espacio de la página conservado, thumb transparente; barra del diálogo cuando desborda).
- Gutter estable al abrir el modal (`overflow-y: scroll` + `scrollbar-color: transparent`), sin saltos de 15px.
- Alineación del header del modal con el header móvil (orden `EN/ES`, tema, cerrar; mismo gap y `min-width`; header estático, sin animación de entrada).
- Hero, caret de typing, iconos del tema y transiciones hover.

## Pendientes opcionales (no aplicados)

- **Reset global de reduced motion**: `motion.css` usa `animation-duration: 0.01ms !important` sobre todo. La guía `motion` desaconseja ese reset global; se puede refactorizar por componente.
- **Reveal en Firefox y Safari**: al no estar `animation-trigger`, el contenido aparece sin animación. Es intencional: no se añade `IntersectionObserver`.
- **Scrollspy con `scroll-target-group`**: cuando esté en todos los navegadores y se acepte su criterio de sección activa.

## Regla para futuras mejoras

Antes de mover algo a CSS:

1. Confirmar que el resultado visual y el comportamiento son idénticos.
2. Confirmar que el estado no depende de una API imperativa (foco, `showModal()`, View Transitions, `localStorage`).
3. Confirmar soporte con detección de capacidad, no con user-agent. Si el efecto es decorativo, se acepta mostrarlo estático sin animación.
4. Si CSS cambia el resultado, dejarlo en JS y documentarlo aquí.
