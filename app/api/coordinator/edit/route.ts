// app/api/coordinator/edit/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

async function validateAdmin(req: Request) {
  const token = req.headers.get('x-coordinator-token')
  if (!token) return null
  const { data } = await supabaseAdmin
    .from('coordinator_sessions')
    .select('*')
    .eq('token', token)
    .eq('is_admin', true)
    .gt('expires_at', new Date().toISOString())
    .single()
  return data
}

// PUT — update a submission (admin only)
export async function PUT(req: Request) {
  const session = await validateAdmin(req)
  if (!session) {
    return NextResponse.json({ error: 'Admin only' }, { status: 403 })
  }

  const body = await req.json()
  const { id, mosque_name, area, address, venue_type,
          timings, maps_url, notes } = body

  if (!id) {
    return NextResponse.json({ error: 'id required' }, { status: 400 })
  }

  const { data, error } = await supabaseAdmin
    .from('submissions')
    .update({
      mosque_name:  mosque_name?.trim(),
      area,
      address:      address?.trim(),
      venue_type,
      timings,
      maps_url:     maps_url?.trim() || null,
      notes:        notes?.trim()    || null,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ submission: data })
}

// DELETE — remove a submission permanently (admin only)
export async function DELETE(req: Request) {
  const session = await validateAdmin(req)
  if (!session) {
    return NextResponse.json({ error: 'Admin only' }, { status: 403 })
  }

  const { id } = await req.json()
  if (!id) {
    return NextResponse.json({ error: 'id required' }, { status: 400 })
  }

  // Also delete related reports
  await supabaseAdmin
    .from('reports')
    .delete()
    .eq('submission_id', id)

  const { error } = await supabaseAdmin
    .from('submissions')
    .delete()
    .eq('id', id)

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}