// components/dashboard/ReportsQueue.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import { CheckCircle, AlertTriangle } from 'lucide-react'

interface Report {
  id: string
  issue_type: string
  detail: string | null
  reporter_contact: string | null
  resolved: boolean
  created_at: string
  submission: { mosque_name: string; area: string } | null
}

interface Props {
  token:   string
  onToast: (msg: string, type?: 'success' | 'error' | 'info') => void
}

export function ReportsQueue({ token, onToast }: Props) {
  const [reports, setReports]           = useState<Report[]>([])
  const [loading, setLoading]           = useState(true)
  const [showResolved, setShowResolved] = useState(false)

  const fetchReports = useCallback(async () => {
    setLoading(true)
    try {
      const res  = await fetch('/api/coordinator/reports', {
        headers: { 'x-coordinator-token': token },
      })
      const json = await res.json()
      setReports(json.reports || [])
    } catch {
      onToast('Failed to load reports.', 'error')
    } finally {
      setLoading(false)
    }
  }, [token, onToast])

  useEffect(() => { fetchReports() }, [fetchReports])

  async function resolve(id: string) {
    try {
      const res = await fetch('/api/coordinator/reports', {
        method:  'POST',
        headers: {
          'Content-Type':          'application/json',
          'x-coordinator-token':   token,
        },
        body: JSON.stringify({ report_id: id }),
      })
      if (!res.ok) throw new Error()
      onToast('✓ Report marked as resolved.')
      fetchReports()
    } catch {
      onToast('Failed to resolve report.', 'error')
    }
  }

  const visible    = reports.filter(r => showResolved ? true : !r.resolved)
  const openCount  = reports.filter(r => !r.resolved).length

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle size={18} className="text-amber-500" />
          <h3 className="font-semibold text-gray-800">
            Reports Queue
            {openCount > 0 && (
              <span className="ml-2 bg-red-100 text-red-600 text-xs font-bold px-2 py-0.5 rounded-full">
                {openCount} open
              </span>
            )}
          </h3>
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-500 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={showResolved}
            onChange={e => setShowResolved(e.target.checked)}
            className="rounded"
          />
          Show resolved
        </label>
      </div>

      {/* Loading */}
      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl h-20 animate-pulse" />
          ))}
        </div>
      )}

      {/* Empty */}
      {!loading && visible.length === 0 && (
        <div className="text-center py-12 text-gray-400">
          <CheckCircle size={36} className="mx-auto mb-3 text-green-300" />
          <p className="text-sm">No open reports — all clear!</p>
        </div>
      )}

      {/* Report cards */}
      {!loading && visible.map(r => (
        <div
          key={r.id}
          className={`bg-white border rounded-xl p-4 mb-3 transition-opacity ${
            r.resolved
              ? 'border-gray-100 opacity-60'
              : 'border-amber-200 border-l-4 border-l-amber-400'
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              {r.submission && (
                <p className="font-semibold text-green-800 text-sm mb-1">
                  {r.submission.mosque_name}
                  <span className="text-gray-400 font-normal ml-1.5 text-xs">
                    · {r.submission.area}
                  </span>
                </p>
              )}
              <p className="text-sm text-gray-700 mb-1">
                <span className="font-medium">Issue:</span> {r.issue_type}
              </p>
              {r.detail && (
                <p className="text-xs text-gray-500 mb-1">
                  <span className="font-medium">Detail:</span> {r.detail}
                </p>
              )}
              {r.reporter_contact && (
                <p className="text-xs text-gray-400">
                  <span className="font-medium">Contact:</span> {r.reporter_contact}
                </p>
              )}
              <p className="text-[11px] text-gray-300 mt-1.5">
                {new Date(r.created_at).toLocaleString('en-PK', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </p>
            </div>

            {!r.resolved ? (
              <button
                onClick={() => resolve(r.id)}
                className="flex-shrink-0 flex items-center gap-1.5 bg-green-700 text-white text-xs font-medium px-3 py-2 rounded-lg hover:bg-green-800 transition-colors"
              >
                <CheckCircle size={13} /> Resolve
              </button>
            ) : (
              <span className="flex-shrink-0 flex items-center gap-1 text-[11px] text-green-600 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
                ✓ Resolved
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}