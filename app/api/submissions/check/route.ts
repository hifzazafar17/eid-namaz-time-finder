// ═══════════════════════════════════════════
// FILE 2 — app/api/submissions/check/route.ts (REPLACE)
// Fixed duplicate detection — word-level matching
// ═══════════════════════════════════════════

import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabase-admin'

// Common generic words that appear in almost every mosque name
// These are IGNORED when comparing — only distinctive words matter
const GENERIC_WORDS = new Set([
  'jamia', 'jama', 'masjid', 'mosque', 'masjide', 'masjid-e',
  'jamia', 'jame', 'jamae', 'al', 'ul', 'e', 'the', 'and',
  'grand', 'central', 'main', 'big', 'new', 'old',
])

function getDistinctiveWords(name: string): string[] {
  return name
    .toLowerCase()
    .replace(/[^\w\s]/g, ' ')   // replace punctuation with space
    .split(/\s+/)
    .filter(w => w.length > 1 && !GENERIC_WORDS.has(w))
}

function isDuplicate(inputName: string, existingName: string): boolean {
  const inputWords    = getDistinctiveWords(inputName)
  const existingWords = getDistinctiveWords(existingName)

  if (inputWords.length === 0 || existingWords.length === 0) return false

  // Count how many distinctive words from input exist in existing
  const matches = inputWords.filter(w =>
    existingWords.some(ew =>
      ew === w ||
      (w.length > 3 && (ew.includes(w) || w.includes(ew)))
    )
  )

  // Need at least 2 matching distinctive words OR 100% match if only 1 distinctive word
  if (inputWords.length === 1) {
    return matches.length === 1 && existingWords.length === 1
  }

  // Require majority of distinctive words to match
  const matchRatio = matches.length / Math.min(inputWords.length, existingWords.length)
  return matchRatio >= 0.6 && matches.length >= 2
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const mosque_name = searchParams.get('mosque_name')?.trim()
  const area        = searchParams.get('area')?.trim()

  // Need at least 5 characters and 1 distinctive word to check
  if (!mosque_name || mosque_name.length < 5) {
    return NextResponse.json({ duplicates: [] })
  }

  const distinctiveWords = getDistinctiveWords(mosque_name)
  if (distinctiveWords.length === 0) {
    return NextResponse.json({ duplicates: [] })
  }

  // Fetch approved submissions — filter by area if provided
  let query = supabaseAdmin
    .from('submissions')
    .select('id, mosque_name, area, address, timings, venue_type, verifier_name')
    .eq('status', 'approved')

  if (area && area !== '__other__') {
    query = query.eq('area', area)
  }

  const { data, error } = await query
  if (error || !data) return NextResponse.json({ duplicates: [] })

  const duplicates = data.filter((sub: { mosque_name: string }) =>
    isDuplicate(mosque_name, sub.mosque_name)
  )

  return NextResponse.json({ duplicates })
}