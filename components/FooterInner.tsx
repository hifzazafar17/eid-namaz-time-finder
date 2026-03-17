// components/FooterInner.tsx
'use client'

import { useLang } from '@/lib/LanguageContext'

export function FooterInner() {
  const { tr } = useLang()

  return (
    <footer className="bg-green-800 text-white/60 text-center py-8 px-4 text-sm leading-7">
      <p className="font-serif text-gold-light text-base mb-1">EidFinder — کراچی</p>
      <p>{tr.footer_tagline}</p>
      <p className="mt-2 text-xs text-white/30">{tr.footer_date}</p>
    </footer>
  )
}