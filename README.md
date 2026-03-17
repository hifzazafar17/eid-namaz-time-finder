# 🕌 EidFinder — Eid Namaz Timings Karachi

> **Digital Khidmah** — A community-driven platform for finding verified Eid ul-Fitr prayer timings across all areas of Karachi. Built in one day. Shipped for the Ummah.

[![Live](https://img.shields.io/badge/Live-eidnamaztime.live-green?style=flat-square&logo=vercel)](https://eidnamaztime.live)
[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)](https://typescriptlang.org)
[![Supabase](https://img.shields.io/badge/Supabase-Database-green?style=flat-square&logo=supabase)](https://supabase.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

---

## The Story

My brother **Muhammad Maaz** came to me and said:

> *"Every Eid people struggle to find where the nearest prayer is. Someone should build a platform for this."*

I said: *"Okay. Watch me build it today."*

And here it is — designed, built, and shipped in one day. 🚀

This is EidFinder. A platform where community volunteers verify and publish Eid prayer timings for every mosque and Eidgah ground across Karachi — in both English and Urdu — so that no Muslim feels lost or left behind on the day of collective worship.

---

## The Problem

Every Eid in Karachi — thousands of Muslims struggle to find accurate prayer timings. Information spreads through scattered WhatsApp forwards, last-minute phone calls, and word of mouth. Newcomers, travellers, students away from home, and busy families often miss the prayer or arrive at the wrong time or the wrong place.

## The Solution

A centralized, trustworthy platform. Community volunteers called **Area Coordinators** are assigned to each neighbourhood. They collect, verify, and publish prayer timings 3–4 days before Eid. Every listing is manually reviewed before it goes live. Data is locked 12 hours before Eid to prevent last-minute inconsistencies.

---

## Live Platform

🔗 **[eidnamaztime.live](https://eidnamaztime.live)**

---

## Features

### Public
- 🔍 **Search** — find mosques by name, area, or address
- 📍 **Near Me** — sort listings by proximity using browser geolocation
- 🗺️ **Area Filter** — filter by Karachi neighbourhood
- 🌐 **Urdu / English** — full bilingual support with RTL layout and Nastaliq font
- 📱 **WhatsApp Share** — share any listing directly to WhatsApp
- ⚑ **Report** — flag incorrect timings from any card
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
| Domain | eidnamaztime.live |

---

## Getting Started

### Prerequisites
- Node.js 18+
- Supabase account (free tier)
- Vercel account (free tier)

### 1. Clone the repo
```bash
git clone https://github.com/hifzazafar17/eid-namaz-time-finder.git
cd eid-finder
npm install
```

### 2. Set up Supabase

Create a new project at [supabase.com](https://supabase.com), then run the full SQL schema from `docs/schema.sql` in the SQL Editor.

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
│   │   ├── DashStats.tsx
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
│   ├── LanguageContext.tsx
│   ├── supabase.ts
│   ├── supabase-admin.ts
│   ├── translations.ts
│   └── types.ts
├── public/
├── scripts/
│   └── generate-icons.mjs
└── docs/
└── schema.sql
```

---


---

## Coordinator Coverage — Karachi

| Area | Coordinator | Status |
|---|---|---|
| DHA | Br. Faisal Ahmed | ✅ Active |
| Gulshan-e-Iqbal | Sr. Hina Rizvi | ✅ Active |
| Korangi | Br. Tariq Mehmood | ✅ Active |
| North Karachi | Br. Omar Siddiqui | ✅ Active |
| Clifton | Br. Zain ul Abideen | ✅ Active |
| PECHS | Br. Imran Shaikh | ✅ Active |
| Orangi | Br. Abdul Samad | ✅ Active |
| Malir | Br. Kamran Hussain | ✅ Active |
| Saddar | Br. Zubair Khalid | ✅ Active |
| Keamari | Br. Nasir Hussain | ✅ Active |
| Gulistan-e-Johar | Sr. Asma Khan | ✅ Active |
| Landhi | Br. Aqeel Ansari | ✅ Active |
| Lyari | Br. Rashid Baloch | ✅ Active |

---

## Deployment

Auto-deploys to Vercel on every push to `main`.
```bash
git add .
git commit -m "your message"
git push
```

---

## Roadmap

- [ ] Multi-city support (Lahore, Islamabad)
- [ ] Supabase Realtime — new listings appear without page refresh
- [ ] Coordinator WhatsApp notifications
- [ ] Eid al-Adha mode
- [ ] Admin analytics dashboard

---

## Support the Project

EidFinder is free and always will be. If it helped you find your prayer,
consider a small sadaqah to keep it running and help expand to more cities.

☕ [ko-fi.com/eidnamaztime](https://ko-fi.com/eidnamaztime)

---

## The Idea

This project was born from a conversation with my brother,
**Muhammad Maaz**, who noticed that people in Karachi struggled
every Eid to find accurate prayer timings. He said someone should
build a platform for this. I said *"okay, watch me"* — and shipped
it in one day.

For him, and for every Muslim who's ever missed Eid prayer
because they couldn't find the time. 🤲

---

## Built By

**Hifza Zafar** — Agentic AI Engineer & Solopreneur, Karachi

Built in public as part of a commitment to shipping real products that serve the community.

- 𝕏 [@HifBuildAIAgent](https://x.com/HifBuildAIAgent)
- LinkedIn [Hifza Zafar](https://linkedin.com/in/hifzazafar)

---

## License

MIT — free to fork and adapt for other cities and communities.

---

> *Small in technical complexity. Deeply meaningful in impact.*
> *Digital Khidmah for the Ummah.* 🕌
