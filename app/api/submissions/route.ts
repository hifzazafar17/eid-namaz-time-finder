// app/api/submissions/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function GET() {
  const { data, error } = await supabaseAdmin
    .from('submissions')
    .select('*')
    .eq('status', 'approved')
    .order('area', { ascending: true })
    .order('submitted_at', { ascending: false })

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ listings: data })
}

export async function POST(req: Request) {
  // ── Check lock status first ──
  const { data: setting } = await supabaseAdmin
    .from('settings')
    .select('value')
    .eq('key', 'submissions_locked')
    .single()

  if (setting?.value === 'true') {
    return NextResponse.json(
      { error: 'Submissions are currently closed. Data is locked before Eid.' },
      { status: 423 }
    )
  }

  const body = await req.json()
  const {
    mosque_name, area, address, venue_type, timings,
    maps_url, notes, submitter_name, submitter_contact,
  } = body

  if (!mosque_name || !area || !address || !venue_type || !timings?.length || !submitter_name || !submitter_contact) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from('submissions')
    .insert({
      mosque_name:       mosque_name.trim(),
      area,
      address:           address.trim(),
      venue_type,
      timings,
      maps_url:          maps_url?.trim() || null,
      notes:             notes?.trim() || null,
      submitter_name:    submitter_name.trim(),
      submitter_contact: submitter_contact.trim(),
      status:            'pending',
    })
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ submission: data }, { status: 201 })
}