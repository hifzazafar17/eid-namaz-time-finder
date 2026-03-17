// app/api/coordinator/reports/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

async function validateSession(req: Request) {
  const token = req.headers.get('x-coordinator-token')
  if (!token) return null
  const { data } = await supabaseAdmin
    .from('coordinator_sessions')
    .select('*')
    .eq('token', token)
    .gt('expires_at', new Date().toISOString())
    .single()
  return data
}

// GET — fetch reports for coordinator's area (admin sees all)
export async function GET(req: Request) {
  const session = await validateSession(req)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  let submissionQuery = supabaseAdmin
    .from('submissions')
    .select('id')

  if (!session.is_admin) {
    submissionQuery = submissionQuery.eq('area', session.area)
  }

  const { data: submissions } = await submissionQuery

  if (!submissions?.length) return NextResponse.json({ reports: [] })

  const submissionIds = submissions.map((s: { id: string }) => s.id)

  const { data: reports, error } = await supabaseAdmin
    .from('reports')
    .select(`*, submission:submissions(mosque_name, area)`)
    .in('submission_id', submissionIds)
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ reports })
}

// POST — mark a report as resolved
export async function POST(req: Request) {
  const session = await validateSession(req)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { report_id } = await req.json()
  if (!report_id) return NextResponse.json({ error: 'report_id required' }, { status: 400 })

  const { data, error } = await supabaseAdmin
    .from('reports')
    .update({ resolved: true })
    .eq('id', report_id)
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ report: data })
}