// components/dashboard/LoginForm.tsx
'use client'

import { useState } from 'react'
import { AREAS } from '@/lib/types'
import { CoordinatorSession } from '@/lib/types'

interface Props {
  onLogin: (session: CoordinatorSession) => void
}

export function LoginForm({ onLogin }: Props) {
  const [area, setArea] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    if (!area || !password) { setError('Please fill in both fields.'); return }
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/coordinator/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ area, password }),
      })
      const json = await res.json()
      if (!res.ok) { setError(json.error || 'Invalid credentials'); return }

      localStorage.setItem('coord_session', JSON.stringify(json.session))
      onLogin(json.session)
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="font-serif text-3xl text-green-800 mb-2">Coordinator Login</h1>
      <p className="text-sm text-gray-500 mb-8">Area coordinators only. Enter your area and coordinator password.</p>

      <form onSubmit={handleLogin} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm space-y-4">
        <h2 className="font-serif text-xl text-green-800">Sign In</h2>
        <p className="text-sm text-gray-500">Use the credentials shared with you by the admin.</p>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Your Area</label>
          <select
            value={area}
            onChange={e => setArea(e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-green-700"
          >
            <option value="">Select your area…</option>
            <option value="admin">⭐ Admin (All Areas)</option>
            {AREAS.map(a => <option key={a}>{a}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Password</label>
          <input
            type="password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            placeholder="Enter coordinator password"
            className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm outline-none focus:border-green-700"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-700 text-white font-semibold py-3 rounded-xl hover:bg-green-800 disabled:opacity-50 transition-all"
        >
          {loading ? 'Signing in…' : 'Login →'}
        </button>

        <p className="text-center text-[11px] text-gray-400 pt-1">
          Contact admin if you have lost your credentials.
        </p>
      </form>
    </div>
  )
}