import { $, $$ } from './dom'
import { scrollToHash } from './scroll'

export function initMenu(): void {
  const menu = $<HTMLDialogElement>('#site-menu')
  const menuButton = $<HTMLButtonElement>('.menu-button')
  const menuClose = $<HTMLButtonElement>('.menu-close')

  if (!menu || !menuButton) return

  let pendingHash: string | null = null
  let isClosing = false
  let lockedScrollY = 0
  let scrollLocked = false

  function setMenuState(open: boolean): void {
    menuButton?.setAttribute('aria-expanded', String(open))
  }

  function lockPageScroll(): void {
    if (scrollLocked) return
    scrollLocked = true
    lockedScrollY = window.scrollY

    document.documentElement.classList.add('menu-open')

    const body = document.body
    body.style.position = 'fixed'
    body.style.top = `-${lockedScrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
  }

  function unlockPageScroll(): void {
    if (!scrollLocked) return
    scrollLocked = false

    const body = document.body
    body.style.position = ''
    body.style.top = ''
    body.style.left = ''
    body.style.right = ''
    body.style.width = ''

    document.documentElement.classList.remove('menu-open')
    window.scrollTo({ top: lockedScrollY, behavior: 'instant' })
  }

  function closeMenu(): void {
    if (!menu?.open || isClosing) return

    const dialog = menu
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    if (prefersReduced || typeof dialog.getAnimations !== 'function') {
      dialog.close()
      return
    }

    isClosing = true
    dialog.setAttribute('data-closing', '')

    // Let the style change start the transition before waiting on it.
    window.requestAnimationFrame(() => {
      const animations = dialog.getAnimations()
      const finished = Promise.allSettled(
        animations.map((animation) => animation.finished)
      )
      const failsafe = new Promise<void>((resolve) => {
        window.setTimeout(resolve, 700)
      })

      Promise.race([finished, failsafe]).then(() => {
        dialog.removeAttribute('data-closing')
        isClosing = false
        dialog.close()
      })
    })
  }

  menuButton.addEventListener('click', () => {
    if (menu.open) return
    pendingHash = null
    $$<HTMLAnchorElement>('.menu-nav a', menu).forEach((link) => {
      link.classList.remove('is-chosen')
    })
    lockPageScroll()
    menu.showModal()
    setMenuState(true)
    menuClose?.focus({ preventScroll: true })
  })

  menuClose?.addEventListener('click', closeMenu)

  menu.addEventListener('close', () => {
    isClosing = false
    menu.removeAttribute('data-closing')
    setMenuState(false)
    unlockPageScroll()
    // Focus must never move the page: while a section link is being followed,
    // a focus scroll would interrupt the fragment navigation.
    menuButton.focus({ preventScroll: true })

    if (!pendingHash) return

    const hash = pendingHash
    pendingHash = null

    // Let the browser update the URL first, then make sure it really lands on
    // the section instead of the previous scroll position. The CSS
    // scroll-behavior (and its reduced-motion override) picks the easing.
    window.requestAnimationFrame(() => {
      scrollToHash(hash)
    })
  })

  menu.addEventListener('click', (event) => {
    if (event.target === menu) menu.close()
  })

  $$<HTMLAnchorElement>('a', menu).forEach((link) => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href')

      if (!href?.startsWith('#') || href.length <= 1) {
        menu.close()
        return
      }

      pendingHash = href
      // Confirmation state on the chosen row while the dialog collapses.
      link.classList.add('is-chosen')
      closeMenu()
    })
  })
}
