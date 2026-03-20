// components/TimeFilter.tsx
'use client'

import { useMemo, useState } from 'react'
import { Clock, ChevronDown, ChevronUp, X } from 'lucide-react'
import { Submission, fmt12 } from '@/lib/types'

interface Props {
  listings:      Submission[]
  selectedTimes: string[]
  onChange:      (times: string[]) => void
}

const EARLIEST = 6 * 60 + 50 // 06:50 — after Fajr

export function TimeFilter({ listings, selectedTimes, onChange }: Props) {
  const [expanded, setExpanded] = useState(false)

  const availableTimes = useMemo(() => {
    const map = new Map<string, number>()
    listings.forEach(l => {
      l.timings.forEach(t => {
        const [h, m] = t.split(':').map(Number)
        if (h * 60 + m >= EARLIEST) {
          map.set(t, (map.get(t) || 0) + 1)
        }
      })
    })
    return [...map.entries()]
      .sort(([a], [b]) => {
        const [ah, am] = a.split(':').map(Number)
        const [bh, bm] = b.split(':').map(Number)
        return ah * 60 + am - (bh * 60 + bm)
      })
  }, [listings])

  // Show first 6 when collapsed, all when expanded
  const VISIBLE_LIMIT  = 6
  const visibleTimes   = expanded ? availableTimes : availableTimes.slice(0, VISIBLE_LIMIT)
  const hasMore        = availableTimes.length > VISIBLE_LIMIT

  function toggle(time: string) {
    if (selectedTimes.includes(time)) {
      onChange(selectedTimes.filter(t => t !== time))
    } else {
      onChange([...selectedTimes, time])
    }
  }

  if (availableTimes.length === 0) return null

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] font-semibold tracking-widest uppercase text-gray-400 flex items-center gap-1.5">
          <Clock size={12} /> Filter by Jamaat Time
        </p>
        {selectedTimes.length > 0 && (
          <button
            onClick={() => onChange([])}
            className="flex items-center gap-1 text-[11px] font-semibold text-red-500 hover:text-red-700 bg-red-50 px-2 py-1 rounded-lg transition-colors"
          >
            <X size={10} /> Clear
          </button>
        )}
      </div>

      {/* Time chips grid */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
        {visibleTimes.map(([time, count]) => {
          const isSelected = selectedTimes.includes(time)
          return (
            <button
              key={time}
              onClick={() => toggle(time)}
              className={`relative flex flex-col items-center justify-center py-3 px-2 rounded-2xl border-2 transition-all duration-150 ${
                isSelected
                  ? 'bg-green-700 border-green-600 shadow-md shadow-green-200/60 scale-[1.04]'
                  : 'bg-white border-gray-200 hover:border-green-500 hover:shadow-sm'
              }`}
            >
              {/* Time */}
              <span className={`font-bold text-sm ltr-force leading-none mb-1 ${
                isSelected ? 'text-white' : 'text-gray-800'
              }`}>
                {fmt12(time)}
              </span>

              {/* Count badge */}
              <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                isSelected
                  ? 'bg-white/25 text-white'
                  : 'bg-gray-100 text-gray-400'
              }`}>
                {count} {count === 1 ? 'mosque' : 'mosques'}
              </span>

              {/* Selected checkmark */}
              {isSelected && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold rounded-full flex items-center justify-center text-[9px] text-green-900 font-black shadow-sm">
                  ✓
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* Show more / less */}
      {hasMore && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-3 flex items-center gap-1.5 text-xs text-gray-400 hover:text-green-700 transition-colors mx-auto"
        >
          {expanded ? (
            <><ChevronUp size={13} /> Show less</>
          ) : (
            <><ChevronDown size={13} /> Show {availableTimes.length - VISIBLE_LIMIT} more times</>
          )}
        </button>
      )}

      {/* Active filter summary */}
      {selectedTimes.length > 0 && (
        <div className="mt-3 flex items-center gap-2 text-xs text-green-700 bg-green-50 border border-green-200 rounded-xl px-3 py-2.5">
          <Clock size={13} className="flex-shrink-0 text-green-600" />
          <span className="leading-relaxed">
            Showing mosques with{' '}
            <strong className="ltr-force">
              {selectedTimes
                .slice()
                .sort()
                .map(t => fmt12(t))
                .join(selectedTimes.length === 2 ? ' or ' : ', ')
              }
            </strong>{' '}
            Jamaat
          </span>
        </div>
      )}
    </div>
  )
}