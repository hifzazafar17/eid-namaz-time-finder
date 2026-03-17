// components/Navbar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Navbar() {
  const path = usePathname()
  const [open, setOpen] = useState(false)

  const links = [
    { href: '/',          label: '🕌 Listings',      style: 'ghost'   },
    { href: '/submit',    label: '+ Submit',          style: 'primary' },
    { href: '/dashboard', label: '🔒 Coordinators',  style: 'coord'   },
  ]

  return (
    <>
      <nav className="sticky top-0 z-40 h-[60px] bg-green-800 flex items-center justify-between px-4 md:px-6 shadow-lg">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5 no-underline" onClick={() => setOpen(false)}>
          <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center font-serif text-green-800 font-bold text-lg flex-shrink-0">
            ع
          </div>
          <span className="font-serif text-xl text-white">
            Eid<span className="text-gold-light">Finder</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-2">
          {links.map(l => (
            <Link key={l.href} href={l.href} className={navLinkCls(l.style, path === l.href)}>
              {l.label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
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
                className={`${navLinkCls(l.style, path === l.href)} text-center py-3 text-base`}
              >
                {l.label}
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