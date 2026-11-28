# MantraAssist — Next.js App Router Rebuild

Production **Next.js 15 (App Router) + TypeScript** rebuild of the MantraAssist website from the local HTTrack mirror (`mantraassist.com/`), preserving all 174 pages, original styles, typography, and interactive behaviors.

---

## Prerequisites

- **Node.js** 20+ (`v22.23.5` installed)
- **npm** 10+ (`10.9.9` installed)

---

## Getting Started

```bash
# 1. Copy environment template
cp .env.example .env.local

# 2. Install dependencies (if not already installed)
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Build, Lint & Production Commands

```bash
npm run lint    # ESLint (0 errors/warnings)
npm run build   # Production build (181 static/SSG routes)
npm run start   # Serve production build at http://localhost:3000
```

---

## Project Structure

```text
.
├── public/
│   ├── assets/
│   │   ├── css/               # 85 original stylesheets with rewritten /assets/ URLs
│   │   ├── js/                # 27 original JS bundles
│   │   ├── img/               # Images & icons
│   │   └── fonts/             # Local icon fonts
│   ├── favicon-150x150.png
│   └── favicon-300x300.png
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts  # Form POST handler (forwards to CONTACT_API_URL or stubs)
│   │   ├── [...slug]/page.tsx    # Catch-all SSG route for all 173 sub-pages
│   │   ├── layout.tsx            # next/font/google + global metadata & favicons
│   │   ├── page.tsx              # Homepage (/)
│   │   ├── not-found.tsx         # 404 page
│   │   ├── sitemap.ts            # Dynamic XML sitemap (/sitemap.xml)
│   │   └── robots.ts             # Dynamic robots.txt (/robots.txt)
│   ├── components/
│   │   └── MirrorPageClient.tsx  # Client interactions: nav, counters, forms, SPA links
│   ├── data/
│   │   ├── pages/                # 174 extracted page JSON payloads
│   │   └── routeManifest.json    # Route -> metadata manifest
│   └── lib/
│       └── pages.ts              # Typed page loader & Metadata builder
├── docs/
│   ├── SITE_INVENTORY.md         # Mirror crawl & route map
│   ├── STUBS.md                  # Form & external integration stubs
│   └── QA_REPORT.md              # Build, route, and verification report
├── .env.example
├── next.config.ts
└── tsconfig.json
```

---

## Deployment

- **Vercel:** Connect repository and deploy with default Next.js preset (`npm run build`). Set `NEXT_PUBLIC_SITE_URL` and `CONTACT_API_URL` in Project Environment Variables.
- **Self-Hosted Node.js:** Run `npm run build && npm run start` behind Nginx/Caddy.
