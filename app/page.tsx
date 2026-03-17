// app/page.tsx
'use client'

import { useEffect, useState, useMemo } from 'react'
import { Submission } from '@/lib/types'
import { ListingCard } from '@/components/ListingCard'
import { AreaFilter } from '@/components/AreaFilter'
import { Search } from 'lucide-react'

export default function HomePage() {
  const [listings, setListings]   = useState<Submission[]>([])
  const [loading, setLoading]     = useState(true)
  const [searchQ, setSearchQ]     = useState('')
  const [activeArea, setActiveArea] = useState('all')

  useEffect(() => {
    fetch('/api/submissions')
      .then(r => r.json())
      .then(d => setListings(d.listings || []))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    let list = listings
    if (activeArea !== 'all') list = list.filter(l => l.area === activeArea)
    if (searchQ.trim()) {
      const q = searchQ.toLowerCase()
      list = list.filter(l =>
        l.mosque_name.toLowerCase().includes(q) ||
        l.area.toLowerCase().includes(q) ||
        l.address.toLowerCase().includes(q)
      )
    }
    return list
  }, [listings, activeArea, searchQ])

  const areas  = useMemo(() => [...new Set(listings.map(l => l.area))], [listings])
  const stats  = useMemo(() => ({
    total:    listings.length,
    verified: listings.filter(l => l.status === 'approved').length,
    areas:    areas.length,
  }), [listings, areas])

  return (
    <div>
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-green-700 px-4 pt-14 pb-20 text-center relative overflow-hidden">
        {/* decorative crescent */}
        <div className="absolute top-3 right-[5%] text-gold-light/5 font-serif text-[180px] leading-none pointer-events-none select-none">
          ☽
        </div>

        <div className="inline-block mb-4 bg-gold/20 border border-gold/40 text-gold-light text-[11px] font-semibold tracking-[0.12em] uppercase px-4 py-1.5 rounded-full">
          Karachi · Eid al-Adha 1446
        </div>

        <h1 className="font-serif text-4xl md:text-5xl text-white leading-snug mb-3">
          Find Your<br />
          <span className="text-gold-light">Eid Namaz</span> Nearby
        </h1>

        <p className="text-white/65 text-base max-w-md mx-auto mb-8 leading-relaxed">
          Community-verified timings for mosques & Eidgah grounds across Karachi.
        </p>

        {/* Search bar */}
        <div className="flex max-w-[520px] mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
          <div className="flex items-center pl-4 text-gray-400">
            <Search size={18} />
          </div>
          <input
            type="text"
            placeholder="Search area or mosque name…"
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            className="flex-1 px-3 py-3.5 text-sm text-gray-800 outline-none bg-transparent"
          />
          <button
            onClick={() => {}}
            className="bg-green-700 text-white text-sm font-semibold px-5 hover:bg-green-800 transition-colors"
          >
            Search
          </button>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-10 mt-7">
          {[
            { n: stats.total,    l: 'Listings'  },
            { n: stats.verified, l: 'Verified'  },
            { n: stats.areas,    l: 'Areas'     },
          ].map(s => (
            <div key={s.l} className="text-center">
              <div className="font-serif text-2xl text-gold-light font-bold">{s.n}</div>
              <div className="text-[11px] text-white/50 mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTENT ── */}
      <div className="max-w-5xl mx-auto px-4 py-10">

        {/* Info banner */}
        <div className="bg-gold-pale border border-yellow-200 rounded-xl px-4 py-3 flex gap-3 mb-8 text-sm text-yellow-800 leading-relaxed">
          <span className="text-base flex-shrink-0">🔒</span>
          <span>All listings are manually reviewed by area coordinators before appearing here. Data is locked 24 hours before Eid. See an error? Use the <strong>Report</strong> button on any listing.</span>
        </div>

        {/* Area filter */}
        <div className="mb-8">
          <AreaFilter active={activeArea} onChange={setActiveArea} />
        </div>

        {/* Section header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-2xl text-green-800">Prayer Locations</h2>
          <span className="text-xs text-gray-400 bg-gold-pale border border-yellow-200 px-3 py-1 rounded-full">
            {loading ? '…' : `${filtered.length} location${filtered.length !== 1 ? 's' : ''}`}
          </span>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl h-56 animate-pulse border border-gray-100" />
            ))}
          </div>
        )}

        {/* Listings grid */}
        {!loading && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((l, i) => (
              <ListingCard key={l.id} listing={l} index={i} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-3">🕌</div>
            <p>No listings match your search. Try a different area or name.</p>
          </div>
        )}
      </div>
    </div>
  )
}