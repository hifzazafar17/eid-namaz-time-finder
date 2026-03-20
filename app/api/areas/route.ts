// ═══════════════════════════════════════════
// FILE 1 — app/api/areas/route.ts (NEW FILE)
// Returns all areas: hardcoded + from approved submissions
// ═══════════════════════════════════════════

// Create folder: app/api/areas/
// Create file:   app/api/areas/route.ts

import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

// Base areas — always present even if no submissions yet
const BASE_AREAS = [
  'DHA',
  'Gulshan-e-Iqbal',
  'Korangi',
  'North Karachi',
  'Malir',
  'Saddar',
  'Orangi',
  'Clifton',
  'Keamari',
  'PECHS',
  'Gulistan-e-Johar',
  'Landhi',
  'Lyari',
]

export async function GET() {
  // Pull all distinct areas from approved submissions
  const { data } = await supabaseAdmin
    .from('submissions')
    .select('area')
    .eq('status', 'approved')

  // Merge base + dynamic, deduplicate, sort alphabetically
  const dynamic  = (data || []).map((r: { area: string }) => r.area)
  const all      = [...new Set([...BASE_AREAS, ...dynamic])]
  const sorted   = all.sort((a, b) => a.localeCompare(b))

  return NextResponse.json({ areas: sorted })
}