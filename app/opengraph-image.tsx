// app/opengraph-image.tsx
import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt     = 'EidFinder — Find Eid Namaz timings in Karachi'
export const size    = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #091f14 0%, #0d3321 50%, #1a5c3a 100%)',
          position: 'relative',
          fontFamily: 'serif',
        }}
      >
        {/* Decorative circles */}
        <div style={{
          position: 'absolute', top: -80, right: -80,
          width: 400, height: 400, borderRadius: '50%',
          border: '2px solid rgba(201,168,76,0.15)',
        }} />
        <div style={{
          position: 'absolute', top: -40, right: -40,
          width: 300, height: 300, borderRadius: '50%',
          border: '1px solid rgba(201,168,76,0.1)',
        }} />
        <div style={{
          position: 'absolute', bottom: -60, left: -60,
          width: 350, height: 350, borderRadius: '50%',
          border: '2px solid rgba(201,168,76,0.1)',
        }} />

        {/* Logo circle */}
        <div style={{
          width: 90, height: 90, borderRadius: '50%',
          background: '#c9a84c',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 44, color: '#0d3321', fontWeight: 700,
          marginBottom: 28,
          boxShadow: '0 0 40px rgba(201,168,76,0.4)',
        }}>
          ع
        </div>

        {/* Brand */}
        <div style={{ fontSize: 52, color: 'white', fontWeight: 700, marginBottom: 16, letterSpacing: '-0.02em' }}>
          Eid<span style={{ color: '#e8c97e' }}>Finder</span>
        </div>

        {/* Tagline */}
        <div style={{ fontSize: 26, color: 'rgba(255,255,255,0.75)', marginBottom: 36, textAlign: 'center', maxWidth: 700 }}>
          Find verified Eid ul-Fitr prayer timings<br />
          across Karachi — community powered
        </div>

        {/* Badges */}
        <div style={{ display: 'flex', gap: 16 }}>
          {['🕌 Mosques', '⛺ Eidgah Grounds', '✅ Coordinator Verified', '🗺️ All Karachi Areas'].map(b => (
            <div key={b} style={{
              background: 'rgba(201,168,76,0.15)',
              border: '1px solid rgba(201,168,76,0.35)',
              borderRadius: 30, padding: '8px 18px',
              color: '#e8c97e', fontSize: 16, fontFamily: 'sans-serif',
            }}>
              {b}
            </div>
          ))}
        </div>

        {/* URL */}
        <div style={{ position: 'absolute', bottom: 32, color: 'rgba(255,255,255,0.35)', fontSize: 18, fontFamily: 'sans-serif' }}>
          eid-namaz-time-finder.vercel.app
        </div>
      </div>
    ),
    { ...size }
  )
}