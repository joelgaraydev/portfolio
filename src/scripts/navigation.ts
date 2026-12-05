import { $, $$ } from './dom'
import { scrollToHash } from './scroll'

export function initNavigation(): void {
  const header = $<HTMLElement>('[data-header]')
  const navLinks = $$<HTMLAnchorElement>('[data-nav]')
  const initialHash = window.location.hash

  const pageSections = $$<HTMLElement>('main > section[id]')

  let scrollTicking = false
  let sectionTops: number[] = []
  let lastActive = ''

  function measureLayout(): void {
    if (document.documentElement.classList.contains('menu-open')) return

    sectionTops = pageSections.map((section) => section.offsetTop)
  }

  let hashSyncEnabled = !initialHash

  function syncLocationHash(hash: string): void {
    if (!hashSyncEnabled || hash === window.location.hash) return

    try {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}${hash}`
      )
    } catch {}
  }

  function updateScrollState(): void {
    if (document.documentElement.classList.contains('menu-open')) {
      scrollTicking = false
      return
    }

    const scrollY = window.scrollY
    header?.classList.toggle('is-scrolled', scrollY > 10)

    let active = ''
    pageSections.forEach((section, index) => {
      const top = sectionTops[index]
      if (top !== undefined && scrollY + 160 >= top) active = `#${section.id}`
    })

    if (active !== lastActive) {
      lastActive = active
      syncLocationHash(active)

      navLinks.forEach((link) => {
        if (link.getAttribute('href') === active) {
          link.setAttribute('aria-current', 'location')
        } else {
          link.removeAttribute('aria-current')
        }
      })
    }

    scrollTicking = false
  }

  function requestScrollUpdate(): void {
    if (scrollTicking) return
    scrollTicking = true
    window.requestAnimationFrame(updateScrollState)
  }

  window.addEventListener('scroll', requestScrollUpdate, { passive: true })
  window.addEventListener(
    'resize',
    () => {
      measureLayout()
      requestScrollUpdate()
    },
    { passive: true }
  )
  window.addEventListener('load', () => {
    measureLayout()
    updateScrollState()
  })

  measureLayout()
  updateScrollState()

  if ('ResizeObserver' in window) {
    const layoutObserver = new ResizeObserver(() => {
      measureLayout()
      requestScrollUpdate()
    })
    layoutObserver.observe(document.body)
  }

  document.fonts?.ready.then(() => {
    measureLayout()
    requestScrollUpdate()
  })

  let hashCorrectionCancelled = false

  function cancelHashCorrection(): void {
    hashCorrectionCancelled = true
    hashSyncEnabled = true
  }

  for (const eventName of ['wheel', 'touchstart', 'pointerdown', 'keydown']) {
    window.addEventListener(eventName, cancelHashCorrection, {
      passive: true,
      once: true
    })
  }

  function alignLocationHash(behavior: ScrollBehavior = 'auto'): void {
    const hash = initialHash
    if (!hash || hashCorrectionCancelled) return

    window.requestAnimationFrame(() => {
      if (hashCorrectionCancelled) return
      scrollToHash(hash, behavior)
      hashSyncEnabled = true
      requestScrollUpdate()
    })
  }

  if (document.readyState === 'complete') {
    alignLocationHash('instant')
  } else {
    window.addEventListener('load', () => alignLocationHash('instant'), {
      once: true
    })
  }

  document.fonts?.ready.then(() => alignLocationHash('instant'))
}
