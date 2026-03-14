# Smart Bus Pass Checker – Chennai (Next.js / Vercel)

A full-stack Next.js app deployable to **Vercel in one click** — no separate backend needed.

---

## 🚀 Deploy to Vercel (3 steps)

### Option A — GitHub (Recommended)
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your GitHub repo → Click **Deploy**

Done! Vercel auto-detects Next.js and deploys everything.

### Option B — Vercel CLI
```bash
npm install -g vercel
vercel        # follow prompts
```

---

## 💻 Run Locally

```bash
npm install
npm run dev
```
Open **http://localhost:3000**

---

## 🏗 Architecture

Everything runs inside **Next.js** — no Django, no separate server needed.

```
Vercel
 └── Next.js App
      ├── Frontend (React pages)   →  app/page.js + components/
      └── Backend (API routes)     →  app/api/
           ├── /api/bus            → Get bus by number
           ├── /api/route-search   → Buses between two stops
           ├── /api/pass           → Buses by pass type
           ├── /api/stats          → Summary statistics
           ├── /api/buses          → List / add buses (admin)
           ├── /api/buses/[id]     → Update / delete bus (admin)
           └── /api/stops          → All stops list
```

Bus data lives in `lib/busData.js` — 50 real Chennai MTC buses, no database required.

---

## 📁 Project Structure

```
├── app/
│   ├── page.js           # Main app with sidebar navigation
│   ├── layout.js         # HTML layout + metadata
│   ├── globals.css       # All styles
│   └── api/              # API routes (replaces Django)
│       ├── bus/route.js
│       ├── buses/route.js
│       ├── buses/[id]/route.js
│       ├── pass/route.js
│       ├── route-search/route.js
│       ├── stats/route.js
│       └── stops/route.js
├── components/
│   ├── Dashboard.js
│   ├── BusSearch.js
│   ├── RouteSearch.js
│   ├── PassChecker.js
│   ├── AdminPanel.js
│   └── BusCard.js
└── lib/
    └── busData.js        # All 50 buses + helper functions
```

---

## Pass Rules

| Bus Type | ₹1000 Pass | ₹2000 Pass |
|---|---|---|
| Ordinary | ✅ | ✅ |
| Mini Bus | ✅ | ✅ |
| Express | ✅ | ✅ |
| Deluxe (marked ₹1000) | ✅ | ✅ |
| Deluxe (marked ₹2000) | ❌ | ✅ |
| AC | ❌ | ✅ |

> **Note:** Admin panel changes are in-memory only on Vercel (resets on redeploy). To persist admin changes, connect a database like [Vercel Postgres](https://vercel.com/storage/postgres) or [PlanetScale](https://planetscale.com).
