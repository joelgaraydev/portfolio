import { fillTime } from './scripts/time'
import { type TranslationKey, translations } from './scripts/translations'
import type { Locale } from './scripts/types'

export type { Locale, TranslationKey }

export const locales: Locale[] = ['en', 'es']

export const t = (lang: Locale, key: TranslationKey): string => {
  const dictionary = translations[lang] as Record<TranslationKey, string>
  return fillTime(dictionary[key] ?? translations.en[key] ?? key)
}
