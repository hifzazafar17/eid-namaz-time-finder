// lib/types.ts

export type VenueType = 'small' | 'large' | 'eidgah'
export type SubmissionStatus = 'pending' | 'approved' | 'rejected'

export interface Submission {
  id: string
  mosque_name: string
  area: string
  address: string
  venue_type: VenueType
  timings: string[]
  maps_url?: string | null
  notes?: string | null
  submitter_name: string
  submitter_contact: string
  status: SubmissionStatus
  verifier_name?: string | null
  reject_reason?: string | null
  reviewed_at?: string | null
  submitted_at: string
}

export interface Coordinator {
  id: string
  name: string
  area: string
  contact: string
  is_admin: boolean
}

export interface CoordinatorSession {
  token: string
  coordinator_id: string
  area: string
  is_admin: boolean
  coordinator_name: string
  expires_at: string
}

export interface Report {
  id: string
  submission_id: string | null
  issue_type: string
  detail?: string | null
  reporter_contact?: string | null
  resolved: boolean
  created_at: string
}

// Constants shared across app
export const AREAS = [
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
] as const

export type Area = typeof AREAS[number]

export const VENUE_LABELS: Record<VenueType, string> = {
  small:  'Small Mosque',
  large:  'Large Mosque',
  eidgah: 'Open Eidgah',
}

export const VENUE_ICONS: Record<VenueType, string> = {
  small:  '🕌',
  large:  '🏛️',
  eidgah: '⛺',
}

export const JAMAAT_LABELS = ['1st', '2nd', '3rd', '4th', '5th']

export function fmt12(time: string): string {
  const [h, m] = time.split(':').map(Number)
  const ampm = h >= 12 ? 'PM' : 'AM'
  const h12 = h % 12 || 12
  return `${h12}:${String(m).padStart(2, '0')} ${ampm}`
}

// ── Area coordinates (approximate centre of each area) ──
export const AREA_COORDS: Record<string, { lat: number; lng: number }> = {
  'DHA':              { lat: 24.8138, lng: 67.0300 },
  'Clifton':          { lat: 24.8115, lng: 67.0254 },
  'PECHS':            { lat: 24.8715, lng: 67.0628 },
  'Gulshan-e-Iqbal':  { lat: 24.9269, lng: 67.1114 },
  'Gulistan-e-Johar': { lat: 24.9209, lng: 67.1326 },
  'North Karachi':    { lat: 24.9781, lng: 67.0650 },
  'Korangi':          { lat: 24.8355, lng: 67.1342 },
  'Malir':            { lat: 24.8933, lng: 67.1936 },
  'Landhi':           { lat: 24.8626, lng: 67.1629 },
  'Orangi':           { lat: 24.9418, lng: 66.9936 },
  'Keamari':          { lat: 24.8118, lng: 66.9780 },
  'Saddar':           { lat: 24.8607, lng: 67.0104 },
  'Lyari':            { lat: 24.8530, lng: 66.9906 },
}

// Haversine distance formula
export function distanceKm(
  lat1: number, lng1: number,
  lat2: number, lng2: number
): number {
  const R    = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a    =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
    Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) ** 2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
}