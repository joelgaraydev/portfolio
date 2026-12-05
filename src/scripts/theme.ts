import { $$ } from './dom'

type Theme = 'dark' | 'light'

const THEME_KEY = 'joel-portfolio-theme'
const THEME_COLOR: Record<Theme, string> = {
  dark: '#0f0e0c',
  light: '#f3f0e8'
}

export function initTheme(): void {
  const themeButtons = $$<HTMLButtonElement>('[data-theme-toggle]')
  const themeColors = $$<HTMLMetaElement>('meta[name="theme-color"]')
  const root = document.documentElement
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
  let runningTransition: ViewTransition | null = null

  function hasStoredTheme(): boolean {
    try {
      const stored = window.localStorage.getItem(THEME_KEY)
      return stored === 'dark' || stored === 'light'
    } catch {
      return false
    }
  }

  function getInitialTheme(): Theme {
    const fromDom = root.dataset.theme
    if (fromDom === 'dark' || fromDom === 'light') return fromDom

    try {
      const stored = window.localStorage.getItem(THEME_KEY)
      if (stored === 'dark' || stored === 'light') return stored
    } catch {
      /* localStorage can be unavailable in private mode */
    }

    return systemTheme.matches ? 'dark' : 'light'
  }

  let currentTheme = getInitialTheme()
  // Intentions are tracked synchronously: the theme inside a view transition
  // is applied in a later callback, so two quick clicks would read it stale.
  let targetTheme = currentTheme
  // The OS theme is handled by CSS; this flag only tells the toggle whether
  // it should start from the effective system theme or from a manual choice.
  let hasManualChoice = hasStoredTheme()

  function applyTheme(
    theme: Theme,
    {
      persist = true,
      syncAttribute = true,
      syncMeta = true
    }: {
      persist?: boolean
      syncAttribute?: boolean
      syncMeta?: boolean
    } = {}
  ): void {
    currentTheme = theme

    if (syncAttribute) {
      root.dataset.theme = currentTheme
    } else {
      root.removeAttribute('data-theme')
    }

    if (syncMeta) {
      themeColors.forEach((meta) => {
        meta.setAttribute('content', THEME_COLOR[currentTheme])
      })
    }

    themeButtons.forEach((button) => {
      button.setAttribute('aria-pressed', String(currentTheme === 'dark'))
    })

    if (!persist) return

    hasManualChoice = true

    try {
      window.localStorage.setItem(THEME_KEY, currentTheme)
    } catch {
      /* ignore */
    }
  }

  // Expand a circle with the incoming theme over the whole page, from the
  // toggle's position.
  function revealTheme(theme: Theme, origin: HTMLElement | null): void {
    if (typeof document.startViewTransition !== 'function') {
      applyTheme(theme)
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

  // No stored choice: leave data-theme out so CSS follows prefers-color-scheme.
  const stored = hasStoredTheme()
  applyTheme(currentTheme, {
    persist: false,
    syncAttribute: stored,
    syncMeta: stored
  })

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
      // If the page was following the OS, start from the theme currently in
      // effect. CSS may have changed it since this module was initialized.
      if (!hasManualChoice) {
        targetTheme = systemTheme.matches ? 'dark' : 'light'
        hasManualChoice = true
      }

      targetTheme = targetTheme === 'dark' ? 'light' : 'dark'
      switchTheme(targetTheme, button)
    })
  })
}
