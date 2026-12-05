import { $ } from './dom'

/** Extra breathing room between the sticky header and the section top. */
const HEADER_GAP = 24

/**
 * Distance the page has to leave above an anchor so the sticky header does not
 * cover the section. Mirrors the scroll-padding-top from base.css and falls
 * back to the measured header height when the browser cannot report it.
 */
function getScrollOffset(): number {
  const padding = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop
  )

  if (Number.isFinite(padding)) return padding

  const header = $<HTMLElement>('[data-header]')
  return (header?.offsetHeight ?? 0) + HEADER_GAP
}

/**
 * Scroll to an in-page anchor with the sticky header offset applied, clamping
 * to the real scroll range so the last section never overshoots the document.
 * Returns false when the hash is empty or no target exists.
 */
export function scrollToHash(
  hash: string,
  behavior: ScrollBehavior = 'auto'
): boolean {
  if (!hash || hash === '#') return false

  let target: HTMLElement | null = null
  try {
    target = document.querySelector<HTMLElement>(hash)
  } catch {
    return false
  }
  if (!target) return false

  const offset = getScrollOffset()
  const top = target.getBoundingClientRect().top + window.scrollY - offset
  const max = Math.max(
    0,
    document.documentElement.scrollHeight - window.innerHeight
  )
  const clamped = Math.min(Math.max(0, top), max)

  if (Math.abs(clamped - window.scrollY) < 2) return true

  window.scrollTo({ top: clamped, behavior })
  return true
}
