// components/dashboard/EditListingModal.tsx
'use client'

import { useState, useEffect } from 'react'
import { X, Plus, Trash2 } from 'lucide-react'
import { Submission, AREAS, JAMAAT_LABELS } from '@/lib/types'

interface Props {
  submission: Submission | null
  token:      string
  onClose:    () => void
  onSaved:    () => void
  onDeleted:  () => void
  onToast:    (msg: string, type?: 'success' | 'error' | 'info') => void
}

const inputCls =
  'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/10 transition-all bg-white'

function Field({
  label, required, children,
}: {
  label: string; required?: boolean; children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}

export function EditListingModal({
  submission, token, onClose, onSaved, onDeleted, onToast,
}: Props) {
  const [form, setForm]           = useState({
    mosque_name: '',
    area:        '',
    address:     '',
    venue_type:  '',
    maps_url:    '',
    notes:       '',
  })
  const [timings, setTimings]     = useState<string[]>(['07:00'])
  const [saving, setSaving]       = useState(false)
  const [deleting, setDeleting]   = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)

  // Populate form when submission changes
  useEffect(() => {
    if (!submission) return
    setForm({
      mosque_name: submission.mosque_name  || '',
      area:        submission.area         || '',
      address:     submission.address      || '',
      venue_type:  submission.venue_type   || '',
      maps_url:    submission.maps_url     || '',
      notes:       submission.notes        || '',
    })
    setTimings(submission.timings?.length ? [...submission.timings] : ['07:00'])
    setConfirmDelete(false)
  }, [submission])

  // Lock scroll
  useEffect(() => {
    document.body.style.overflow = submission ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [submission])

  // Close on Escape
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  if (!submission) return null

  function setField(key: string, value: string) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  function updateTiming(i: number, value: string) {
    setTimings(prev => prev.map((t, idx) => idx === i ? value : t))
  }

  function addTiming() {
    if (timings.length >= 5) return
    setTimings(prev => [...prev, '08:00'])
  }

  function removeTiming(i: number) {
    if (timings.length <= 1) return
    setTimings(prev => prev.filter((_, idx) => idx !== i))
  }

  async function handleSave() {
    if (!form.mosque_name || !form.area || !form.address || !form.venue_type) {
      onToast('Please fill in all required fields.', 'error')
      return
    }
    if (!timings.length) {
      onToast('Add at least one prayer time.', 'error')
      return
    }

    setSaving(true)
    try {
      const res = await fetch('/api/coordinator/edit', {
        method:  'PUT',
        headers: {
          'Content-Type':          'application/json',
          'x-coordinator-token':   token,
        },
        body: JSON.stringify({ id: submission!.id, ...form, timings }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      onToast('✓ Listing updated successfully.')
      onSaved()
      onClose()
    } catch (e: unknown) {
      onToast(e instanceof Error ? e.message : 'Save failed', 'error')
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirmDelete) {
      setConfirmDelete(true)
      return
    }
    setDeleting(true)
    try {
      const res = await fetch('/api/coordinator/edit', {
        method:  'DELETE',
        headers: {
          'Content-Type':          'application/json',
          'x-coordinator-token':   token,
        },
        body: JSON.stringify({ id: submission!.id }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      onToast('Listing permanently deleted.')
      onDeleted()
      onClose()
    } catch (e: unknown) {
      onToast(e instanceof Error ? e.message : 'Delete failed', 'error')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-200"
          onClick={e => e.stopPropagation()}
        >

          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 flex-shrink-0">
            <div>
              <h2 className="font-serif text-xl text-green-800">
                Edit Listing
              </h2>
              <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[300px]">
                {submission.mosque_name}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 text-gray-400 hover:bg-gray-200 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">

            {/* Mosque name */}
            <Field label="Mosque / Eidgah Name" required>
              <input
                type="text"
                value={form.mosque_name}
                onChange={e => setField('mosque_name', e.target.value)}
                className={inputCls}
                placeholder="Mosque name"
              />
            </Field>

            {/* Area + Venue type */}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Area" required>
                <select
                  value={form.area}
                  onChange={e => setField('area', e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select…</option>
                  {AREAS.map(a => (
                    <option key={a}>{a}</option>
                  ))}
                  <option disabled>──────</option>
                  <option value={form.area.includes(AREAS.join(''))
                    ? form.area : form.area}>
                    {!AREAS.includes(form.area as typeof AREAS[number]) && form.area
                      ? form.area
                      : '+ Other area'}
                  </option>
                </select>
              </Field>

              <Field label="Venue Type" required>
                <select
                  value={form.venue_type}
                  onChange={e => setField('venue_type', e.target.value)}
                  className={inputCls}
                >
                  <option value="">Select…</option>
                  <option value="small">Small Mosque</option>
                  <option value="large">Large Mosque</option>
                  <option value="eidgah">Eidgah (Open Ground)</option>
                </select>
              </Field>
            </div>

            {/* Address */}
            <Field label="Address / Landmark" required>
              <input
                type="text"
                value={form.address}
                onChange={e => setField('address', e.target.value)}
                className={inputCls}
                placeholder="Full address"
              />
            </Field>

            {/* Timings */}
            <Field label="Prayer Timings" required>
              <div className="space-y-2 mb-2">
                {timings.map((t, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <input
                      type="time"
                      value={t}
                      onChange={e => updateTiming(i, e.target.value)}
                      className={`${inputCls} flex-1`}
                    />
                    <span className="text-xs text-gray-400 whitespace-nowrap w-20">
                      {JAMAAT_LABELS[i]} Jamaat
                    </span>
                    <button
                      type="button"
                      onClick={() => removeTiming(i)}
                      disabled={timings.length <= 1}
                      className="text-gray-300 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                    >
                      <X size={15} />
                    </button>
                  </div>
                ))}
              </div>
              {timings.length < 5 && (
                <button
                  type="button"
                  onClick={addTiming}
                  className="w-full border-2 border-dashed border-green-700/30 text-green-700 text-sm py-2 rounded-xl hover:bg-green-50 transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus size={14} /> Add Jamaat time
                </button>
              )}
            </Field>

            {/* Maps URL */}
            <Field label="Google Maps Link">
              <input
                type="url"
                value={form.maps_url}
                onChange={e => setField('maps_url', e.target.value)}
                className={inputCls}
                placeholder="https://maps.google.com/…"
              />
            </Field>

            {/* Notes */}
            <Field label="Notes">
              <textarea
                rows={2}
                value={form.notes}
                onChange={e => setField('notes', e.target.value)}
                className={`${inputCls} resize-none`}
                placeholder="Parking, ladies section, special info…"
              />
            </Field>

            {/* Status info */}
            <div className="bg-gray-50 rounded-xl px-4 py-3 text-xs text-gray-500 space-y-1">
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Status</span>
                <span className={`font-semibold ${
                  submission.status === 'approved'
                    ? 'text-green-700'
                    : submission.status === 'rejected'
                    ? 'text-red-600'
                    : 'text-amber-600'
                }`}>
                  {submission.status.charAt(0).toUpperCase() + submission.status.slice(1)}
                </span>
              </div>
              {submission.verifier_name && (
                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">Verified by</span>
                  <span>{submission.verifier_name}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">Submitted</span>
                <span>
                  {new Date(submission.submitted_at).toLocaleDateString('en-PK', {
                    dateStyle: 'medium',
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium text-gray-700">ID</span>
                <span className="font-mono text-[11px]">
                  {submission.id.slice(0, 8).toUpperCase()}
                </span>
              </div>
            </div>

          </div>

          {/* Footer actions */}
          <div className="px-6 py-4 border-t border-gray-100 flex-shrink-0">

            {/* Delete confirmation */}
            {confirmDelete && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-3 text-sm text-red-700 text-center">
                ⚠️ This will permanently delete the listing and all
                its reports. This cannot be undone.
              </div>
            )}

            <div className="flex gap-3">
              {/* Delete button */}
              <button
                onClick={handleDelete}
                disabled={deleting}
                className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium transition-all disabled:opacity-50 ${
                  confirmDelete
                    ? 'bg-red-600 text-white hover:bg-red-700 flex-1 justify-center'
                    : 'border border-red-200 text-red-600 hover:bg-red-50'
                }`}
              >
                <Trash2 size={14} />
                {deleting
                  ? 'Deleting…'
                  : confirmDelete
                  ? 'Yes, permanently delete'
                  : 'Delete'
                }
              </button>

              {confirmDelete && (
                <button
                  onClick={() => setConfirmDelete(false)}
                  className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-500 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
              )}

              {!confirmDelete && (
                <>
                  {/* Cancel */}
                  <button
                    onClick={onClose}
                    className="flex-1 border border-gray-200 text-gray-500 py-2.5 rounded-xl text-sm hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>

                  {/* Save */}
                  <button
                    onClick={handleSave}
                    disabled={saving}
                    className="flex-1 bg-green-700 text-white font-semibold py-2.5 rounded-xl text-sm hover:bg-green-800 disabled:opacity-50 transition-colors"
                  >
                    {saving ? 'Saving…' : '✓ Save Changes'}
                  </button>
                </>
              )}
            </div>
          </div>

        </div>
      </div>
    </>
  )
}