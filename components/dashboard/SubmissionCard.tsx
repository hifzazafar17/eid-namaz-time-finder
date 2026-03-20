// components/dashboard/SubmissionCard.tsx
'use client'

import { useState } from 'react'
import { Submission, VENUE_LABELS, JAMAAT_LABELS, fmt12 } from '@/lib/types'
import { ExternalLink, Pencil } from 'lucide-react'

interface Props {
  submission: Submission
  token:      string
  isAdmin:    boolean
  onUpdate:   () => void
  showToast:  (msg: string, type?: 'success' | 'error' | 'info') => void
  onEdit:     (submission: Submission) => void
}

export function SubmissionCard({
  submission: s, token, isAdmin, onUpdate, showToast, onEdit,
}: Props) {
  const [showRejectInput, setShowRejectInput] = useState(false)
  const [rejectReason, setRejectReason]       = useState('')
  const [loading, setLoading]                 = useState<string | null>(null)

  const headers = {
    'Content-Type':          'application/json',
    'x-coordinator-token':   token,
  }

  async function approve() {
    setLoading('approve')
    try {
      const res = await fetch('/api/coordinator/approve', {
        method: 'POST', headers,
        body: JSON.stringify({ submission_id: s.id }),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      showToast('✓ Approved and published!')
      onUpdate()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : 'Failed', 'error')
    } finally {
      setLoading(null)
    }
  }

  async function reject() {
    setLoading('reject')
    try {
      const res = await fetch('/api/coordinator/reject', {
        method: 'POST', headers,
        body: JSON.stringify({ submission_id: s.id, reason: rejectReason }),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      showToast('Submission rejected.')
      setShowRejectInput(false)
      onUpdate()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : 'Failed', 'error')
    } finally {
      setLoading(null)
    }
  }

  async function undo() {
    setLoading('undo')
    try {
      const res = await fetch('/api/coordinator/undo', {
        method: 'POST', headers,
        body: JSON.stringify({ submission_id: s.id }),
      })
      if (!res.ok) throw new Error((await res.json()).error)
      showToast('Moved back to pending.')
      onUpdate()
    } catch (e: unknown) {
      showToast(e instanceof Error ? e.message : 'Failed', 'error')
    } finally {
      setLoading(null)
    }
  }

  const borderColor =
    s.status === 'approved' ? 'border-l-green-700' :
    s.status === 'rejected' ? 'border-l-red-500'   :
    'border-l-amber-400'

  return (
    <div className={`bg-white border border-gray-200 border-l-4 ${borderColor} rounded-2xl p-5 mb-4`}>

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="font-serif text-xl text-green-800 leading-snug">
          {s.mosque_name}
        </h3>
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Edit button — admin only */}
          {isAdmin && (
            <button
              onClick={() => onEdit(s)}
              className="flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-gray-200 text-gray-500 hover:border-green-700 hover:text-green-700 hover:bg-green-50 transition-all"
            >
              <Pencil size={12} /> Edit
            </button>
          )}
          <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full ${
            s.status === 'approved'
              ? 'bg-green-100 text-green-700'
              : s.status === 'rejected'
              ? 'bg-red-100 text-red-600'
              : 'bg-amber-100 text-amber-700'
          }`}>
            {s.status === 'approved' ? '✓ Approved'
              : s.status === 'rejected' ? '✕ Rejected'
              : '⏳ Pending'}
          </span>
        </div>
      </div>

      {/* Meta */}
      <p className="text-xs text-gray-400 mb-4">
        {new Date(s.submitted_at).toLocaleString('en-PK', {
          dateStyle: 'medium', timeStyle: 'short',
        })}
        {' · '}By {s.submitter_name} ({s.submitter_contact})
      </p>

      {/* Details grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
        <InfoField label="Area"       value={s.area} />
        <InfoField label="Venue Type" value={VENUE_LABELS[s.venue_type] || s.venue_type} />
        <InfoField label="Address"    value={s.address} wide />

        {/* Timings */}
        <div className="col-span-2 md:col-span-3 bg-gray-50 rounded-xl p-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">
            Prayer Times
          </p>
          <div className="flex flex-wrap gap-2">
            {s.timings.map((t, i) => (
              <span
                key={i}
                className="bg-gold-pale border border-yellow-200 text-green-800 text-sm font-semibold px-3 py-1 rounded-lg ltr-force"
              >
                {fmt12(t)}{' '}
                <span className="text-xs font-normal text-gray-500">
                  ({JAMAAT_LABELS[i]})
                </span>
              </span>
            ))}
          </div>
        </div>

        {s.notes && (
          <InfoField label="Notes" value={s.notes} wide />
        )}
        {s.maps_url && (
          <div className="bg-gray-50 rounded-xl p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
              Maps Link
            </p>
            <a
              href={s.maps_url}
              target="_blank"
              rel="noopener"
              className="text-sm text-green-700 hover:underline flex items-center gap-1"
            >
              Open Map <ExternalLink size={11} />
            </a>
          </div>
        )}
        {s.status === 'rejected' && s.reject_reason && (
          <InfoField label="Rejection Reason" value={s.reject_reason} wide />
        )}
      </div>

      {/* Actions */}
      {s.status === 'pending' && (
        <div className="space-y-2">
          <div className="flex gap-2">
            <button
              onClick={approve}
              disabled={loading === 'approve'}
              className="flex-1 bg-green-700 text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-green-800 disabled:opacity-50 transition-colors"
            >
              {loading === 'approve' ? 'Publishing…' : '✓ Approve & Publish'}
            </button>
            <button
              onClick={() => setShowRejectInput(!showRejectInput)}
              className="flex-1 border border-red-200 text-red-600 text-sm font-medium py-2.5 rounded-xl hover:bg-red-50 transition-colors"
            >
              ✕ Reject
            </button>
          </div>
          {showRejectInput && (
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Reason for rejection (optional)…"
                value={rejectReason}
                onChange={e => setRejectReason(e.target.value)}
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-red-400 transition-colors"
              />
              <button
                onClick={reject}
                disabled={loading === 'reject'}
                className="bg-red-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors"
              >
                Confirm
              </button>
            </div>
          )}
        </div>
      )}

      {(s.status === 'approved' || s.status === 'rejected') && (
        <button
          onClick={undo}
          disabled={loading === 'undo'}
          className="border border-gray-200 text-gray-500 text-sm py-2 px-4 rounded-xl hover:border-amber-400 hover:text-amber-600 disabled:opacity-50 transition-colors"
        >
          ↩ Move back to Pending
        </button>
      )}
    </div>
  )
}

function InfoField({
  label, value, wide,
}: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={`bg-gray-50 rounded-xl p-3 ${wide ? 'col-span-2 md:col-span-3' : ''}`}>
      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
        {label}
      </p>
      <p className="text-sm text-gray-800">{value}</p>
    </div>
  )
}