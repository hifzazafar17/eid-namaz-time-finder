// components/ListingCard.tsx
'use client'

import { useState } from 'react'
import { MapPin, Flag, Share2 } from 'lucide-react'
import { Submission, VenueType, VENUE_ICONS, fmt12 } from '@/lib/types'
import { useToast } from './ui/Toast'
import { useLang } from '@/lib/LanguageContext'

const CAP_STYLES: Record<VenueType, string> = {
  small:  'bg-blue-50 text-blue-700 border border-blue-200',
  large:  'bg-green-100 text-green-800 border border-green-200',
  eidgah: 'bg-yellow-50 text-yellow-800 border border-yellow-200',
}

interface Props {
  listing:        Submission
  index:          number
  distanceLabel?: string | null
  highlightTime?: string | null   // e.g. "07:15" — highlights matching chip
}

export function ListingCard({ listing, index, distanceLabel, highlightTime }: Props) {
  const { show, ToastContainer } = useToast()
  const { tr }                   = useLang()
  const [showReport, setShowReport]       = useState(false)
  const [reportType, setReportType]       = useState<string>(tr.report_types[0])
  const [reportDetail, setReportDetail]   = useState('')
  const [reportContact, setReportContact] = useState('')
  const [submitting, setSubmitting]       = useState(false)

  const venueLabel: Record<VenueType, string> = {
    small:  tr.card_venue_small,
    large:  tr.card_venue_large,
    eidgah: tr.card_venue_eidgah,
  }

  function shareOnWhatsApp() {
    const timingsList = listing.timings
      .map((t, i) => `${tr.card_jamaat[i] || ''}: ${fmt12(t)}`)
      .join('\n')

    const text = [
      `🕌 *${listing.mosque_name}*`,
      `📍 ${listing.area} — ${listing.address}`,
      ``,
      `⏰ *${tr.field_timings}:*`,
      timingsList,
      ``,
      `✅ ${tr.wa_verified}`,
      `🔗 ${window.location.origin}`,
    ].join('\n')

    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    )
  }

  async function submitReport() {
    setSubmitting(true)
    try {
      await fetch('/api/reports', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          submission_id:    listing.id,
          issue_type:       reportType,
          detail:           reportDetail,
          reporter_contact: reportContact,
        }),
      })
      show(tr.report_toast)
      setShowReport(false)
      setReportDetail('')
      setReportContact('')
    } catch {
      show(tr.report_fail, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <ToastContainer />
      <div
        className="bg-white border border-gold/30 rounded-2xl p-5 relative overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-200"
        style={{ animationDelay: `${index * 0.04}s` }}
      >
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-green-700 to-gold" />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="font-serif text-xl text-green-800 leading-snug flex-1">
            {listing.mosque_name}
          </h3>
          <span className="flex-shrink-0 flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-green-100 text-green-700 border border-green-200/60">
            ✓ {tr.card_verified}
          </span>
        </div>

        {/* Area + distance */}
        <div className="flex items-center justify-between mb-4 gap-2">
          <p className="flex items-center gap-1.5 text-xs text-gray-500 flex-1 min-w-0">
            <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block flex-shrink-0" />
            <span className="truncate">
              {(tr.area_names as Record<string, string>)[listing.area] || listing.area}
              {' · '}
              {listing.address}
            </span>
          </p>
          {distanceLabel && (
            <span className="flex-shrink-0 flex items-center gap-1 text-[11px] text-green-700 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full ltr-force whitespace-nowrap">
              📍 {distanceLabel}
            </span>
          )}
        </div>

        {/* Timing chips */}
        <div className="flex flex-wrap gap-2 mb-4">
          {listing.timings.map((t, i) => {
            const isMatch = highlightTime && t === highlightTime
            return (
              <div
                key={i}
                className={`rounded-xl px-3 py-2 text-center transition-all ${
                  isMatch
                    ? 'bg-green-700 border-2 border-green-600 shadow-md shadow-green-200 scale-105'
                    : 'bg-gold-pale border border-yellow-200'
                }`}
              >
                <span className={`font-serif text-xl block leading-none ltr-force ${
                  isMatch ? 'text-white' : 'text-green-800'
                }`}>
                  {fmt12(t)}
                </span>
                <span className={`text-[10px] block mt-0.5 ${
                  isMatch ? 'text-green-200' : 'text-gray-500'
                }`}>
                  {tr.card_jamaat[i]}
                  {isMatch && ' ✓'}
                </span>
              </div>
            )
          })}
        </div>

        {/* Capacity + verifier */}
        <div className="flex items-center justify-between mb-3">
          <span className={`flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-lg ${CAP_STYLES[listing.venue_type]}`}>
            {VENUE_ICONS[listing.venue_type]} {venueLabel[listing.venue_type]}
          </span>
          {listing.verifier_name && (
            <span className="text-[11px] text-gray-400">
              {tr.card_by} {listing.verifier_name}
            </span>
          )}
        </div>

        {listing.notes && (
          <p className="text-xs text-gray-500 italic mb-3">
            ℹ️ {listing.notes}
          </p>
        )}

        {/* Action buttons */}
        <div className="flex gap-2 pt-3 border-t border-gray-100">
          {listing.maps_url ? (
            <a
              href={listing.maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-1.5 bg-green-700 text-white text-sm font-medium py-2 px-3 rounded-lg hover:bg-green-800 transition-colors"
            >
              <MapPin size={14} /> {tr.card_directions}
            </a>
          ) : (
            <span className="flex-1 flex items-center justify-center gap-1.5 bg-gray-200 text-gray-400 text-sm font-medium py-2 px-3 rounded-lg cursor-default">
              <MapPin size={14} /> {tr.card_no_map}
            </span>
          )}

          {/* WhatsApp share */}
          <button
            onClick={shareOnWhatsApp}
            className="flex items-center gap-1.5 bg-[#25D366] text-white text-sm font-medium py-2 px-3 rounded-lg hover:bg-[#1ebe5d] transition-colors"
          >
            <Share2 size={14} />
            <span className="hidden sm:inline">{tr.card_share}</span>
          </button>

          {/* Report */}
          <button
            onClick={() => setShowReport(!showReport)}
            className="flex items-center gap-1.5 border border-red-200 text-red-600 text-xs py-2 px-3 rounded-lg hover:bg-red-50 transition-colors"
          >
            <Flag size={13} />
          </button>
        </div>

        {/* Inline report form */}
        {showReport && (
          <div className="mt-3 pt-3 border-t border-gray-100 space-y-2.5">
            <p className="text-xs font-semibold text-gray-700">
              {tr.report_title}
            </p>
            <select
              value={reportType}
              onChange={e => setReportType(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-700"
            >
              {tr.report_types.map(opt => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder={tr.report_correct}
              value={reportDetail}
              onChange={e => setReportDetail(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-700"
            />
            <input
              type="text"
              placeholder={tr.report_contact}
              value={reportContact}
              onChange={e => setReportContact(e.target.value)}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-green-700"
            />
            <div className="flex gap-2">
              <button
                onClick={submitReport}
                disabled={submitting}
                className="flex-1 bg-red-600 text-white text-sm font-medium py-2 rounded-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
              >
                {submitting ? tr.report_submitting : tr.report_submit}
              </button>
              <button
                onClick={() => setShowReport(false)}
                className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-500 hover:bg-gray-50"
              >
                {tr.report_cancel}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  )
}