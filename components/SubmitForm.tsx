// ═══════════════════════════════════════════
// FILE 3 — components/SubmitForm.tsx (REPLACE ENTIRE)
// Dynamic areas from API + fixed duplicate UX
// ═══════════════════════════════════════════

'use client'

import { useState, useEffect, useCallback } from 'react'
import { JAMAAT_LABELS, fmt12 } from '@/lib/types'
import { SUPPORT } from '@/lib/support'
import { SupportModal } from './SupportModal'
import { Plus, X, Lock, AlertTriangle, CheckCircle } from 'lucide-react'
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

const inputCls =
  'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/10 transition-all'

function Field({
  label, required, hint, children,
}: {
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

// ── DUPLICATE WARNING CARD ──
interface DuplicateEntry {
  id: string
  mosque_name: string
  area: string
  address: string
  timings: string[]
  venue_type: string
  verifier_name?: string
}

function DuplicateWarning({
  duplicates, onDismiss, onProceed,
}: {
  duplicates: DuplicateEntry[]
  onDismiss:  () => void
  onProceed:  () => void
}) {
  return (
    <div className="border-2 border-amber-300 bg-amber-50 rounded-2xl p-5 space-y-4">
      <div className="flex items-start gap-3">
        <AlertTriangle size={20} className="text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-semibold text-amber-900 text-sm">
            This mosque might already be listed
          </h3>
          <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
            We found {duplicates.length === 1 ? 'a very similar entry' : 'similar entries'} —
            please check before submitting to avoid duplicates.
          </p>
        </div>
      </div>

      <div className="space-y-2.5">
        {duplicates.map(d => (
          <div key={d.id} className="bg-white border border-amber-200 rounded-xl px-4 py-3">
            <div className="flex items-start justify-between gap-2 mb-2">
              <p className="font-serif text-base text-green-800 font-semibold">
                {d.mosque_name}
              </p>
              <span className="flex-shrink-0 text-[11px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-semibold whitespace-nowrap">
                ✓ Already listed
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-2 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-gold inline-block flex-shrink-0" />
              {d.area} · {d.address}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {d.timings.map((t, i) => (
                <span key={i} className="text-xs bg-gold-pale border border-yellow-200 text-green-800 font-semibold px-2.5 py-1 rounded-lg ltr-force">
                  {fmt12(t)}
                </span>
              ))}
            </div>
            {d.verifier_name && (
              <p className="text-[11px] text-gray-400 mt-1.5">
                Verified by {d.verifier_name}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2 pt-1">
        <button
          onClick={onDismiss}
          className="w-full bg-green-700 text-white font-semibold py-3 rounded-xl hover:bg-green-800 transition-colors text-sm flex items-center justify-center gap-2"
        >
          <CheckCircle size={15} />
          This is the mosque I was looking for — go back
        </button>
        <button
          onClick={onProceed}
          className="w-full border border-amber-300 text-amber-700 font-medium py-2.5 rounded-xl hover:bg-amber-100 transition-colors text-sm"
        >
          My mosque has a different timing — continue anyway
        </button>
      </div>
    </div>
  )
}

// ── SUPPORT BUTTON ──
function SupportButton() {
  const [modalOpen, setModalOpen] = useState(false)
  return (
    <>
      <div className="bg-gold-pale border border-yellow-200 rounded-2xl p-5 text-center">
        <div className="text-2xl mb-2">🤲</div>
        <h3 className="font-serif text-lg text-green-800 mb-1">Support as Sadaqah Jariyah</h3>
        <p className="text-xs text-gray-500 leading-relaxed max-w-[280px] mx-auto mb-4">
          EidFinder is free forever. A small sadaqah helps keep it running and expand to more cities.
        </p>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 bg-green-700 text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-800 transition-all hover:-translate-y-0.5 text-sm shadow-sm"
        >
          🤲 Support this project
        </button>
        <p className="text-[11px] text-gray-400 mt-3">JazzCash · EasyPaisa · WhatsApp</p>
      </div>
      <SupportModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

// ═══════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════
export function SubmitForm() {
  const { show, ToastContainer }         = useToast()
  const [submitted, setSubmitted]        = useState(false)
  const [refId, setRefId]                = useState('')
  const [loading, setLoading]            = useState(false)
  const [locked, setLocked]              = useState(false)
  const [checkingLock, setCheckingLock]  = useState(true)
  const [timings, setTimings]            = useState(['07:00'])
  const [isCustomArea, setIsCustomArea]  = useState(false)

  // ── DYNAMIC AREAS ──
  const [areas, setAreas]          = useState<string[]>([])
  const [areasLoading, setAreasLoading] = useState(true)

  // ── DUPLICATE DETECTION ──
  const [duplicates, setDuplicates]          = useState<DuplicateEntry[]>([])
  const [showDupWarning, setShowDupWarning]  = useState(false)
  const [dupChecking, setDupChecking]        = useState(false)
  const [dupDismissed, setDupDismissed]      = useState(false)

  const [form, setForm] = useState({
    mosque_name:       '',
    area:              '',
    custom_area:       '',
    venue_type:        '',
    address:           '',
    maps_url:          '',
    notes:             '',
    submitter_name:    '',
    submitter_contact: '',
  })

  // Load lock status
  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(d => setLocked(d.locked))
      .finally(() => setCheckingLock(false))
  }, [])

  // ── Load dynamic areas from API ──
  useEffect(() => {
    fetch('/api/areas')
      .then(r => r.json())
      .then(d => setAreas(d.areas || []))
      .catch(() => setAreas([]))
      .finally(() => setAreasLoading(false))
  }, [])

  function set(key: string, value: string) {
    setForm(prev => ({ ...prev, [key]: value }))
    if (key === 'mosque_name') {
      setDupDismissed(false)
      setShowDupWarning(false)
      setDuplicates([])
    }
  }

  // ── LIVE DUPLICATE CHECK ──
  const checkDuplicates = useCallback(async (name: string, area: string) => {
    if (name.length < 5 || dupDismissed) return
    setDupChecking(true)
    try {
      const params = new URLSearchParams({ mosque_name: name })
      if (area && area !== '__other__') params.set('area', area)
      const res  = await fetch(`/api/submissions/check?${params}`)
      const json = await res.json()
      if (json.duplicates?.length > 0) {
        setDuplicates(json.duplicates)
        setShowDupWarning(true)
      } else {
        setDuplicates([])
        setShowDupWarning(false)
      }
    } catch {
      // Silent fail — non-blocking
    } finally {
      setDupChecking(false)
    }
  }, [dupDismissed])

  // Debounce duplicate check — 700ms after user stops typing
  useEffect(() => {
    if (!form.mosque_name || form.mosque_name.length < 5) return
    const timer = setTimeout(() => {
      const area = isCustomArea ? form.custom_area : form.area
      checkDuplicates(form.mosque_name, area)
    }, 700)
    return () => clearTimeout(timer)
  }, [form.mosque_name, form.area, form.custom_area, isCustomArea, checkDuplicates])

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

  function handleAreaChange(value: string) {
    if (value === '__other__') {
      setIsCustomArea(true)
      set('area', '__other__')
    } else {
      setIsCustomArea(false)
      set('area', value)
      set('custom_area', '')
    }
    setDupDismissed(false)
    setShowDupWarning(false)
  }

  function clearCustomArea() {
    setIsCustomArea(false)
    set('area', '')
    set('custom_area', '')
  }

  const resolvedArea = isCustomArea ? form.custom_area.trim() : form.area

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const { mosque_name, venue_type, address, submitter_name, submitter_contact } = form
    if (!mosque_name || !resolvedArea || !venue_type || !address || !submitter_name || !submitter_contact) {
      show('Please fill in all required fields.', 'error')
      return
    }
    if (!timings.length) {
      show('Add at least one prayer time.', 'error')
      return
    }
    setLoading(true)
    try {
      const res  = await fetch('/api/submissions', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, area: resolvedArea, timings }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setRefId(json.submission.id)
      setSubmitted(true)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (err: unknown) {
      show(err instanceof Error ? err.message : 'Submission failed', 'error')
    } finally {
      setLoading(false)
    }
  }

  function resetForm() {
    setSubmitted(false)
    setIsCustomArea(false)
    setTimings(['07:00'])
    setDuplicates([])
    setShowDupWarning(false)
    setDupDismissed(false)
    setForm({
      mosque_name: '', area: '', custom_area: '', venue_type: '',
      address: '', maps_url: '', notes: '',
      submitter_name: '', submitter_contact: '',
    })
  }

  // ── LOADING ──
  if (checkingLock) {
    return (
      <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center animate-pulse text-gray-400">
        Loading…
      </div>
    )
  }

  // ── LOCKED ──
  if (locked) {
    return (
      <div className="bg-green-800 border border-green-700 rounded-2xl p-10 text-center">
        <Lock className="mx-auto mb-4 text-gold" size={40} />
        <h2 className="font-serif text-2xl text-white mb-3">Submissions Closed</h2>
        <p className="text-white/70 text-sm leading-relaxed max-w-md mx-auto">
          Data has been locked before Eid. All verified timings are now published.
        </p>
        <a href="/" className="inline-block mt-6 bg-gold text-green-800 font-semibold px-6 py-2.5 rounded-xl hover:bg-gold-light transition-colors">
          View Listings →
        </a>
      </div>
    )
  }

  // ── THANK YOU ──
  if (submitted) {
    const shareText      = encodeURIComponent(`🕌 I just added my local mosque to EidFinder!\n\nFind verified Eid ul-Fitr prayer timings across Karachi 👇\nhttps://eidnamaztime.live`)
    const coordinatorName = isCustomArea
      ? 'Admin Coordinator'
      : COORDINATORS[resolvedArea] || resolvedArea + ' Coordinator'

    return (
      <div className="space-y-5">
        <div className="relative bg-gradient-to-br from-green-900 via-green-800 to-green-700 rounded-2xl overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-white/5 pointer-events-none" />
          <div className="relative px-6 py-10 text-center">
            <div className="w-20 h-20 bg-gold/20 border-2 border-gold/50 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">🕌</span>
            </div>
            <h2 className="font-serif text-3xl text-white mb-2">JazakAllah Khair!</h2>
            <p className="font-serif text-gold-light text-lg mb-6">جزاک اللہ خیراً</p>
            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4 mb-6 max-w-sm mx-auto text-left space-y-2.5">
              <p className="text-white text-sm leading-relaxed">
                ✨ Your contribution is helping <strong className="text-gold-light">hundreds of Muslims</strong> in{' '}
                <strong className="text-gold-light">{resolvedArea}</strong> find their Eid prayer on time.
              </p>
              <p className="text-white/70 text-sm leading-relaxed">
                This small act is a <strong className="text-gold-light">sadaqah jariyah</strong> — a continuous
                charity that benefits you long after Eid is over. May Allah accept it. 🤲
              </p>
            </div>
            <p className="text-white/60 text-xs mb-1">
              Sent to <strong className="text-white/80">{coordinatorName}</strong> for verification
            </p>
            <p className="text-white/40 text-xs mb-6">Will appear publicly once approved</p>
            <div className="bg-black/20 rounded-xl px-4 py-2 inline-block mb-7">
              <span className="text-white/40 text-xs">Ref: </span>
              <span className="font-mono text-xs text-gold-light font-semibold tracking-wider">
                {refId.slice(0, 8).toUpperCase()}
              </span>
            </div>
            <div className="max-w-xs mx-auto">
              <a
                href={`https://wa.me/?text=${shareText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-[#25D366] text-white font-semibold py-3.5 px-5 rounded-xl hover:bg-[#1ebe5d] transition-all hover:-translate-y-0.5 text-sm w-full"
              >
                <span className="text-base">📲</span>
                Share EidFinder — Help More People
              </a>
            </div>
          </div>
        </div>
        <SupportButton />
        <button
          onClick={resetForm}
          className="w-full border-2 border-dashed border-gray-200 text-gray-400 text-sm py-3.5 rounded-xl hover:border-green-700/40 hover:text-green-700 transition-all"
        >
          + Submit another mosque or Eidgah
        </button>
      </div>
    )
  }

  // ── FORM ──
  return (
    <>
      <ToastContainer />
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* DUPLICATE WARNING — shown instead of form */}
        {showDupWarning && duplicates.length > 0 && (
          <DuplicateWarning
            duplicates={duplicates}
            onDismiss={() => {
              setShowDupWarning(false)
              setDupDismissed(true)
              window.location.href = '/'
            }}
            onProceed={() => {
              setShowDupWarning(false)
              setDupDismissed(true)
            }}
          />
        )}

        {/* MAIN FORM */}
        {!showDupWarning && (
          <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">

            {/* MOSQUE DETAILS */}
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-green-700 mb-4">
                Mosque / Venue Details
              </p>
              <div className="space-y-4">

                <Field label="Mosque or Eidgah Name" required>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Masjid-e-Noor, DHA Phase 6"
                      value={form.mosque_name}
                      onChange={e => set('mosque_name', e.target.value)}
                      className={inputCls}
                    />
                    {dupChecking && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <div className="w-4 h-4 border-2 border-green-700/30 border-t-green-700 rounded-full animate-spin" />
                      </div>
                    )}
                    {!dupChecking && form.mosque_name.length >= 5 && duplicates.length === 0 && dupDismissed && (
                      <div className="absolute right-3 top-1/2 -translate-y-1/2">
                        <CheckCircle size={16} className="text-green-500" />
                      </div>
                    )}
                  </div>
                </Field>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                  {/* AREA — dynamic from API */}
                  <Field label="Area / Neighbourhood" required>
                    {isCustomArea ? (
                      <div className="space-y-2">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Type your area name…"
                            value={form.custom_area}
                            onChange={e => set('custom_area', e.target.value)}
                            className={`${inputCls} flex-1`}
                            autoFocus
                          />
                          <button
                            type="button"
                            onClick={clearCustomArea}
                            title="Back to list"
                            className="flex-shrink-0 w-11 flex items-center justify-center border border-gray-200 rounded-xl text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors"
                          >
                            <X size={16} />
                          </button>
                        </div>
                        <p className="text-[11px] text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 leading-relaxed">
                          ⚠️ New area will go to Admin Coordinator for review.
                          Once a submission from this area is approved, it will
                          automatically appear in the area list for future users.
                        </p>
                      </div>
                    ) : (
                      <select
                        value={form.area}
                        onChange={e => handleAreaChange(e.target.value)}
                        className={inputCls}
                        disabled={areasLoading}
                      >
                        <option value="">
                          {areasLoading ? 'Loading areas…' : 'Select area…'}
                        </option>
                        {areas.map(a => (
                          <option key={a} value={a}>{a}</option>
                        ))}
                        <option disabled>──────────</option>
                        <option value="__other__">+ My area is not listed</option>
                      </select>
                    )}
                  </Field>

                  <Field label="Venue Type" required>
                    <select
                      value={form.venue_type}
                      onChange={e => set('venue_type', e.target.value)}
                      className={inputCls}
                    >
                      <option value="">Select type…</option>
                      <option value="small">Small Mosque</option>
                      <option value="large">Large Mosque</option>
                      <option value="eidgah">Eidgah (Open Ground)</option>
                    </select>
                  </Field>
                </div>

                <Field label="Full Address / Landmark" required>
                  <input
                    type="text"
                    placeholder="e.g. Near Aga Khan Hospital, Saddar"
                    value={form.address}
                    onChange={e => set('address', e.target.value)}
                    className={inputCls}
                  />
                </Field>

                <Field label="Google Maps Link" hint="optional but recommended">
                  <input
                    type="url"
                    placeholder="https://maps.google.com/…"
                    value={form.maps_url}
                    onChange={e => set('maps_url', e.target.value)}
                    className={inputCls}
                  />
                </Field>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* PRAYER TIMINGS */}
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-green-700 mb-4">
                Prayer Timings
              </p>
              <Field label="Jamaat Time(s)" required>
                <div className="space-y-2.5 mb-2">
                  {timings.map((t, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input
                        type="time"
                        value={t}
                        onChange={e => updateTiming(i, e.target.value)}
                        className={`${inputCls} flex-1`}
                      />
                      <span className="text-xs text-gray-400 whitespace-nowrap">
                        {JAMAAT_LABELS[i]} Jamaat
                      </span>
                      {i > 0 && (
                        <button type="button" onClick={() => removeJamaat(i)} className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0">
                          <X size={16} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                {timings.length < 5 && (
                  <button
                    type="button"
                    onClick={addJamaat}
                    className="w-full border-2 border-dashed border-green-700/40 text-green-700 text-sm py-2 rounded-xl hover:bg-green-50 transition-colors flex items-center justify-center gap-1.5"
                  >
                    <Plus size={15} /> Add another Jamaat time
                  </button>
                )}
              </Field>
              <div className="mt-4">
                <Field label="Additional Notes" hint="optional">
                  <textarea
                    rows={3}
                    placeholder="e.g. Parking info, ladies section, special arrangements…"
                    value={form.notes}
                    onChange={e => set('notes', e.target.value)}
                    className={`${inputCls} resize-y`}
                  />
                </Field>
              </div>
            </div>

            <hr className="border-gray-100" />

            {/* YOUR DETAILS */}
            <div>
              <p className="text-[11px] font-bold tracking-widest uppercase text-green-700 mb-4">
                Your Details
              </p>
              {resolvedArea && !isCustomArea && COORDINATORS[resolvedArea] && (
                <div className="bg-green-50 border border-green-200 rounded-xl px-4 py-3 text-sm text-green-800 mb-4 flex items-start gap-2">
                  <span className="flex-shrink-0 mt-0.5">📋</span>
                  <span>
                    Your submission will go to <strong>{COORDINATORS[resolvedArea]}</strong> ({resolvedArea} Coordinator) for verification.
                  </span>
                </div>
              )}
              {isCustomArea && form.custom_area && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 text-sm text-blue-800 mb-4 flex items-start gap-2">
                  <span className="flex-shrink-0 mt-0.5">📋</span>
                  <span>New area submissions go to the <strong>Admin Coordinator</strong> for review.</span>
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Your Name" required>
                  <input
                    type="text"
                    placeholder="Full name"
                    value={form.submitter_name}
                    onChange={e => set('submitter_name', e.target.value)}
                    className={inputCls}
                  />
                </Field>
                <Field label="Contact Number" required>
                  <input
                    type="tel"
                    placeholder="03xx-xxxxxxx"
                    value={form.submitter_contact}
                    onChange={e => set('submitter_contact', e.target.value)}
                    className={inputCls}
                  />
                </Field>
              </div>
            </div>

            <div className="bg-gold-pale border border-yellow-200 rounded-xl px-4 py-3 text-xs text-yellow-800 leading-relaxed">
              📌 All entries require coordinator approval before going live.
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 text-white font-semibold py-3.5 rounded-xl hover:bg-green-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5 shadow-sm"
            >
              {loading ? 'Submitting…' : 'Submit for Coordinator Review →'}
            </button>
          </div>
        )}
      </form>
    </>
  )
}