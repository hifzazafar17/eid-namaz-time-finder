// app/dashboard/page.tsx
'use client'

import { useEffect, useState, useCallback } from 'react'
import { CoordinatorSession, Submission } from '@/lib/types'
import { LoginForm }         from '@/components/dashboard/LoginForm'
import { DashStats }         from '@/components/dashboard/DashStats'
import { SubmissionCard }    from '@/components/dashboard/SubmissionCard'
import { ReportsQueue }      from '@/components/dashboard/ReportsQueue'
import { EditListingModal }  from '@/components/dashboard/EditListingModal'
import { useToast }          from '@/components/ui/Toast'

type TabType = 'pending' | 'approved' | 'rejected' | 'reports'

export default function DashboardPage() {
  const [session, setSession]           = useState<CoordinatorSession | null>(null)
  const [tab, setTab]                   = useState<TabType>('pending')
  const [submissions, setSubmissions]   = useState<Submission[]>([])
  const [counts, setCounts]             = useState({ pending: 0, approved: 0, rejected: 0 })
  const [loading, setLoading]           = useState(false)
  const [editTarget, setEditTarget]     = useState<Submission | null>(null)
  const { show, ToastContainer }        = useToast()

  // Restore session from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('coord_session')
    if (!stored) return
    try {
      const s = JSON.parse(stored) as CoordinatorSession
      if (new Date(s.expires_at) > new Date()) setSession(s)
      else localStorage.removeItem('coord_session')
    } catch {
      localStorage.removeItem('coord_session')
    }
  }, [])

  const fetchQueue = useCallback(async (status: TabType) => {
    if (!session || status === 'reports') return
    setLoading(true)
    try {
      const res  = await fetch(`/api/coordinator/queue?status=${status}`, {
        headers: { 'x-coordinator-token': session.token },
      })
      const json = await res.json()
      if (!res.ok) {
        if (res.status === 401) { handleLogout(); return }
        throw new Error(json.error)
      }
      setSubmissions(json.submissions || [])
    } catch {
      show('Failed to load queue.', 'error')
    } finally {
      setLoading(false)
    }
  }, [session])

  const fetchAllCounts = useCallback(async () => {
    if (!session) return
    const statuses = ['pending', 'approved', 'rejected'] as const
    const results  = await Promise.all(
      statuses.map(s =>
        fetch(`/api/coordinator/queue?status=${s}`, {
          headers: { 'x-coordinator-token': session.token },
        }).then(r => r.json())
      )
    )
    setCounts({
      pending:  results[0].submissions?.length || 0,
      approved: results[1].submissions?.length || 0,
      rejected: results[2].submissions?.length || 0,
    })
  }, [session])

  useEffect(() => {
    if (session) {
      fetchQueue(tab)
      fetchAllCounts()
    }
  }, [session, tab])

  function handleLogin(s: CoordinatorSession) { setSession(s) }

  function handleLogout() {
    localStorage.removeItem('coord_session')
    setSession(null)
    setSubmissions([])
  }

  function refresh() {
    fetchQueue(tab)
    fetchAllCounts()
  }

  const TABS: { key: TabType; label: string }[] = [
    { key: 'pending',  label: '⏳ Pending'  },
    { key: 'approved', label: '✓ Approved'  },
    { key: 'rejected', label: '✕ Rejected'  },
    { key: 'reports',  label: '⚑ Reports'   },
  ]

  if (!session) {
    return (
      <div className="px-4 py-12">
        <LoginForm onLogin={handleLogin} />
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <ToastContainer />

      {/* Edit modal — only admin */}
      {session.is_admin && (
        <EditListingModal
          submission={editTarget}
          token={session.token}
          onClose={() => setEditTarget(null)}
          onSaved={refresh}
          onDeleted={refresh}
          onToast={show}
        />
      )}

      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-green-800">
            {session.is_admin
              ? 'Admin Dashboard'
              : `${session.area} Dashboard`}
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Logged in as{' '}
            <strong className="text-gray-600">{session.coordinator_name}</strong>
            {session.is_admin
              ? ' · Viewing all areas'
              : ` · Viewing: ${session.area}`}
          </p>
        </div>
        <button
          onClick={handleLogout}
          className="border border-gray-200 text-gray-500 text-sm px-4 py-2 rounded-xl hover:border-red-300 hover:text-red-500 transition-colors"
        >
          Logout
        </button>
      </div>

      {/* KPIs + data lock */}
      <DashStats
        pending={counts.pending}
        approved={counts.approved}
        rejected={counts.rejected}
        isAdmin={session.is_admin}
        token={session.token}
        onToast={show}
      />

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {TABS.map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              tab === t.key
                ? 'bg-green-700 text-white'
                : 'border border-gray-200 text-gray-500 hover:border-green-700 hover:text-green-700'
            }`}
          >
            {t.label}
            {t.key === 'pending' && counts.pending > 0 && (
              <span className="ml-1.5 bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                {counts.pending}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Admin edit tip */}
      {session.is_admin && tab !== 'reports' && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-2.5 flex items-center gap-2 mb-5 text-sm text-blue-700">
          <span>✏️</span>
          <span>
            As admin you can{' '}
            <strong>edit any listing</strong> — click the{' '}
            <strong>Edit</strong> button on any card to update
            timings, address, or delete permanently.
          </span>
        </div>
      )}

      {/* Content */}
      {tab === 'reports' ? (
        <ReportsQueue token={session.token} onToast={show} />
      ) : loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div
              key={i}
              className="bg-white rounded-2xl h-40 animate-pulse border border-gray-100"
            />
          ))}
        </div>
      ) : submissions.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <div className="text-4xl mb-3">
            {tab === 'pending' ? '🎉' : tab === 'approved' ? '📋' : '🗂️'}
          </div>
          <p>
            No {tab} submissions
            {tab === 'pending' ? ' — all clear!' : '.'}
          </p>
        </div>
      ) : (
        submissions.map(sub => (
          <SubmissionCard
            key={sub.id}
            submission={sub}
            token={session.token}
            isAdmin={session.is_admin}
            onUpdate={refresh}
            showToast={show}
            onEdit={setEditTarget}
          />
        ))
      )}
    </div>
  )
}