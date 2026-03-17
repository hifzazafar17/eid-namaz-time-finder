// lib/LanguageContext.tsx
'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Lang, t } from './translations'

interface LangContextType {
  lang:       Lang
  toggleLang: () => void
  tr:         typeof t.en   // typed translations for current language
  isUrdu:     boolean
}

const LangContext = createContext<LangContextType>({
  lang:       'en',
  toggleLang: () => {},
  tr:         t.en,
  isUrdu:     false,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  // Persist language preference
  useEffect(() => {
    const saved = localStorage.getItem('eid_lang') as Lang | null
    if (saved === 'en' || saved === 'ur') setLang(saved)
  }, [])

  function toggleLang() {
    const next = lang === 'en' ? 'ur' : 'en'
    setLang(next)
    localStorage.setItem('eid_lang', next)
  }

  return (
    <LangContext.Provider value={{
      lang,
      toggleLang,
      tr: t[lang] as typeof t.en,
      isUrdu: lang === 'ur',
    }}>
      {/* Urdu needs RTL direction and a different font */}
      <div
        dir={lang === 'ur' ? 'rtl' : 'ltr'}
        className={lang === 'ur' ? 'font-urdu' : ''}
      >
        {children}
      </div>
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}