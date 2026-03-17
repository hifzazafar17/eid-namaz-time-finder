// components/Navbar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang }    from '@/lib/LanguageContext'
import { LangToggle } from './ui/LangToggle'

export function Navbar() {
  const path                            = usePathname()
  const [open, setOpen]                 = useState(false)
  const { tr }                          = useLang()
  const [pendingCount, setPendingCount] = useState(0)

  useEffect(() => {
    function fetchPending() {
      const stored = localStorage.getItem('coord_session')
      if (!stored) return
      try {
        const session = JSON.parse(stored)
        if (new Date(session.expires_at) <= new Date()) return
        fetch('/api/coordinator/pending-count', {
          headers: { 'x-coordinator-token': session.token },
        })
          .then(r => r.json())
          .then(d => setPendingCount(d.count || 0))
          .catch(() => {})
      } catch {}
    }

    fetchPending()
    const interval = setInterval(fetchPending, 60_000)
    return () => clearInterval(interval)
  }, [])

  const links = [
    { href: '/',          label: `🕌 ${tr.nav_listings}`,     style: 'ghost',   badge: 0            },
    { href: '/submit',    label: tr.nav_submit,                style: 'primary', badge: 0            },
    { href: '/dashboard', label: `🔒 ${tr.nav_coordinators}`, style: 'coord',   badge: pendingCount },
  ]

  return (
    <>
      <nav className="sticky top-0 z-40 h-[60px] bg-green-800 flex items-center justify-between px-4 md:px-6 shadow-lg">

        {/* Brand */}
        <Link
          href="/"
          className="flex items-center gap-2.5 no-underline"
          onClick={() => setOpen(false)}
        >
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center font-serif text-green-800 font-bold text-lg flex-shrink-0">
            ع
          </div>
          <span className="font-serif text-xl text-white">
            Eid<span className="text-gold-light">Finder</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-2">
          <LangToggle />
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative ${navLinkCls(l.style, path === l.href)}`}
            >
              {l.label}
              {l.badge > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center leading-none">
                  {l.badge > 9 ? '9+' : l.badge}
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-2">
          <LangToggle />
          <button
            className="text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors relative"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
            {pendingCount > 0 && !open && (
              <span className="absolute -top-0.5 -right-0.5 bg-red-500 w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] text-white font-bold">
                {pendingCount > 9 ? '9+' : pendingCount}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden fixed top-[60px] left-0 right-0 bg-green-800 border-t border-white/10 z-30 shadow-xl">
          <div className="flex flex-col p-4 gap-2">
            {links.map(l => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`relative ${navLinkCls(l.style, path === l.href)} text-center py-3 text-base`}
              >
                {l.label}
                {l.badge > 0 && (
                  <span className="ml-2 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                    {l.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  )
}

function navLinkCls(style: string, active: boolean) {
  if (style === 'primary') {
    return 'px-4 py-2 rounded-lg text-sm font-semibold bg-gold text-green-800 hover:bg-gold-light transition-all'
  }
  if (style === 'coord') {
    return `px-3 py-2 rounded-lg text-sm font-medium transition-all ${
      active
        ? 'bg-white/20 text-white'
        : 'text-gold-light/80 hover:text-gold-light hover:bg-white/10 border border-gold/30'
    }`
  }
  return `px-3 py-2 rounded-lg text-sm font-medium transition-all ${
    active
      ? 'bg-white/20 text-white'
      : 'text-white/70 hover:text-white hover:bg-white/10'
  }`
}