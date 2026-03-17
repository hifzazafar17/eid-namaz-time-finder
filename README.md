# 🕌 EidFinder — Eid Namaz Timings Karachi

> **Digital Khidmah** — A community-driven platform for finding verified Eid ul-Fitr prayer timings across all areas of Karachi.

[![Live](https://img.shields.io/badge/Live-eidfinder.pk-green?style=flat-square&logo=vercel)](https://eidfinder.pk)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=flat-square&logo=supabase)](https://supabase.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

---

## The Problem

Every Eid — thousands of Muslims in Karachi struggle to find accurate prayer timings. Information spreads through scattered WhatsApp forwards, last-minute phone calls, and word of mouth. Newcomers, travellers, and busy families often miss the prayer or arrive at the wrong time.

## The Solution

EidFinder is a centralized, trustworthy platform where community volunteers verify and publish Eid prayer timings for mosques and Eidgah grounds across every area of Karachi — in both English and Urdu.

---

## Screenshots

| Home (English) | Home (Urdu) | Coordinator Dashboard |
|---|---|---|
| ![Home EN](public/screenshots/home-en.png) | ![Home UR](public/screenshots/home-ur.png) | ![Dashboard](public/screenshots/dashboard.png) |

---

## Features

### Public
- 🔍 **Search** — find mosques by name, area, or address
- 📍 **Near Me** — sort listings by proximity using browser geolocation
- 🗺️ **Area Filter** — filter by Karachi neighbourhood
- 🌐 **Urdu / English** — full bilingual support with RTL layout
- 📱 **WhatsApp Share** — share any listing with one tap
- ⚑ **Report** — flag incorrect timings directly from a card
- 📲 **PWA** — installable as a home screen app on mobile

### Coordinator Dashboard
- 🔒 **Role-based access** — each coordinator sees only their area
- ✅ **Approve / Reject** — review and publish submissions
- ↩ **Undo** — move any decision back to pending
- ⚑ **Reports Queue** — see and resolve user-reported issues
- 🔴 **Pending Badge** — live count on nav without logging in
- 🔒 **Data Lock** — admin toggle to freeze all submissions before Eid

### Data Flow
```
User submits mosque timing
        ↓
Supabase submissions table (status: pending)
        ↓
Area Coordinator reviews in the dashboard
        ↓
Approved → appears on public listings instantly
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Database | Supabase (PostgreSQL) |
| Auth | Custom token-based coordinator auth |
| Fonts | Outfit (EN) + Noto Nastaliq Urdu |
| Deployment | Vercel |
| Domain | Spaceship → Vercel |

---

## Getting Started

### Prerequisites
- Node.js 18+
- A Supabase account (free tier)
- A Vercel account (free tier)

### 1. Clone the repo

```bash
git clone https://github.com/hifzazafar17/eid-namaz-time-finder.git
cd eid-finder
npm install
```

### 2. Set up Supabase

Create a new project at [supabase.com](https://supabase.com), then run the full SQL schema from [`docs/schema.sql`](docs/schema.sql) in the SQL Editor.

### 3. Environment variables

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 5. Generate PWA icons (first time only)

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
│   │   ├── submissions/          # GET approved listings, POST new submission
│   │   ├── reports/              # POST user report
│   │   ├── settings/             # GET/POST data lock toggle
│   │   └── coordinator/
│   │       ├── login/            # POST coordinator login
│   │       ├── queue/            # GET pending/approved/rejected queue
│   │       ├── approve/          # POST approve submission
│   │       ├── reject/           # POST reject submission
│   │       ├── undo/             # POST undo decision
│   │       ├── reports/          # GET/POST reports queue
│   │       └── pending-count/    # GET live pending count for badge
│   ├── dashboard/                # Coordinator dashboard page
│   ├── submit/                   # Public submission form page
│   ├── layout.tsx
│   ├── page.tsx                  # Public listings home
│   ├── manifest.ts               # PWA manifest
│   └── opengraph-image.tsx       # Auto-generated OG image
├── components/
│   ├── dashboard/
│   │   ├── DashStats.tsx         # KPIs + data lock toggle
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
│   └── SubmitForm.tsx
├── lib/
│   ├── LanguageContext.tsx        # Global EN/UR language state
│   ├── supabase.ts               # Browser client
│   ├── supabase-admin.ts         # Server-only client (service key)
│   ├── translations.ts           # All UI strings in EN + UR
│   └── types.ts                  # Shared TypeScript types + utils
├── public/
│   ├── icon-192.png
│   ├── icon-512.png
│   └── favicon.ico
├── scripts/
│   └── generate-icons.mjs
└── docs/
    └── schema.sql                # Full Supabase schema
```

---

## Coordinator Access

Each area in Karachi has a dedicated coordinator who:
1. Receives submissions for their area
2. Contacts the mosque directly to verify timings
3. Approves or rejects from the dashboard

| Area | Status |
|---|---|
| DHA | ✅ Active |
| Gulshan-e-Iqbal | ✅ Active |
| Korangi | ✅ Active |
| North Karachi | ✅ Active |
| Clifton | ✅ Active |
| PECHS | ✅ Active |
| Orangi | ✅ Active |
| Malir | ✅ Active |
| Saddar | ✅ Active |
| Keamari | ✅ Active |
| Gulistan-e-Johar | ✅ Active |
| Landhi | ✅ Active |
| Lyari | ✅ Active |

---

## Deployment

The app auto-deploys to Vercel on every push to `main`.

```bash
git add .
git commit -m "your message"
git push
```

Vercel picks it up in ~60 seconds.

---

## Roadmap

- [ ] Multi-city support (Lahore, Islamabad)
- [ ] Supabase Realtime — new listings appear without page refresh
- [ ] Coordinator WhatsApp notifications via CallMeBot
- [ ] Eid al-Adha mode
- [ ] Admin analytics dashboard
- [ ] bcrypt password hashing for coordinator accounts

---

## Built By

**Hifza Zafar** — Agentic AI Engineer & Solopreneur, Karachi

Built in public as part of a commitment to shipping real products that serve the community.

- 𝕏 [@HifBuildAIAgent](https://x.com/HifBuildAIAgent)
- LinkedIn [Hifza Zafar](https://linkedin.com/in/hifzazafar)

---

## License

MIT — free to use, fork, and adapt for other cities and communities.

---

> *"And whoever saves one life, it is as if he has saved all of mankind."*
> — Built with the intention of making Eid easier for every Muslim in Karachi. 🕌
