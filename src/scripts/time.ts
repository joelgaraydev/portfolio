export const CAREER_START_YEAR = 2022

export function getYear(): number {
  return new Date().getFullYear()
}

export function getYearsOfExperience(year = getYear()): number {
  return Math.max(0, year - CAREER_START_YEAR)
}

export function fillTime(text: string, year = getYear()): string {
  const years = getYearsOfExperience(year)
  return text
    .replaceAll('{year}', String(year))
    .replaceAll('{years}', String(years))
    .replaceAll('{yearsPlus}', `${years}+`)
}

export function initDynamicTime(): void {
  const year = getYear()
  const years = getYearsOfExperience(year)

  document
    .querySelectorAll<HTMLElement>('[data-current-year]')
    .forEach((el) => {
      el.textContent = String(year)
    })

  document.querySelectorAll<HTMLElement>('[data-years]').forEach((el) => {
    el.textContent = String(years)
  })

  document.querySelectorAll<HTMLElement>('[data-years-plus]').forEach((el) => {
    el.textContent = `${years}+`
  })

  document
    .querySelectorAll<HTMLElement>(
      '[data-meta-year-start], [data-meta-current-year]'
    )
    .forEach((el) => {
      const start = el.dataset.metaYearStart
      const meta = start ? `${start}–${year}` : String(year)
      el.dataset.meta = meta
      const visible = el.querySelector<HTMLElement>('.project-meta')
      if (visible) visible.textContent = meta
    })
}
