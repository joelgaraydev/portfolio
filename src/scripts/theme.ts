import { $, $$ } from './dom'

type Theme = 'dark' | 'light'

const THEME_KEY = 'joel-portfolio-theme'
const THEME_COLOR: Record<Theme, string> = {
  dark: '#0f0e0c',
  light: '#f3f0e8'
}

// Keep the chosen theme on the incoming document before the view transition
// snapshots it, so a soft navigation does not flash the default theme.
document.addEventListener('astro:before-swap', (event) => {
  const theme = document.documentElement.dataset.theme
  if (theme !== 'dark' && theme !== 'light') return

  const newDocument = (event as Event & { newDocument: Document }).newDocument
  const newRoot = newDocument.documentElement
  newRoot.classList.add('js')
  newRoot.dataset.theme = theme
  newRoot.style.colorScheme = theme

  const themeColor = newDocument.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]'
  )
  if (themeColor) themeColor.setAttribute('content', THEME_COLOR[theme])
})

export function initTheme(): void {
  const themeButtons = $$<HTMLButtonElement>('[data-theme-toggle]')
  const root = document.documentElement
  let runningTransition: ViewTransition | null = null
  let fallbackTimer = 0

  function getInitialTheme(): Theme {
    const fromDom = root.dataset.theme
    if (fromDom === 'dark' || fromDom === 'light') return fromDom

    try {
      const stored = window.localStorage.getItem(THEME_KEY)
      if (stored === 'dark' || stored === 'light') return stored
    } catch {
      /* localStorage can be unavailable in private mode */
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
  }

  let currentTheme = getInitialTheme()
  // Intentions are tracked synchronously: the theme inside a view transition
  // is applied in a later callback, so two quick clicks would read it stale.
  let targetTheme = currentTheme

  function applyTheme(
    theme: Theme,
    { persist = true }: { persist?: boolean } = {}
  ): void {
    currentTheme = theme
    root.dataset.theme = currentTheme
    root.style.colorScheme = currentTheme

    const themeColor = $<HTMLMetaElement>('meta[name="theme-color"]')
    if (themeColor)
      themeColor.setAttribute('content', THEME_COLOR[currentTheme])

    themeButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(currentTheme === 'dark'))
    })

    if (!persist) return

    try {
      window.localStorage.setItem(THEME_KEY, currentTheme)
    } catch {
      /* ignore */
    }
  }

  // Browsers without View Transitions get a soft crossfade between the
  // color tokens instead of the circle.
  function fadeTheme(theme: Theme): void {
    root.classList.add('theme-fallback')
    // Commit the transition rules before the colors change, otherwise the
    // browser would coalesce both styles and skip the animation.
    root.getBoundingClientRect()
    applyTheme(theme)

    window.clearTimeout(fallbackTimer)
    fallbackTimer = window.setTimeout(() => {
      root.classList.remove('theme-fallback')
    }, 450)
  }

  // Expand a circle with the incoming theme over the whole page, from the
  // toggle's position.
  function revealTheme(theme: Theme, origin: HTMLElement | null): void {
    if (typeof document.startViewTransition !== 'function') {
      fadeTheme(theme)
      return
    }

    // A newer toggle press takes over from the one still running.
    runningTransition?.skipTransition()

    const rect = origin?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2

    // The reveal radius is computed in CSS from these coordinates.
    root.classList.add('theme-transition')
    root.style.setProperty('--vt-x', `${x}px`)
    root.style.setProperty('--vt-y', `${y}px`)

    const transition = document.startViewTransition(() => {
      applyTheme(theme)
    })
    runningTransition = transition

    transition.finished
      .catch(() => {})
      .finally(() => {
        if (runningTransition !== transition) return
        runningTransition = null
        root.classList.remove('theme-transition')
        root.style.removeProperty('--vt-x')
        root.style.removeProperty('--vt-y')
      })
  }

  function switchTheme(theme: Theme, origin: HTMLElement | null): void {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      applyTheme(theme)
      return
    }

    revealTheme(theme, origin)
  }

  // Do not persist the system preference on first visit: only an explicit
  // toggle should turn it into a stored choice.
  applyTheme(currentTheme, { persist: false })

  try {
    const cleanUrl = new URL(window.location.href)
    cleanUrl.searchParams.delete('lang')
    cleanUrl.searchParams.delete('theme')
    if (cleanUrl.href !== window.location.href) {
      window.history.replaceState(window.history.state, '', cleanUrl)
    }
  } catch {
    /* ignore */
  }

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      targetTheme = targetTheme === 'dark' ? 'light' : 'dark'
      switchTheme(targetTheme, button)
    })
  })
}
