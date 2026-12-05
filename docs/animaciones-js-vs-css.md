# Animaciones y estado: qué sigue en JavaScript y por qué

Auditoría de las partes que todavía usan JavaScript para animar o cambiar estado en el portfolio. El criterio es estricto: **solo se mueve a CSS si el resultado visible y el comportamiento son equivalentes**. Cuando CSS cambia el resultado, se queda en JS.

## Resumen

| Área | JS actual | Por qué no CSS todavía |
| --- | --- | --- |
| Trigger del reveal | `IntersectionObserver` + `.is-visible` | `animation-timeline: view()` convertiría el fade-up de 0.85s en un efecto *scrub* reversible. `animation-trigger` sería el equivalente, pero aún no es Baseline. |
| Preview de proyectos | `pointerenter`/`pointermove` + rAF + clamp | CSS no conoce la posición del cursor. Anclar con `anchor-positioning` pegaría la tarjeta a la fila, no al puntero; una transición CSS cambiaría el *trailing* del lerp. |
| Typewriter de la consola | `setInterval` + `textContent` | El texto es dinámico, multilínea y actualiza un `aria-live`. CSS no puede trocear texto real y mantener esa semántica. |
| Header `is-scrolled` | Clase a los 10px + transición de 0.18s | Una scroll-driven animation podría animar fondo/borde, pero no reproducir el cambio de estado a 10px con su transición temporal. El listener de scroll sigue siendo necesario para el scrollspy. |
| Scrollspy / nav activa | Scroll listener + `aria-current` | `scroll-target-group` + `:target-current` solo está en Chromium y elige la sección activa de otra forma. `aria-current` sigue necesitando JS. |
| Semántica del modal | `showModal()`, `close()`, foco y bloqueo del fondo | CSS anima la apertura y el cierre desde el botón CLOSE (`data-closing`). No puede abrir un `<dialog>` modal, marcarlo como top layer, inertizar el resto, gestionar foco/Escape ni fijar el `body` sin perder el scroll. |
| Cambio de tema | `startViewTransition`, `localStorage`, `meta theme-color` | La animación ya es CSS/View Transitions. CSS no puede iniciar una View Transition, persistir la preferencia ni actualizar el meta. |
| Mensajes de error de la consola | Texto bilingüe + `aria-invalid` + `aria-describedby` | La presentación del borde ya es CSS con `:has()`. El texto dinámico, el foco y el anuncio accesible necesitan JS. |
| Fallback del progress bar | `scroll` listener + `scaleX()` | Solo se ejecuta si el navegador no soporta `animation-timeline: scroll()`. Sin scroll timelines no hay forma CSS de calcular el progreso. |
| Scroll a anclas | `scrollToHash()` + clamp + alineación de hash | Hace falta por el `ClientRouter`, los deep links y el offset del header. `scroll-padding-top` ya resuelve la parte CSS. |

## Detalle

### 1. Reveal al hacer scroll

- Archivos: `src/scripts/navigation.ts`, `src/styles/motion.css`.
- El JS solo añade `reveal-init` y `is-visible`; la animación es CSS.
- `animation-timeline: view()` haría que el elemento se anime según su posición en el scrollport: se acelera al hacer scroll rápido, se frena al hacerlo lento y se invierte al subir. El efecto actual es un fade-up de 0.85s que ocurre **una vez** al entrar.
- `animation-trigger` (scroll-triggered animations) sería el reemplazo exacto, pero a la fecha de esta auditoría no es Baseline en Firefox/Safari.
- Mantener el `IntersectionObserver` es la opción que conserva el resultado.

### 2. Preview flotante de proyectos

- Archivos: `src/scripts/project-preview.ts`, `src/styles/sections/work.css`.
- El JS calcula:
  - posición del cursor + offset;
  - flip horizontal si la tarjeta se sale por la derecha;
  - clamp vertical y horizontal al viewport;
  - interpolación (`lerp`) con `requestAnimationFrame`.
- CSS no tiene acceso a la posición del puntero. `anchor-positioning` resolvería el anclaje a la fila, pero no el seguimiento del cursor.
- Una transición CSS sobre `translate` podría sustituir el lerp, pero el movimiento, la inercia y el *trailing* cambiarían. Se queda en JS.

### 3. Typewriter de la consola

- Archivo: `src/scripts/console.ts`.
- El texto se escribe carácter a carácter con `setInterval`, y al terminar se anuncia la respuesta completa en `aria-live`.
- CSS no puede modificar el contenido de texto de forma progresiva. Un `clip-path` o `mask` revelaría el texto completo de golpe (y por líneas, no por caracteres), además de cambiar lo que lee un lector de pantalla.
- Se queda en JS.

### 4. Header con estado `is-scrolled`

- Archivos: `src/scripts/navigation.ts`, `src/styles/layout/header.css`, `src/styles/themes.css`.
- A los 10px de scroll se añade `.is-scrolled`, que cambia fondo y borde con una transición de 0.18s.
- Una scroll-driven animation podría vincular el color al scroll, pero no reproducir el umbral + la transición temporal. Además, el listener de scroll se necesita igualmente para el scrollspy.
- Se queda en JS.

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
- La animación (círculo con `clip-path`) y los colores son CSS. El radio se calcula en CSS con `hypot()`/`max()`.
- Sigue en JS: `document.startViewTransition()`, el origen del círculo, la persistencia en `localStorage`, el `data-theme` y el `meta theme-color`.
- CSS no puede iniciar una View Transition ni persistir la preferencia entre páginas.

### 8. Formulario de la consola

- Archivos: `src/scripts/console.ts`, `src/styles/sections/demo.css`.
- El borde inválido ya es CSS: `.console-form:has(input[aria-invalid='true'])`.
- Siguen en JS: el mensaje bilingüe según el error, `aria-invalid`, `aria-describedby`, el foco al input y el estado ocupado de los botones.
- La validación es propia (el formulario usa `novalidate`), así que no se puede delegar entera a `:user-invalid` sin cambiar mensajes y comportamiento.

### 9. Barra de progreso de scroll

- Archivos: `src/styles/base.css`, `src/scripts/navigation.ts`.
- En navegadores con scroll-driven animations, la barra es 100% CSS.
- El JS solo actualiza `transform` como fallback si `CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)')` falla. Sin esa API no hay forma CSS de conocer el progreso.

### 10. Scroll a anclas

- Archivos: `src/scripts/scroll.ts`, `src/scripts/navigation.ts`, `src/scripts/menu.ts`.
- `scroll-padding-top` ya está en CSS y el tipo de scroll (smooth/auto) lo decide `scroll-behavior`.
- Sigue en JS el ajuste fino: alinear el hash al cargar con `ClientRouter`, evitar que el router restaure una posición vieja y hacer clamp al rango real de scroll. No es una animación, es navegación/estado.

## Lo que ya es CSS

Para evitar duplicarlo en el futuro:

- Barra de progreso de scroll (scroll-driven animation + fallback JS).
- Stagger del reveal (`:nth-child()`).
- Trigger visual del reveal (`IntersectionObserver` + CSS transition).
- Scroll lock del modal (`overscroll-behavior` + `::backdrop`).
- Borde de error del formulario (`:has()` + `aria-invalid`).
- Estado activo de nav e idioma (`[aria-current]`).
- Reveal reducido por `prefers-reduced-motion` (media query CSS).
- Scroll suave/reducido (`scroll-behavior` CSS).
- Radio del círculo del tema (`hypot()`/`max()`).
- Animación del modal al abrir (`clip-path` + `@starting-style` + fade escalonado sin desplazamiento).
- Animación del modal al cerrar solo desde el botón CLOSE (`data-closing` + transición + espera de animaciones en JS).
- Scrollbar del modal sin doble barra (espacio de la página conservado, thumb transparente; barra del diálogo cuando desborda).
- Gutter estable al abrir el modal (`overflow-y: scroll` + `scrollbar-color: transparent`), sin saltos de 15px.
- Alineación del header del modal con el header móvil (orden `EN/ES`, tema, cerrar; mismo gap y `min-width`; header estático, sin animación de entrada).
- Hero, marquee, status pulse, caret de typing, iconos del tema y transiciones hover.

## Pendientes opcionales (no aplicados)

- **Reset global de reduced motion**: `motion.css` usa `animation-duration: 0.01ms !important` sobre todo. La guía `motion` desaconseja ese reset global; se puede refactorizar por componente.
- **Pausa del marquee**: el marquee dura más de 5s y no tiene botón de pausa accesible; WCAG 2.2.2 pide un control visible.
- **Reveal con `animation-trigger`**: cuando sea Baseline, se puede sustituir el `IntersectionObserver` sin cambiar el fade-up.
- **Scrollspy con `scroll-target-group`**: cuando esté en todos los navegadores y se acepte su criterio de sección activa.

## Regla para futuras mejoras

Antes de mover algo a CSS:

1. Confirmar que el resultado visual y el comportamiento son idénticos.
2. Confirmar que el estado no depende de una API imperativa (foco, `showModal()`, View Transitions, `localStorage`).
3. Confirmar soporte o añadir un fallback con detección de capacidad, no con user-agent.
4. Si CSS cambia el resultado, dejarlo en JS y documentarlo aquí.
