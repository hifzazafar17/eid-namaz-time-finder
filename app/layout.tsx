// app/layout.tsx
import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'
import { LanguageProvider } from '@/lib/LanguageContext'

const siteUrl = 'https://eid-namaz-time-finder.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:  'EidFinder — Eid Namaz Timings Karachi | عید نماز اوقات کراچی',
    template: '%s | EidFinder',
  },
  description: 'Find verified Eid ul-Fitr 1447 prayer timings for mosques and Eidgah grounds across Karachi. Community-verified by area coordinators. | کراچی کی تمام مساجد اور عیدگاہوں کے تصدیق شدہ اوقات',
  keywords: ['Eid Namaz', 'Eid prayer timing', 'Eid ul Fitr Karachi', 'mosque timings Karachi', 'Eidgah Karachi', 'عید نماز', 'مسجد اوقات کراچی'],
  authors:  [{ name: 'EidFinder' }],
  openGraph: {
    type:        'website',
    locale:      'en_PK',
    url:          siteUrl,
    siteName:    'EidFinder',
    title:       'EidFinder — Eid Namaz Timings Karachi',
    description: 'Find verified Eid ul-Fitr prayer timings for mosques & Eidgah grounds across Karachi.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'EidFinder Karachi' }],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'EidFinder — Eid Namaz Timings Karachi',
    description: 'Verified Eid prayer timings across Karachi.',
    images:      ['/opengraph-image'],
  },
  manifest: '/manifest.webmanifest',
  appleWebApp: { capable: true, title: 'EidFinder', statusBarStyle: 'black-translucent' },
  icons: {
    icon:     [{ url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    apple:    [{ url: '/icon-192.png', sizes: '192x192', type: 'image/png' }],
    shortcut: '/favicon.ico',
  },
}

export const viewport: Viewport = {
  themeColor:   '#0d3321',
  width:        'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="geo-bg min-h-screen flex flex-col">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <FooterInner />
        </LanguageProvider>
      </body>
    </html>
  )
}

// Footer needs useLang so it must be a client component
import { FooterInner } from '@/components/FooterInner'