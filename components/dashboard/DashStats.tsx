// components/dashboard/DashStats.tsx
'use client'

import { useState, useEffect } from 'react'
import { Lock, Unlock } from 'lucide-react'

interface Props {
  pending:  number
  approved: number
  rejected: number
  isAdmin:  boolean
  token:    string
  onToast:  (msg: string, type?: 'success' | 'error' | 'info') => void
}

export function DashStats({ pending, approved, rejected, isAdmin, token, onToast }: Props) {
  const [locked, setLocked]   = useState(false)
  const [toggling, setToggling] = useState(false)

  useEffect(() => {
    fetch('/api/settings')
      .then(r => r.json())
      .then(d => setLocked(d.locked))
  }, [])

  async function toggleLock() {
    setToggling(true)
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-coordinator-token': token,
        },
        body: JSON.stringify({ locked: !locked }),
      })
      const json = await res.json()
      if (!res.ok) throw new Error(json.error)
      setLocked(json.locked)
      onToast(json.locked ? '🔒 Submissions locked.' : '🔓 Submissions reopened.', 'info')
    } catch (e: unknown) {
      onToast(e instanceof Error ? e.message : 'Failed', 'error')
    } finally {
      setToggling(false)
    }
  }

  return (
    <div className="space-y-4 mb-8">
      {/* KPI strip */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Pending Review', value: pending,  color: 'text-yellow-600' },
          { label: 'Approved',       value: approved, color: 'text-green-700'  },
          { label: 'Rejected',       value: rejected, color: 'text-red-600'    },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white border border-gray-200 rounded-xl p-4 text-center">
            <div className={`font-serif text-3xl font-bold ${kpi.color}`}>{kpi.value}</div>
            <div className="text-xs text-gray-400 mt-1">{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Admin-only data lock */}
      {isAdmin && (
        <div className={`flex items-center justify-between px-5 py-4 rounded-xl border ${
          locked
            ? 'bg-red-50 border-red-200'
            : 'bg-green-50 border-green-200'
        }`}>
          <div className="flex items-center gap-3">
            {locked
              ? <Lock size={20} className="text-red-600" />
              : <Unlock size={20} className="text-green-700" />
            }
            <div>
              <p className={`text-sm font-semibold ${locked ? 'text-red-700' : 'text-green-800'}`}>
                Submissions are {locked ? 'LOCKED' : 'OPEN'}
              </p>
              <p className="text-xs text-gray-500">
                {locked
                  ? 'No new entries can be submitted. Toggle to reopen.'
                  : 'Lock this 48 hours before Eid to freeze data.'}
              </p>
            </div>
          </div>
          <button
            onClick={toggleLock}
            disabled={toggling}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all disabled:opacity-50 ${
              locked
                ? 'bg-green-700 text-white hover:bg-green-800'
                : 'bg-red-600 text-white hover:bg-red-700'
            }`}
          >
            {toggling ? '…' : locked ? '🔓 Unlock' : '🔒 Lock Now'}
          </button>
        </div>
      )}
    </div>
  )
}