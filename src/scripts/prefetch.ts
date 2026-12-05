const prefetched = new Set<string>()

function prefetch(href: string): void {
  if (!href || prefetched.has(href) || href === window.location.href) return

  prefetched.add(href)
  const link = document.createElement('link')
  link.rel = 'prefetch'
  link.as = 'document'
  link.href = href
  document.head.append(link)
}

/**
 * The other language route is a full static page, so prefetch it only when
 * the visitor shows intent: hovering or focusing the switch, or opening the
 * mobile menu. Loading it on every page view competes with the current page.
 */
export function initLanguagePrefetch(): void {
  const links = document.querySelectorAll<HTMLAnchorElement>('.lang-switch a')
  if (!links.length) return

  const prefetchLink = (link: HTMLAnchorElement): void => prefetch(link.href)

  links.forEach((link) => {
    link.addEventListener('pointerenter', () => prefetchLink(link), {
      once: true
    })
    link.addEventListener('focus', () => prefetchLink(link), { once: true })
    link.addEventListener('touchstart', () => prefetchLink(link), {
      once: true,
      passive: true
    })
  })

  document.querySelector('.menu-button')?.addEventListener(
    'click',
    () => {
      links.forEach((link) => {
        prefetchLink(link)
      })
    },
    { once: true }
  )
}
