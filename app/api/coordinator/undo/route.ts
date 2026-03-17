// app/api/coordinator/undo/route.ts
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

  const { submission_id } = await req.json()
  if (!submission_id) {
    return NextResponse.json({ error: 'submission_id required' }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from('submissions')
    .update({
      status:        'pending',
      verifier_name: null,
      reject_reason: null,
      reviewed_at:   null,
    })
    .eq('id', submission_id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ submission: data })
}