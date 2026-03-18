// components/SupportModal.tsx
'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'
import { SUPPORT } from '@/lib/support'

interface Props {
  open:    boolean
  onClose: () => void
}

export function SupportModal({ open, onClose }: Props) {

  // Close on Escape key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    if (open) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  // Lock body scroll when open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  if (!open) return null

  const jazzcashUrl  = 'https://www.jazzcash.com.pk/send-money/'
  const easypaisaUrl = 'https://easypaisa.com.pk/send-money/'
  const whatsappUrl  = `https://wa.me/${SUPPORT.whatsapp.number}?text=${encodeURIComponent(
    'السلام علیکم! I want to support EidFinder. Please share your account details. JazakAllah Khair 🕌'
  )}`

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal — slides up from bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom duration-300">
        <div className="bg-white rounded-t-3xl shadow-2xl max-w-lg mx-auto">

          {/* Handle bar */}
          <div className="flex justify-center pt-3 pb-1">
            <div className="w-10 h-1 bg-gray-200 rounded-full" />
          </div>

          <div className="px-6 pb-10 pt-4">

            {/* Header */}
            <div className="flex items-start justify-between mb-5">
              <div>
                <h2 className="font-serif text-2xl text-green-800">
                  Support EidFinder
                </h2>
                <p className="text-sm text-gray-500 mt-0.5">
                  Sadaqah Jariyah · ایدفائنڈر کی مدد کریں
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 hover:text-gray-600 transition-colors flex-shrink-0 mt-1"
              >
                <X size={16} />
              </button>
            </div>

            {/* Message */}
            <div className="bg-gold-pale border border-yellow-200 rounded-xl px-4 py-3 mb-5 text-sm text-yellow-800 leading-relaxed">
              EidFinder is free forever. Your sadaqah helps keep it
              running and expand to Lahore &amp; Islamabad. 🌙
            </div>

            {/* Account info card */}
            <div className="bg-gray-50 rounded-xl px-4 py-3 mb-5 flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-green-800 flex items-center justify-center font-serif text-gold-light font-bold text-xl flex-shrink-0">
                م
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">
                  {SUPPORT.mobile.displayName}
                </p>
                <p className="text-lg font-mono font-bold text-green-800 leading-tight">
                  {SUPPORT.mobile.number}
                </p>
                <p className="text-xs text-gray-400">
                  JazzCash &amp; EasyPaisa — same number
                </p>
              </div>
            </div>

            {/* 3 action buttons */}
            <div className="space-y-3">

              {/* JazzCash */}
              <a
                href={jazzcashUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex items-center gap-4 w-full bg-red-500 hover:bg-red-600 active:bg-red-700 text-white rounded-2xl px-5 py-4 transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-sm">JC</span>
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-base leading-none mb-1">
                    Pay via JazzCash
                  </p>
                  <p className="text-white/70 text-xs">
                    Opens JazzCash — use number above to send
                  </p>
                </div>
                <span className="text-white/60 text-xl">→</span>
              </a>

              {/* EasyPaisa */}
              <a
                href={easypaisaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex items-center gap-4 w-full bg-green-500 hover:bg-green-600 active:bg-green-700 text-white rounded-2xl px-5 py-4 transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-sm">EP</span>
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-base leading-none mb-1">
                    Pay via EasyPaisa
                  </p>
                  <p className="text-white/70 text-xs">
                    Opens EasyPaisa — use number above to send
                  </p>
                </div>
                <span className="text-white/60 text-xl">→</span>
              </a>

              {/* WhatsApp */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className="flex items-center gap-4 w-full bg-[#25D366] hover:bg-[#1ebe5d] active:bg-[#17a34a] text-white rounded-2xl px-5 py-4 transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <div className="w-11 h-11 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-sm">WA</span>
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold text-base leading-none mb-1">
                    Message on WhatsApp
                  </p>
                  <p className="text-white/70 text-xs">
                    Ask us first — we&apos;ll guide you through
                  </p>
                </div>
                <span className="text-white/60 text-xl">→</span>
              </a>

            </div>

            {/* Bottom note */}
            <p className="text-center text-[11px] text-gray-400 mt-5">
              Any amount is appreciated · JazakAllah Khair 🤲
            </p>

          </div>
        </div>
      </div>
    </>
  )
}