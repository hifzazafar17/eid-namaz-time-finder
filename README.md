# 🕌 EidFinder — Eid Namaz Timings Karachi

> **Digital Khidmah** — A community-driven platform for finding verified Eid ul-Fitr prayer timings across all areas of Karachi. Built in one day. Shipped for the Ummah.

[![Live](https://img.shields.io/badge/Live-eidnamaztime.live-brightgreen?style=for-the-badge)](https://eidnamaztime.live)
[![Built With](https://img.shields.io/badge/Built%20With-Next.js%2016-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Database](https://img.shields.io/badge/Database-Supabase-3ecf8e?style=for-the-badge&logo=supabase)](https://supabase.com)
[![Language](https://img.shields.io/badge/Language-TypeScript-3178c6?style=for-the-badge&logo=typescript)](https://typescriptlang.org)
[![Styling](https://img.shields.io/badge/Styling-Tailwind%20v4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com)

---

## ع

The Arabic letter **ع** (Ayn) is the logo of EidFinder — the first letter of **عید** (Eid).  
It appears as a gold circle in the top-left corner of every page.

---

## The Story

My brother **Muhammad Maaz** came to me and said:

> *"Every Eid people struggle to find where the nearest prayer is. Someone should build a platform for this."*

I said: *"Okay. Watch me build it today."*

And here it is — designed, built, and shipped in one day. 🚀

**How we actually collected the data:**

There are no formal coordinators yet. Right now it is just the two of us.

- **Hifza** built the entire platform — design, code, database, deployment
- **Maaz** did all the ground work — posted on WhatsApp, Instagram, and family groups asking *"What time is Eid namaz at your nearest masjid?"*, collected every response, contacted mosques directly to confirm timings, and entered every single listing himself through the platform

This is how EidFinder went from zero to 46+ verified listings across 16 areas of Karachi in just a few days — no budget, no team, just two siblings and a mission to make Eid easier for their city.

We are looking for area volunteers to help scale this. If you want to help as a coordinator for your neighbourhood, reach out.

---

## The Problem

Every Eid in Karachi — thousands of Muslims struggle to find accurate prayer timings. Information spreads through scattered WhatsApp forwards, last-minute phone calls, and word of mouth. Newcomers, travellers, students away from home, and busy families often miss the prayer or arrive at the wrong time.

## The Solution

A centralized, trustworthy platform where community members submit prayer timings and every entry is manually verified before going live. Every listing shows jamaat times, venue type (mosque or open Eidgah), and a direct link to Google Maps.

---

## Live Platform

**[eidnamaztime.live](https://eidnamaztime.live)**

---

## Features

### Finding a Prayer

| Feature | Description |
|---|---|
| **Search** | Find by mosque name or area |
| **Time Filter** | Tap a jamaat time chip to see all mosques with that exact time. Each chip shows the count of mosques before tapping. Multi-select supported |
| **Area Filter** | Horizontally scrollable pill row. Dynamic — new areas appear automatically as submissions from that area are approved |
| **Near Me** | Uses browser geolocation to sort listings by proximity. Distance badge shown on each card |
| **Urdu / English** | Full bilingual support with RTL layout and Noto Nastaliq Urdu font |
| **WhatsApp Share** | Share any listing in one tap. Message includes name, area, address, and all jamaat times |
| **Report** | Flag incorrect info inline from any card |
| **PWA** | Installable as a home screen app on mobile |

### Submitting a Mosque

| Feature | Description |
|---|---|
| **Live duplicate check** | Detects existing listings as you type using word-level matching. Ignores generic words like "Jamia" and "Masjid" — matches on the distinctive name only. Shows the existing verified entry before you submit |
| **Dynamic area list** | Dropdown auto-populates from approved submissions. A new area added by one user becomes available for all future users once approved |
| **Custom area** | Type any area not in the list. Routes to admin. Appears in the dropdown automatically once approved |
| **Multiple jamaats** | Up to 5 jamaat times per mosque |

### Admin Dashboard

| Feature | Description |
|---|---|
| **Approve / Reject / Undo** | Full review workflow with coordinator routing |
| **Edit any listing** | Update name, address, timings, maps link, notes |
| **Delete** | Two-step confirmation to prevent accidents |
| **Reports queue** | Dedicated tab showing all user-reported issues with resolve button |
| **Pending badge** | Live count on nav button, refreshes every 60 seconds |
| **Data lock** | Toggle to freeze all submissions before Eid |

---

## How the Data Gets Collected

No scraping. No paid data. Everything is done by hand.

```
Maaz posts in family and neighbourhood WhatsApp groups
              ↓
"What time is Eid namaz at your nearest masjid?"
              ↓
People reply with mosque names and times
              ↓
Maaz contacts the mosque directly to confirm
              ↓
Submits through the platform
              ↓
Admin reviews and approves
              ↓
Listing goes live on the public site
```

This is community-powered verification. The same way Karachi has always worked — through people helping people.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL) |
| Auth | Custom token-based coordinator sessions |
| Fonts | Outfit (English) + Noto Nastaliq Urdu |
| Deployment | Vercel |
| Domain | eidnamaztime.live |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Supabase account (free tier)
- Vercel account (free tier)

### 1. Clone

```bash
git clone https://github.com/hifzazafar17/eid-finder.git
cd eid-finder
npm install
```

### 2. Supabase

Create a project at [supabase.com](https://supabase.com) then run `docs/schema.sql` in the SQL Editor.

### 3. Environment variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Support config

Open `lib/support.ts` and add your JazzCash/EasyPaisa number.

### 5. Run

```bash
npm run dev
```

### 6. PWA icons (first time only)

```bash
npm install canvas --save-dev
node scripts/generate-icons.mjs
```

---

## Project Structure

```
eid-finder/
├── app/
│   ├── api/
│   │   ├── areas/                    # Dynamic area list from submissions
│   │   ├── submissions/
│   │   │   ├── route.ts              # Public listings + new submissions
│   │   │   └── check/route.ts        # Live duplicate detection
│   │   ├── reports/                  # User-submitted reports
│   │   ├── settings/                 # Data lock toggle
│   │   └── coordinator/
│   │       ├── login/
│   │       ├── queue/
│   │       ├── approve/
│   │       ├── reject/
│   │       ├── undo/
│   │       ├── edit/                 # Admin edit + delete
│   │       ├── reports/              # Reports queue
│   │       └── pending-count/        # Live badge count
│   ├── dashboard/
│   ├── submit/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── manifest.ts
│   └── opengraph-image.tsx
├── components/
│   ├── dashboard/
│   │   ├── DashStats.tsx
│   │   ├── EditListingModal.tsx
│   │   ├── LoginForm.tsx
│   │   ├── ReportsQueue.tsx
│   │   └── SubmissionCard.tsx
│   ├── ui/
│   │   ├── LangToggle.tsx
│   │   └── Toast.tsx
│   ├── AreaFilter.tsx
│   ├── FooterInner.tsx
│   ├── ListingCard.tsx
│   ├── Navbar.tsx
│   ├── SubmitForm.tsx
│   ├── SupportModal.tsx
│   └── TimeFilter.tsx
├── lib/
│   ├── LanguageContext.tsx
│   ├── supabase.ts
│   ├── supabase-admin.ts
│   ├── support.ts
│   ├── translations.ts
│   └── types.ts
├── public/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── favicon.ico
├── scripts/
│   └── generate-icons.mjs
└── docs/
    └── schema.sql
```

---

## Roadmap

- [ ] Area volunteer system — onboard coordinators per neighbourhood
- [ ] Multi-city — Lahore, Islamabad
- [ ] Supabase Realtime — listings update without refresh
- [ ] Coordinator WhatsApp notifications on new submissions
- [ ] Eid al-Adha mode
- [ ] Admin analytics — coverage gaps by area
- [ ] bcrypt password hashing for coordinator accounts

---

## Support the Project

EidFinder is completely free and will always remain free.

If it helped you find your Eid prayer, consider a small **Sadaqah Jariyah** to keep it running and help expand to more cities.

Tap **"Support this project"** in the footer — JazzCash and EasyPaisa are available directly. No account needed.

---

## The People Behind It

**Hifza Zafar** — built the platform. Agentic AI Engineer and solopreneur, Karachi. Building in public.

**Muhammad Maaz** — the idea and all the data. Spent days reaching out across WhatsApp groups, family networks, and Instagram to collect and verify every single mosque timing on this platform. EidFinder works because of his effort.

> *"He said someone should build this. I said okay, watch me."*

---

## Connect

- 𝕏 [@HifBuildAIAgent](https://x.com/HifBuildAIAgent)

- LinkedIn [Hifza Zafar](https://linkedin.com/in/hifzazafar)

---

## License

MIT — free to fork and adapt for other cities and communities.

---

> *Small in technical complexity. Deeply meaningful in impact.*
>
> *Digital Khidmah — built for the Ummah, by the Ummah.* 🕌
