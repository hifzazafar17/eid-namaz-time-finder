// components/Navbar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MapPin } from 'lucide-react'

export function Navbar() {
  const path = usePathname()

  return (
    <nav className="sticky top-0 z-40 h-[60px] bg-green-800 flex items-center justify-between px-4 md:px-6 shadow-lg">
      {/* Brand */}
      <Link href="/" className="flex items-center gap-2.5 no-underline">
        <div className="w-9 h-9 rounded-full bg-gold flex items-center justify-center font-serif text-green-800 font-bold text-lg">
          ع
        </div>
        <span className="font-serif text-xl text-white">
          Eid<span className="text-gold-light">Finder</span>
        </span>
      </Link>

      {/* Nav links */}
      <div className="flex items-center gap-2">
        <Link
          href="/"
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            path === '/'
              ? 'bg-white/20 text-white'
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          <span className="hidden sm:inline">🕌 </span>Listings
        </Link>
        <Link
          href="/submit"
          className="px-3 py-1.5 rounded-lg text-sm font-semibold bg-gold text-green-800 hover:bg-gold-light transition-all"
        >
          + Submit
        </Link>
        <Link
          href="/dashboard"
          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
            path === '/dashboard'
              ? 'bg-white/20 text-white'
              : 'text-gold-light/80 hover:text-gold-light hover:bg-white/10 border border-gold/30'
          }`}
        >
          🔒 <span className="hidden sm:inline">Coordinators</span>
        </Link>
      </div>
    </nav>
  )
}