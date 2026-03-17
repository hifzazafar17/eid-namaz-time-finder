// app/page.tsx
'use client'

import { useEffect, useState, useMemo } from 'react'
import { Submission, AREA_COORDS, distanceKm } from '@/lib/types'
import { ListingCard } from '@/components/ListingCard'
import { AreaFilter }  from '@/components/AreaFilter'
import { useLang }     from '@/lib/LanguageContext'
import { Search, MapPin, Loader2, X } from 'lucide-react'

type SortMode = 'default' | 'nearby'

export default function HomePage() {
  const { tr } = useLang()
  const [listings, setListings]     = useState<Submission[]>([])
  const [loading, setLoading]       = useState(true)
  const [searchQ, setSearchQ]       = useState('')
  const [activeArea, setActiveArea] = useState('all')
  const [sortMode, setSortMode]     = useState<SortMode>('default')
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [locLoading, setLocLoading] = useState(false)
  const [locError, setLocError]     = useState('')

  useEffect(() => {
    fetch('/api/submissions')
      .then(r => r.json())
      .then(d => setListings(d.listings || []))
      .finally(() => setLoading(false))
  }, [])

  function requestLocation() {
    if (!navigator.geolocation) {
      setLocError('Geolocation not supported on this device.')
      return
    }
    setLocLoading(true)
    setLocError('')
    navigator.geolocation.getCurrentPosition(
      pos => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude })
        setSortMode('nearby')
        setActiveArea('all')
        setLocLoading(false)
      },
      () => {
        setLocError('Could not get your location. Please allow location access.')
        setLocLoading(false)
      },
      { timeout: 8000 }
    )
  }

  function clearNearby() {
    setSortMode('default')
    setUserCoords(null)
    setLocError('')
  }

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
    if (sortMode === 'nearby' && userCoords) {
      list = [...list].sort((a, b) => {
        const ca = AREA_COORDS[a.area]
        const cb = AREA_COORDS[b.area]
        if (!ca || !cb) return 0
        return (
          distanceKm(userCoords.lat, userCoords.lng, ca.lat, ca.lng) -
          distanceKm(userCoords.lat, userCoords.lng, cb.lat, cb.lng)
        )
      })
    }
    return list
  }, [listings, activeArea, searchQ, sortMode, userCoords])

  function getDistanceLabel(area: string): string | null {
    if (sortMode !== 'nearby' || !userCoords) return null
    const coords = AREA_COORDS[area]
    if (!coords) return null
    const d = distanceKm(userCoords.lat, userCoords.lng, coords.lat, coords.lng)
    return d < 1 ? '< 1 km' : `~${Math.round(d)} km`
  }

  const stats = useMemo(() => ({
    total:    listings.length,
    verified: listings.filter(l => l.status === 'approved').length,
    areas:    new Set(listings.map(l => l.area)).size,
  }), [listings])

  return (
    <div>
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-green-900 via-green-800 to-green-700 px-4 pt-12 pb-16 md:pt-14 md:pb-20 text-center relative overflow-hidden">
        <div className="absolute top-3 right-[5%] text-gold-light/5 font-serif text-[140px] leading-none pointer-events-none select-none">
          ☽
        </div>

        <div className="inline-block mb-4 bg-gold/20 border border-gold/40 text-gold-light text-[11px] font-semibold tracking-[0.1em] uppercase px-4 py-1.5 rounded-full">
          {tr.hero_eyebrow}
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-white leading-snug mb-3">
          {tr.hero_title_1}<br />
          <span className="text-gold-light">{tr.hero_title_2}</span>{' '}
          {tr.hero_title_3}
        </h1>

        <p className="text-white/65 text-sm md:text-base max-w-md mx-auto mb-7 leading-relaxed px-2">
          {tr.hero_subtitle}
        </p>

        {/* Search */}
        <div className="flex max-w-[520px] mx-auto bg-white rounded-xl shadow-2xl overflow-hidden">
          <div className="flex items-center pl-3.5 text-gray-400 flex-shrink-0">
            <Search size={17} />
          </div>
          <input
            type="text"
            placeholder={tr.hero_search_placeholder}
            value={searchQ}
            onChange={e => setSearchQ(e.target.value)}
            className="flex-1 px-2.5 py-3 text-sm text-gray-800 outline-none bg-transparent min-w-0"
            dir="auto"
          />
          <button className="bg-green-700 text-white text-sm font-semibold px-4 hover:bg-green-800 transition-colors flex-shrink-0">
            {tr.hero_search_btn}
          </button>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-8 md:gap-10 mt-6">
          {[
            { n: loading ? '…' : stats.total,    l: tr.hero_stat_listings },
            { n: loading ? '…' : stats.verified, l: tr.hero_stat_verified },
            { n: loading ? '…' : stats.areas,    l: tr.hero_stat_areas    },
          ].map(s => (
            <div key={s.l} className="text-center">
              <div className="font-serif text-2xl text-gold-light font-bold ltr-force">{s.n}</div>
              <div className="text-[11px] text-white/50 mt-0.5">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTENT ── */}
      <div className="max-w-5xl mx-auto px-4 py-8 md:py-10">

        {/* Info banner */}
        <div className="bg-gold-pale border border-yellow-200 rounded-xl px-4 py-3 flex gap-3 mb-7 text-xs md:text-sm text-yellow-800 leading-relaxed">
          <span className="text-base flex-shrink-0 mt-0.5">🔒</span>
          <span>{tr.banner} <strong>{tr.banner_report}</strong> {tr.banner_end}</span>
        </div>

        {/* Filter + Near Me */}
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-7">
          <div className="flex-1">
            <AreaFilter
              active={activeArea}
              onChange={a => { setActiveArea(a); setSortMode('default') }}
            />
          </div>

          <div className="flex-shrink-0 sm:pt-[26px]">
            {sortMode === 'nearby' ? (
              <button
                onClick={clearNearby}
                className="flex items-center gap-2 bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-green-800 transition-colors"
              >
                <MapPin size={14} /> Near Me <X size={13} />
              </button>
            ) : (
              <button
                onClick={requestLocation}
                disabled={locLoading}
                className="flex items-center gap-2 border-2 border-green-700 text-green-700 text-sm font-semibold px-4 py-2 rounded-full hover:bg-green-50 transition-colors disabled:opacity-50"
              >
                {locLoading
                  ? <Loader2 size={14} className="animate-spin" />
                  : <MapPin size={14} />
                }
                {locLoading ? 'Locating…' : 'Near Me'}
              </button>
            )}
            {locError && (
              <p className="text-xs text-red-500 mt-1.5 max-w-[220px] leading-relaxed">
                {locError}
              </p>
            )}
          </div>
        </div>

        {/* Near Me active banner */}
        {sortMode === 'nearby' && userCoords && (
          <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-2.5 flex items-center gap-2 mb-5 text-sm text-green-800">
            <MapPin size={15} className="text-green-600 flex-shrink-0" />
            Sorted by distance from your location — closest first
          </div>
        )}

        {/* Section header */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-serif text-2xl text-green-800">{tr.section_title}</h2>
          <span className="text-xs text-gray-400 bg-gold-pale border border-yellow-200 px-3 py-1 rounded-full ltr-force">
            {loading ? '…' : filtered.length}
          </span>
        </div>

        {/* Skeleton */}
        {loading && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="break-inside-avoid mb-4 bg-white rounded-2xl h-56 animate-pulse border border-gray-100" />
            ))}
          </div>
        )}

        {/* Cards */}
        {!loading && filtered.length > 0 && (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {filtered.map((l, i) => (
              <div key={l.id} className="break-inside-avoid mb-4">
                <ListingCard
                  listing={l}
                  index={i}
                  distanceLabel={getDistanceLabel(l.area)}
                />
              </div>
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <div className="text-4xl mb-3">🕌</div>
            <p className="text-sm">{tr.empty_listings}</p>
          </div>
        )}
      </div>
    </div>
  )
}