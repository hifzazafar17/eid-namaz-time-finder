// app/api/coordinator/queue/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

async function validateSession(req: Request) {
  const token = req.headers.get('x-coordinator-token')
  if (!token) return null

  const { data: session, error } = await supabaseAdmin
    .from('coordinator_sessions')
    .select('*')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (error || !session) return null
  return session
}

export async function GET(req: Request) {
  const session = await validateSession(req)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { searchParams } = new URL(req.url)
  const status = searchParams.get('status') || 'pending'

  let query = supabaseAdmin
    .from('submissions')
    .select('*')
    .eq('status', status)
    .order('submitted_at', { ascending: false })

  // Area coordinators only see their area; admin sees all
  if (!session.is_admin) {
    query = query.eq('area', session.area)
  }

  const { data, error } = await query

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ submissions: data })
}