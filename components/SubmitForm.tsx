// components/SubmitForm.tsx
'use client'

import { useState, useEffect } from 'react'
import { AREAS, JAMAAT_LABELS } from '@/lib/types'
import { Plus, X, Lock } from 'lucide-react'
import { useToast } from './ui/Toast'

const COORDINATORS: Record<string, string> = {
  'DHA':              'Br. Faisal Ahmed',
  'Gulshan-e-Iqbal':  'Sr. Hina Rizvi',
  'Korangi':          'Br. Tariq Mehmood',
  'North Karachi':    'Br. Omar Siddiqui',
  'Malir':            'Br. Kamran Hussain',
  'Saddar':           'Br. Zubair Khalid',
  'Orangi':           'Br. Abdul Samad',
  'Clifton':          'Br. Zain ul Abideen',
  'Keamari':          'Br. Nasir Hussain',
  'PECHS':            'Br. Imran Shaikh',
  'Gulistan-e-Johar': 'Sr. Asma Khan',
  'Landhi':           'Br. Aqeel Ansari',
  'Lyari':            'Br. Rashid Baloch',
}

const inputCls = 'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/10 transition-all'

function Field({ label, required, hint, children }: {
  label: string; required?: boolean; hint?: string; children: React.ReactNode
}) {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
        {hint && <span className="font-normal text-gray-400 ml-1.5">({hint})</span>}
      </label>
      {children}
    </div>
  )
}

export function SubmitForm() {
  const { show, ToastContainer } = useToast()
  const [submitted, setSubmitted]   = useState(false)
  const [refId, setRefId]           = useState('')
  const [loading, setLoading]       = useState(false)
  const [locked, setLocked]         = useState(false)
  const [checkingLock, setCheckingLock] = useState(true)
  const [timings, setTimings]       = useState(['07:00'])

  const [form, setForm] = useState({
    mosque_name: '', area: '', venue_type: '', address: '',
    maps_url: '', notes: '', submitter_name: '', submitter_contact: '',
  })

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(d => setLocked(d.locked))
      .finally(() => setCheckingLock(false))
  }, [])

  function set(key: string, value: string) {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  function addJamaat() {
    if (timings.length >= 5) return
    setTimings(prev => [...prev, '08:00'])
  }

  function removeJamaat(i: number) {
    setTimings(prev => prev.filter((_, idx) => idx !== i))
  }

  function updateTiming(i: number, value: string) {
    setTimings(prev => prev.map((t, idx) => idx === i ? value : t))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const { mosque_name, area, venue_type, address, submitter_name, submitter_contact } = form
    if (!mosque_name || !area || !venue_type || !address || !submitter_name || !submitter_contact) {
      show('Please fill in all required fields.', 'error'); return
    }
    if (!timings.length) {
      show('Add at least one prayer time.', 'error'); return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, timings }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setRefId(json.submission.id)
      setSubmitted(true)
    } catch (err: unknown) {
      show(err instanceof Error ? err.message : 'Submission failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  if (checkingLock) {
    return <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center animate-pulse text-gray-400">Loading…</div>
  }

  // ── LOCKED STATE ──
  if (locked) {
    return (
      <div className="bg-green-800 border border-green-700 rounded-2xl p-10 text-center">
        <Lock className="mx-auto mb-4 text-gold" size={40} />
        <h2 className="font-serif text-2xl text-white mb-3">Submissions Closed</h2>
        <p className="text-white/70 text-sm leading-relaxed max-w-md mx-auto">
          Data has been locked before Eid to ensure accuracy.
          All verified timings are now published — use the listings page to find your nearest prayer location.
        </p>
        <a
          href="/"
          className="inline-block mt-6 bg-gold text-green-800 font-semibold px-6 py-2.5 rounded-xl hover:bg-gold-light transition-colors"
        >
          View Listings →
        </a>
      </div>
    )
  }

  // ── SUCCESS STATE ──
  if (submitted) {
    return (
      <div className="bg-green-100 border-2 border-green-200 rounded-2xl p-8 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h2 className="font-serif text-2xl text-green-800 mb-3">Submission Received!</h2>
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          Sent to{' '}
          <strong className="text-green-800">{COORDINATORS[form.area] || form.area + ' Coordinator'}</strong>{' '}
          for verification before publishing.
        </p>
        <p className="text-xs text-gray-400 mb-6">
          Reference ID: <span className="font-mono font-semibold text-green-700">{refId.slice(0, 8)}…</span>
        </p>
        <button
          onClick={() => {
            setSubmitted(false)
            setForm({ mosque_name:'', area:'', venue_type:'', address:'', maps_url:'', notes:'', submitter_name:'', submitter_contact:'' })
            setTimings(['07:00'])
          }}
          className="bg-green-700 text-white px-6 py-2.5 rounded-xl font-semibold hover:bg-green-800 transition-colors"
        >
          Submit Another →
        </button>
      </div>
    )
  }

  // ── FORM ──
  return (
    <>
      <ToastContainer />
      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">

        <div>
          <p className="text-[11px] font-bold tracking-widest uppercase text-green-700 mb-4">Mosque / Venue Details</p>
          <div className="space-y-4">
            <Field label="Mosque or Eidgah Name" required>
              <input type="text" placeholder="e.g. Masjid al-Noor, DHA Phase 6"
                value={form.mosque_name} onChange={e => set('mosque_name', e.target.value)} className={inputCls} />
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Area / Neighbourhood" required>
                <select value={form.area} onChange={e => set('area', e.target.value)} className={inputCls}>
                  <option value="">Select area…</option>
                  {AREAS.map(a => <option key={a}>{a}</option>)}
                </select>
              </Field>
              <Field label="Venue Type" required>
                <select value={form.venue_type} onChange={e => set('venue_type', e.target.value)} className={inputCls}>
                  <option value="">Select type…</option>
                  <option value="small">Small Mosque</option>
                  <option value="large">Large Mosque</option>
                  <option value="eidgah">Eidgah (Open Ground)</option>
                </select>
              </Field>
            </div>
            <Field label="Full Address / Landmark" required>
              <input type="text" placeholder="e.g. Near Aga Khan Hospital, Saddar"
                value={form.address} onChange={e => set('address', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Google Maps Link" hint="optional but recommended">
              <input type="url" placeholder="https://maps.google.com/…"
                value={form.maps_url} onChange={e => set('maps_url', e.target.value)} className={inputCls} />
            </Field>
          </div>
        </div>

        <hr className="border-gray-100" />

        <div>
          <p className="text-[11px] font-bold tracking-widest uppercase text-green-700 mb-4">Prayer Timings</p>
          <Field label="Jamaat Time(s)" required>
            <div className="space-y-2.5 mb-2">
              {timings.map((t, i) => (
                <div key={i} className="flex items-center gap-2">
                  <input type="time" value={t} onChange={e => updateTiming(i, e.target.value)}
                    className={`${inputCls} flex-1`} />
                  <span className="text-xs text-gray-400 whitespace-nowrap">{JAMAAT_LABELS[i]} Jamaat</span>
                  {i > 0 && (
                    <button type="button" onClick={() => removeJamaat(i)} className="text-gray-300 hover:text-red-500 transition-colors">
                      <X size={16} />
                    </button>
                  )}
                </div>
              ))}
            </div>
            {timings.length < 5 && (
              <button type="button" onClick={addJamaat}
                className="w-full border-2 border-dashed border-green-700/40 text-green-700 text-sm py-2 rounded-xl hover:bg-green-50 transition-colors flex items-center justify-center gap-1.5">
                <Plus size={15} /> Add another Jamaat time
              </button>
            )}
          </Field>
          <Field label="Additional Notes" hint="optional">
            <textarea rows={3} placeholder="e.g. Parking info, ladies section, special arrangements…"
              value={form.notes} onChange={e => set('notes', e.target.value)}
              className={`${inputCls} resize-y mt-4`} />
          </Field>
        </div>

        <hr className="border-gray-100" />

        <div>
          <p className="text-[11px] font-bold tracking-widest uppercase text-green-700 mb-4">Your Details</p>
          {form.area && COORDINATORS[form.area] && (
            <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm text-green-800 mb-4">
              📋 Your submission will go to <strong>{COORDINATORS[form.area]}</strong> ({form.area} Coordinator) for verification.
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field label="Your Name" required>
              <input type="text" placeholder="Full name"
                value={form.submitter_name} onChange={e => set('submitter_name', e.target.value)} className={inputCls} />
            </Field>
            <Field label="Contact Number" required>
              <input type="tel" placeholder="03xx-xxxxxxx"
                value={form.submitter_contact} onChange={e => set('submitter_contact', e.target.value)} className={inputCls} />
            </Field>
          </div>
        </div>

        <div className="bg-gold-pale border border-yellow-200 rounded-xl px-4 py-3 text-xs text-yellow-800">
          📌 Submissions close 48 hours before Eid. All entries require coordinator approval before going live.
        </div>

        <button type="submit" disabled={loading}
          className="w-full bg-green-700 text-white font-semibold py-3.5 rounded-xl hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5">
          {loading ? 'Submitting…' : 'Submit for Coordinator Review →'}
        </button>
      </form>
    </>
  )
}