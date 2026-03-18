// components/FooterInner.tsx
'use client'

import { useState } from 'react'
import { useLang } from '@/lib/LanguageContext'
import { SupportModal } from './SupportModal'

export function FooterInner() {
  const { tr } = useLang()
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <footer className="bg-green-800 text-white/60 text-center py-8 px-4 text-sm leading-7">

        <p className="font-serif text-gold-light text-base mb-1">
          EidFinder — کراچی
        </p>
        <p>{tr.footer_tagline}</p>
        <p className="mt-1 text-xs text-white/30">{tr.footer_date}</p>

        {/* Divider */}
        <div className="w-16 h-px bg-white/10 mx-auto my-4" />

        {/* Support trigger button */}
        <button
          onClick={() => setModalOpen(true)}
          className="group inline-flex items-center gap-2 text-xs text-white/40 hover:text-gold-light transition-colors duration-200"
        >
          <span className="group-hover:scale-110 transition-transform duration-200">
            🤲
          </span>
          Support this project · Sadaqah Jariyah
          <span className="text-white/20 group-hover:text-gold-light/60 transition-colors">
            ↗
          </span>
        </button>

        <p className="mt-4 text-[11px] text-white/20">
          Free forever · Built for the Ummah · MIT License
        </p>

      </footer>

      {/* Support modal */}
      <SupportModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  )
}