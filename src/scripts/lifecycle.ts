type PageInit = () => void

/**
 * Run an initializer on the first load and after every ClientRouter navigation.
 * The body check keeps duplicate `astro:page-load` events from initializing twice.
 */
export function onPageLoad(init: PageInit): void {
  let currentBody: HTMLElement | null = null

  const run = (): void => {
    if (currentBody === document.body) return
    currentBody = document.body
    init()
  }

  document.addEventListener('astro:page-load', run)
  run()
}
