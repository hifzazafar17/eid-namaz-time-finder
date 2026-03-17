// app/layout.tsx
import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'EidFinder — Karachi Eid Namaz Timings',
  description: 'Find verified Eid prayer timings for mosques and Eidgah grounds across Karachi.',
  keywords: ['Eid Namaz', 'Eid prayer', 'Karachi', 'mosque', 'Eidgah'],
  openGraph: {
    title: 'EidFinder — Karachi Eid Namaz Timings',
    description: 'Find verified Eid ul-Fitr 1447 prayer timings for mosques and Eidgah grounds across Karachi.',
    type: 'website',
  },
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
          <p className="font-serif text-gold-light text-base">EidFinder — Karachi</p>
          <p>A community platform for accurate Eid Namaz timings · <em>Digital Khidmah</em></p>
          <p className="mt-2">
            Built for the Ummah ·{' '}
            <a href="mailto:admin@eidfinder.xyz" className="text-gold-light hover:underline">Contact</a>
          </p>
        </footer>
      </body>
    </html>
  )
}