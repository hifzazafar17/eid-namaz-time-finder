// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'

const siteUrl = 'https://eid-namaz-time-finder.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:  'EidFinder — Eid Namaz Timings Karachi',
    template: '%s | EidFinder',
  },
  description: 'Find verified Eid ul-Fitr 1447 prayer timings for mosques and Eidgah grounds across all areas of Karachi. Community-verified by area coordinators.',
  keywords: ['Eid Namaz', 'Eid prayer timing', 'Eid ul Fitr Karachi', 'mosque timings Karachi', 'Eidgah Karachi', '2026 Eid prayer'],
  authors:  [{ name: 'EidFinder' }],
  creator:  'EidFinder',

  openGraph: {
    type:        'website',
    locale:      'en_PK',
    url:          siteUrl,
    siteName:    'EidFinder',
    title:       'EidFinder — Eid Namaz Timings Karachi',
    description: 'Find verified Eid ul-Fitr prayer timings for mosques & Eidgah grounds across Karachi.',
    images: [{
      url:    '/opengraph-image',
      width:  1200,
      height: 630,
      alt:    'EidFinder — Karachi Eid Namaz Timings',
    }],
  },

  twitter: {
    card:        'summary_large_image',
    title:       'EidFinder — Eid Namaz Timings Karachi',
    description: 'Find verified Eid prayer timings across Karachi — mosques & Eidgah grounds.',
    images:      ['/opengraph-image'],
  },

  manifest: '/manifest.webmanifest',

  appleWebApp: {
    capable:    true,
    title:      'EidFinder',
    statusBarStyle: 'black-translucent',
  },

  icons: {
    icon:    [{ url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple:   [{ url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
}

export const viewport: Viewport = {
  themeColor:    '#0d3321',
  width:         'device-width',
  initialScale:  1,
  maximumScale:  1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="geo-bg min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <footer className="bg-green-800 text-white/60 text-center py-8 px-4 text-sm leading-7">
          <p className="font-serif text-gold-light text-base mb-1">EidFinder — Karachi</p>
          <p>Community-verified Eid Namaz timings · <em>Digital Khidmah</em></p>
          <p className="mt-2 text-xs text-white/30">
            Eid ul-Fitr 1447 · Expected 20–21 March 2026
          </p>
        </footer>
      </body>
    </html>
  )
}