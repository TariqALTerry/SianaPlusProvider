import { useCallback } from 'react'
import { useTranslation } from 'react-i18next'
import { applyDocumentLanguage, i18next, isLanguage, type Language } from '@/i18n'
import { readItem, writeItem } from '@/lib/storage'

/**
 * The join page's own language (note 95). It follows the device, and the visitor can switch it; the choice is kept
 * for this page only, apart from the language a signed-in provider chose for the platform.
 */
const KEY = 'joinLanguage'

/** The first of the device's languages the page is written in; Arabic when it has neither. */
export function deviceLanguage(languages: readonly string[]): Language {
  for (const tag of languages) {
    const base = tag.trim().toLowerCase().split('-')[0]
    if (isLanguage(base)) return base
  }
  return 'ar'
}

/** What the visitor chose on this page before, else the device's language. */
export function joinLanguage(): Language {
  const stored = readItem<string | null>(KEY, null)
  if (isLanguage(stored)) return stored
  if (typeof navigator === 'undefined') return 'ar'
  return deviceLanguage(navigator.languages?.length ? navigator.languages : [navigator.language ?? ''])
}

/** Shows the page in a language for this visit, without touching the platform's saved language. */
export function showJoinLanguage(language: Language): void {
  if (i18next.language !== language) void i18next.changeLanguage(language)
  applyDocumentLanguage(language)
}

/** The page's language, and the switch between the two. */
export function useJoinLanguage(): { lang: Language; other: Language; toggle: () => void } {
  const { i18n } = useTranslation()
  const lang: Language = i18n.language === 'en' ? 'en' : 'ar'
  const other: Language = lang === 'ar' ? 'en' : 'ar'
  const toggle = useCallback(() => {
    writeItem(KEY, other)
    showJoinLanguage(other)
  }, [other])
  return { lang, other, toggle }
}
