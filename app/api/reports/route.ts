// app/api/reports/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function POST(req: Request) {
  const { submission_id, issue_type, detail, reporter_contact } = await req.json()

  if (!issue_type) {
    return NextResponse.json({ error: 'issue_type required' }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from('reports')
    .insert({
      submission_id:    submission_id || null,
      issue_type,
      detail:           detail?.trim() || null,
      reporter_contact: reporter_contact?.trim() || null,
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ report: data }, { status: 201 })
}