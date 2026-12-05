import { $, $$ } from './dom'

let controller: AbortController | null = null

export function initProjectPreview(): void {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller

  const prefersReduced = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches
  const finePointer = window.matchMedia(
    '(hover: hover) and (pointer: fine)'
  ).matches
  const currentLanguage: 'en' | 'es' =
    document.documentElement.lang === 'es' ? 'es' : 'en'

  const preview = $<HTMLElement>('[data-preview]')
  const projects = $$<HTMLElement>('.project')

  if (!preview || !projects.length || !finePointer || prefersReduced) return

  const previewEl = preview
  const previewCard = $<HTMLElement>('.preview-card', preview)
  const previewIndex = $<HTMLElement>('[data-preview-index]', preview)
  const previewInitial = $<HTMLElement>('[data-preview-initial]', preview)
  const previewName = $<HTMLElement>('[data-preview-name]', preview)
  const previewMeta = $<HTMLElement>('[data-preview-meta]', preview)

  let targetX = 0
  let targetY = 0
  let currentX = 0
  let currentY = 0
  let frame: number | null = null
  let isVisible = false
  let isHovering = false
  let cardW = 280
  let cardH = 373
  let viewW = window.innerWidth
  let viewH = window.innerHeight

  // Card size and viewport are stable between resizes. Reading them on every
  // pointermove forces a layout on each event; measure once and reuse.
  function measureCard(): void {
    cardW = previewCard?.offsetWidth || 280
    cardH = previewCard?.offsetHeight || 373
    viewW = window.innerWidth
    viewH = window.innerHeight
  }

  measureCard()
  window.addEventListener('resize', measureCard, { passive: true, signal })

  signal.addEventListener('abort', () => {
    if (frame === null) return
    window.cancelAnimationFrame(frame)
    frame = null
  })

  function applyPosition(): void {
    previewEl.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`
  }

  function tick(): void {
    currentX += (targetX - currentX) * 0.16
    currentY += (targetY - currentY) * 0.16
    applyPosition()

    if (
      Math.abs(targetX - currentX) > 0.3 ||
      Math.abs(targetY - currentY) > 0.3
    ) {
      frame = window.requestAnimationFrame(tick)
    } else {
      frame = null
    }
  }

  function startMotion(): void {
    if (frame === null) frame = window.requestAnimationFrame(tick)
  }

  function placeAt(clientX: number, clientY: number, immediate = false): void {
    const gap = 26

    let left = clientX + gap
    if (left + cardW > viewW - 16) {
      left = clientX - cardW - gap
    }
    left = Math.max(16, Math.min(left, viewW - cardW - 16))

    let top = clientY - cardH / 2
    top = Math.max(16, Math.min(top, viewH - cardH - 16))

    targetX = left
    targetY = top

    if (immediate) {
      currentX = left
      currentY = top
      applyPosition()
    } else {
      startMotion()
    }
  }

  projects.forEach((project) => {
    project.addEventListener(
      'pointerenter',
      (event) => {
        if (!previewCard) return

        measureCard()

        const projectName =
          currentLanguage === 'es'
            ? project.dataset.nameEs
            : project.dataset.nameEn

        previewEl.style.setProperty('--pv', project.dataset.accent || '#d63b0f')
        previewEl.dataset.visual = project.dataset.visual || ''
        if (previewIndex) previewIndex.textContent = project.dataset.index || ''
        if (previewInitial) {
          previewInitial.textContent = (projectName || '?').charAt(0)
        }
        if (previewName) previewName.textContent = projectName || ''
        if (previewMeta) previewMeta.textContent = project.dataset.meta || ''

        isHovering = true
        isVisible = true
        previewEl.classList.add('is-visible')
        placeAt(event.clientX, event.clientY, true)
      },
      { signal }
    )

    project.addEventListener(
      'pointermove',
      (event) => {
        if (!isHovering) return
        if (!isVisible) {
          isVisible = true
          previewEl.classList.add('is-visible')
        }
        placeAt(event.clientX, event.clientY)
      },
      { signal }
    )

    project.addEventListener(
      'pointerleave',
      () => {
        isHovering = false
        isVisible = false
        previewEl.classList.remove('is-visible')
      },
      { signal }
    )
  })

  window.addEventListener(
    'scroll',
    () => {
      if (!isVisible) return
      isVisible = false
      previewEl.classList.remove('is-visible')
    },
    { passive: true, signal }
  )
}
