import { $, $$ } from './dom'
import { scrollToHash } from './scroll'

let controller: AbortController | null = null
let revealObserver: IntersectionObserver | null = null
let isFirstLoad = true

export function initNavigation(): void {
  controller?.abort()
  controller = new AbortController()
  const { signal } = controller

  const supportsScrollDriven = CSS.supports(
    '(animation-timeline: scroll()) and (animation-range: 0% 100%)'
  )

  const header = $<HTMLElement>('[data-header]')
  const progressBar = $<HTMLElement>('[data-progress]')
  const navLinks = $$<HTMLAnchorElement>('[data-nav]')
  const initialHash = window.location.hash

  // Every in-page section, not only the ones in the desktop nav, so the URL
  // also follows #contact while scrolling.
  const pageSections = $$<HTMLElement>('main > section[id]')

  let scrollTicking = false
  // Cache layout metrics: reading offsetTop for every section on each scroll
  // frame forces a reflow. Refresh only when layout can actually change.
  let sectionTops: number[] = []
  let maxScroll = 0
  let lastActive = ''

  function measureLayout(): void {
    // While the modal locks the body, section offsets are meaningless.
    if (document.documentElement.classList.contains('menu-open')) return

    sectionTops = pageSections.map((section) => section.offsetTop)
    maxScroll = Math.max(
      0,
      document.documentElement.scrollHeight - window.innerHeight
    )
  }

  // Hold the hash sync until a deep link has been aligned, so the initial
  // fragment is not replaced before the browser reaches its section.
  let hashSyncEnabled = !isFirstLoad || !initialHash

  /** Keep the address bar in sync with the section currently in view. */
  function syncLocationHash(hash: string): void {
    if (!hashSyncEnabled || hash === window.location.hash) return

    try {
      window.history.replaceState(
        window.history.state,
        '',
        `${window.location.pathname}${window.location.search}${hash}`
      )
    } catch {
      /* keep the page state if the URL cannot be rewritten */
    }
  }

  function updateScrollState(): void {
    if (document.documentElement.classList.contains('menu-open')) {
      scrollTicking = false
      return
    }

    const scrollY = window.scrollY
    header?.classList.toggle('is-scrolled', scrollY > 10)

    // Native scroll-driven animation handles the bar when the browser
    // supports it; only touch the DOM as a fallback.
    if (progressBar && !supportsScrollDriven) {
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollY / maxScroll)) : 0
      progressBar.style.transform = `scaleX(${ratio})`
    }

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

  window.addEventListener('scroll', requestScrollUpdate, {
    passive: true,
    signal
  })
  window.addEventListener(
    'resize',
    () => {
      measureLayout()
      requestScrollUpdate()
    },
    { passive: true, signal }
  )
  window.addEventListener(
    'load',
    () => {
      measureLayout()
      updateScrollState()
    },
    { signal }
  )

  measureLayout()
  updateScrollState()

  if ('ResizeObserver' in window) {
    const layoutObserver = new ResizeObserver(() => {
      measureLayout()
      requestScrollUpdate()
    })
    layoutObserver.observe(document.body)
    signal.addEventListener('abort', () => layoutObserver.disconnect(), {
      once: true
    })
  }

  document.fonts?.ready.then(() => {
    if (signal.aborted) return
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
      once: true,
      signal
    })
  }

  function alignLocationHash(behavior: ScrollBehavior = 'auto'): void {
    // Read the hash captured before the scroll spy can rewrite the URL.
    const hash = initialHash
    if (!hash || hashCorrectionCancelled || signal.aborted) return

    window.requestAnimationFrame(() => {
      if (hashCorrectionCancelled || signal.aborted) return
      scrollToHash(hash, behavior)
      hashSyncEnabled = true
    })
  }

  if (isFirstLoad) {
    // A direct /es/#services load can be restored to a stale history scroll
    // position by the router, so re-align after load and once fonts settle.
    if (document.readyState === 'complete') {
      alignLocationHash('instant')
    } else {
      window.addEventListener('load', () => alignLocationHash('instant'), {
        once: true,
        signal
      })
    }

    document.fonts?.ready.then(() => alignLocationHash('instant'))
  } else {
    // The CSS scroll-behavior decides between smooth and instant.
    alignLocationHash()
  }

  revealObserver?.disconnect()
  revealObserver = null

  if (isFirstLoad && 'IntersectionObserver' in window) {
    const revealElements = $$<HTMLElement>('[data-reveal]')

    document.documentElement.classList.add('reveal-init')

    const observer = new IntersectionObserver(
      (entries, entryObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          entryObserver.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.08 }
    )

    revealObserver = observer
    revealElements.forEach((element) => {
      observer.observe(element)
    })
  }

  isFirstLoad = false
}
