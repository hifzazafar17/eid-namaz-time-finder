// app/api/coordinator/pending-count/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function GET(req: Request) {
  const token = req.headers.get('x-coordinator-token')
  if (!token) return NextResponse.json({ count: 0 })

  const { data: session } = await supabaseAdmin
    .from('coordinator_sessions')
    .select('area, is_admin')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()

  if (!session) return NextResponse.json({ count: 0 })

  let query = supabaseAdmin
    .from('submissions')
    .select('id', { count: 'exact', head: true })
    .eq('status', 'pending')

  if (!session.is_admin) {
    query = query.eq('area', session.area)
  }

  const { count } = await query

  return NextResponse.json({ count: count || 0 })
}