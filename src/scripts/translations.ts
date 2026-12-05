import { en } from './content/en'
import { es } from './content/es'

export const translations = { en, es } as const

export type TranslationKey = keyof typeof en
