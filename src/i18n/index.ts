import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector';

import { en } from './locales/en'
import { zhTW } from './locales/zh-TW'

export const languages = ['zh-TW', 'en'] as const
export type Language = (typeof languages)[number]

// Keep <html lang> and the tab title in sync with the current language.
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng
  document.title = i18n.t('meta.title')
})

void i18n.use(initReactI18next).use(LanguageDetector).init({
  resources: {
    'zh-TW': { translation: zhTW },
    en: { translation: en },
  },
  fallbackLng: 'zh-TW',
  supportedLngs: languages,
  // React already escapes rendered strings.
  interpolation: { escapeValue: false },
  // Resources are bundled, so initialise synchronously (no Suspense needed).
  initAsync: false,
})

export default i18n
