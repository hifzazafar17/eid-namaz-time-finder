// app/api/coordinator/reject/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

async function validateSession(req: Request) {
  const token = req.headers.get('x-coordinator-token')
  if (!token) return null
  const { data: session } = await supabaseAdmin
    .from('coordinator_sessions')
    .select('*')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()
  return session
}

export async function POST(req: Request) {
  const session = await validateSession(req)
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { submission_id, reason } = await req.json()
  if (!submission_id) {
    return NextResponse.json({ error: 'submission_id required' }, { status: 400 })
  }

  if (!session.is_admin) {
    const { data: sub } = await supabaseAdmin
      .from('submissions')
      .select('area')
      .eq('id', submission_id)
      .single()
    if (sub?.area !== session.area) {
      return NextResponse.json({ error: 'Not your area' }, { status: 403 })
    }
  }

  const { data, error } = await supabaseAdmin
    .from('submissions')
    .update({
      status:        'rejected',
      reject_reason: reason?.trim() || null,
      reviewed_at:   new Date().toISOString(),
    })
    .eq('id', submission_id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ submission: data })
}