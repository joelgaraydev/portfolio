import { $$ } from './dom'

type Theme = 'dark' | 'light'

const THEME_KEY = 'joel-portfolio-theme'
const THEME_COLOR: Record<Theme, string> = {
  dark: '#0f0e0c',
  light: '#f9f6ef'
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
    } catch {}

    return systemTheme.matches ? 'dark' : 'light'
  }

  const revealVariant = new URLSearchParams(window.location.search).get(
    'reveal'
  )
  if (revealVariant === 'fold' || revealVariant === 'turn') {
    root.dataset.reveal = revealVariant
  }

  let currentTheme = getInitialTheme()
  let targetTheme = currentTheme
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
    } catch {}
  }

  function revealTheme(theme: Theme, origin: HTMLElement | null): void {
    if (typeof document.startViewTransition !== 'function') {
      applyTheme(theme)
      return
    }

    runningTransition?.skipTransition()

    const rect = origin?.getBoundingClientRect()
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2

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
  } catch {}

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      if (!hasManualChoice) {
        targetTheme = systemTheme.matches ? 'dark' : 'light'
        hasManualChoice = true
      }

      targetTheme = targetTheme === 'dark' ? 'light' : 'dark'
      switchTheme(targetTheme, button)
    })
  })
}
