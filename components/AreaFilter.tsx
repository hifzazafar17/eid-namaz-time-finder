// components/AreaFilter.tsx
'use client'

import { AREAS } from '@/lib/types'
import { useLang } from '@/lib/LanguageContext'
import { MapPin, Loader2, X } from 'lucide-react'

interface Props {
  active:       string
  onChange:     (area: string) => void
  nearMe:       boolean
  nearMeLoading: boolean
  nearMeError:  string
  onNearMe:     () => void
  onClearNearMe: () => void
}

export function AreaFilter({
  active, onChange,
  nearMe, nearMeLoading, nearMeError,
  onNearMe, onClearNearMe,
}: Props) {
  const { tr } = useLang()
  const all    = ['all', ...AREAS]

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-2.5">
        {tr.filter_label}
      </p>

      {/* Horizontally scrollable row — no wrapping */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {all.map(area => (
          <button
            key={area}
            onClick={() => onChange(area)}
            className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
              active === area
                ? 'bg-green-700 border-green-700 text-white shadow-sm'
                : 'bg-white border-gray-200 text-gray-600 hover:border-green-700 hover:text-green-700'
            }`}
          >
            {area === 'all'
              ? tr.filter_all
              : (tr.area_names as Record<string, string>)[area] || area
            }
          </button>
        ))}

        {/* Near Me — at end of scroll row */}
        <div className="flex-shrink-0 flex flex-col items-start">
          {nearMe ? (
            <button
              onClick={onClearNearMe}
              className="flex items-center gap-1.5 bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-full hover:bg-green-800 transition-colors"
            >
              <MapPin size={13} /> Near Me <X size={12} />
            </button>
          ) : (
            <button
              onClick={onNearMe}
              disabled={nearMeLoading}
              className="flex items-center gap-1.5 border-2 border-green-700 text-green-700 text-sm font-semibold px-4 py-2 rounded-full hover:bg-green-50 transition-colors disabled:opacity-50 whitespace-nowrap"
            >
              {nearMeLoading
                ? <Loader2 size={13} className="animate-spin" />
                : <MapPin size={13} />
              }
              {nearMeLoading ? 'Locating…' : 'Near Me'}
            </button>
          )}
        </div>
      </div>

      {/* Hide scrollbar on webkit */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {nearMeError && (
        <p className="text-xs text-red-500 mt-2 leading-relaxed">
          {nearMeError}
        </p>
      )}
    </div>
  )
}