// app/api/coordinator/login/route.ts
import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

export async function POST(req: Request) {
  const { area, password } = await req.json()

  if (!area || !password) {
    return NextResponse.json({ error: 'Area and password required' }, { status: 400 })
  }

  // Find coordinator by area
  const { data: coordinator, error } = await supabaseAdmin
    .from('coordinators')
    .select('*')
    .eq('area', area)
    .single()

  if (error || !coordinator) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  // Check password
  // TODO for production: use bcrypt.compare(password, coordinator.password)
  if (coordinator.password !== password) {
    return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
  }

  // Clean up old sessions for this coordinator
  await supabaseAdmin
    .from('coordinator_sessions')
    .delete()
    .eq('coordinator_id', coordinator.id)

  // Create new session
  const { data: session, error: sessionError } = await supabaseAdmin
    .from('coordinator_sessions')
    .insert({
      coordinator_id:   coordinator.id,
      area:             coordinator.area,
      is_admin:         coordinator.is_admin,
      coordinator_name: coordinator.name,
    })
    .select()
    .single()

  if (sessionError) {
    return NextResponse.json({ error: 'Session creation failed' }, { status: 500 })
  }

  return NextResponse.json({ session })
}