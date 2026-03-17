// components/ui/LangToggle.tsx
'use client'

import { useLang } from '@/lib/LanguageContext'

interface Props {
  className?: string
}

export function LangToggle({ className = '' }: Props) {
  const { lang, toggleLang } = useLang()

  return (
    <button
      onClick={toggleLang}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/20 text-white/80 hover:text-white hover:border-white/40 hover:bg-white/10 transition-all text-sm font-medium ${className}`}
      title={lang === 'en' ? 'اردو میں دیکھیں' : 'Switch to English'}
      aria-label="Toggle language"
    >
      {lang === 'en' ? (
        <>
          <span className="text-base leading-none">🇵🇰</span>
          <span className="font-serif text-gold-light">اردو</span>
        </>
      ) : (
        <>
          <span className="text-base leading-none">🇬🇧</span>
          <span>EN</span>
        </>
      )}
    </button>
  )
}