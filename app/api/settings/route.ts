// app/api/settings/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

// GET /api/settings — public, returns lock status
export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('settings')
    .select('value')
    .eq('key', 'submissions_locked')
    .single()

  if (error) {
    return NextResponse.json({ locked: false })
  }

  return NextResponse.json({ locked: data.value === 'true' })
}

// POST /api/settings — coordinator only, toggles lock
export async function POST(req: Request) {
  const token = req.headers.get('x-coordinator-token')
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  // Validate session and check is_admin
  const { data: session } = await supabaseAdmin
    .from('coordinator_sessions')
    .select('*')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (!session?.is_admin) {
    return NextResponse.json({ error: 'Admin only' }, { status: 403 })
  }

  const { locked } = await req.json()

  const { error } = await supabaseAdmin
    .from('settings')
    .update({ value: locked ? 'true' : 'false' })
    .eq('key', 'submissions_locked')

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ locked })
}