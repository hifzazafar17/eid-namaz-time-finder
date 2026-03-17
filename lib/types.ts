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