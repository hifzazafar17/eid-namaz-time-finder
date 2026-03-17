// components/AreaFilter.tsx
'use client'

import { AREAS } from '@/lib/types'
import { useLang } from '@/lib/LanguageContext'

interface Props {
  active: string
  onChange: (area: string) => void
}

export function AreaFilter({ active, onChange }: Props) {
  const { tr } = useLang()
  const all = ['all', ...AREAS]

  function areaLabel(area: string) {
    if (area === 'all') return tr.filter_all
    return (tr.area_names as Record<string, string>)[area] || area
  }

  return (
    <div>
      <p className="text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-2.5">
        {tr.filter_label}
      </p>
      <div className="flex flex-wrap gap-2">
        {all.map(area => (
          <button
            key={area}
            onClick={() => onChange(area)}
            className={`px-4 py-1.5 rounded-full text-[13px] font-medium border transition-all ${
              active === area
                ? 'bg-green-700 border-green-700 text-white'
                : 'bg-white border-gray-200 text-gray-500 hover:border-green-700 hover:text-green-700'
            }`}
          >
            {areaLabel(area)}
          </button>
        ))}
      </div>
    </div>
  )
}