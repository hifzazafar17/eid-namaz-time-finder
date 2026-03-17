// app/manifest.ts
import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name:             'EidFinder — Karachi',
    short_name:       'EidFinder',
    description:      'Find verified Eid ul-Fitr prayer timings across Karachi',
    start_url:        '/',
    display:          'standalone',
    background_color: '#faf8f3',
    theme_color:      '#0d3321',
    orientation:      'portrait',
    icons: [
      {
        src:     '/icon-192.png',
        sizes:   '192x192',
        type:    'image/png',
        purpose: 'maskable',
      },
      {
        src:     '/icon-512.png',
        sizes:   '512x512',
        type:    'image/png',
        purpose: 'any',
      },
    ],
    categories: ['lifestyle', 'religion'],
    lang: 'en',
  }
}