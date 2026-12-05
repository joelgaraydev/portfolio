import { $ } from './dom'

const HEADER_GAP = 24

function getScrollOffset(): number {
  const padding = Number.parseFloat(
    window.getComputedStyle(document.documentElement).scrollPaddingTop
  )

  if (Number.isFinite(padding)) return padding

  const header = $<HTMLElement>('[data-header]')
  return (header?.offsetHeight ?? 0) + HEADER_GAP
}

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
