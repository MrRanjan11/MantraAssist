# MantraAssist Next.js (`assist-next`)

Production-ready Next.js App Router rebuild of the MantraAssist website (`htmlfolder/index.html`).

## Prerequisites

- **Node.js** 20+ (or 22 LTS) and **npm** 10+

## Getting Started

```bash
cd assist-next
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Build & Lint Commands

```bash
npm run lint     # ESLint checks
npm run build    # Production build
npm run start    # Serve production build locally
```

## Folder Structure

```text
assist-next/
├── public/
│   ├── fonts/                 # Local font files from source export
│   └── images/                # Logos, section photography, backgrounds, favicons
├── src/
│   ├── app/
│   │   ├── api/contact/route.ts  # Trial booking form POST endpoint
│   │   ├── layout.tsx            # Fonts (next/font), metadata, JSON-LD, Header/Footer
│   │   ├── page.tsx              # Homepage composition
│   │   ├── not-found.tsx         # Styled 404 page
│   │   ├── sitemap.ts            # XML sitemap generator
│   │   └── robots.ts             # robots.txt generator
│   ├── components/
│   │   ├── layout/               # Header (desktop + mobile drawer), Footer, ScrollToTop
│   │   ├── sections/             # HeroSection, AgentNetwork, LogoCarouselSection, etc.
│   │   └── ui/                   # AnimatedCounter, Icons, TrialBookingForm
│   ├── data/
│   │   ├── navigation.ts         # Header nav, mobile nav, footer columns, social links
│   │   └── home.ts               # All homepage copy, cards, FAQs, logos, and network data
│   ├── hooks/                    # useInView, useReducedMotion
│   ├── lib/
│   │   └── siteConfig.ts         # Site URL, SEO defaults, JSON-LD schemas
│   └── styles/
│       ├── variables.css         # Brand color & layout CSS variables
│       └── globals.css           # Global resets, typography defaults, utilities
├── .env.example
├── CHANGELOG.md
└── next.config.ts
```

## How to Edit Content

All text, links, cards, logos, stats, and FAQs live in typed data modules:

- **Navigation & Footer:** edit [src/data/navigation.ts](src/data/navigation.ts)
- **Homepage Sections & Agent Network:** edit [src/data/home.ts](src/data/home.ts)
- **SEO & Organization Schema:** edit [src/lib/siteConfig.ts](src/lib/siteConfig.ts)

## How to Add a New Page

1. Create a folder under `src/app/<route>/page.tsx` (for example `src/app/voice-ai/page.tsx`).
2. Export `metadata` for page title, description, and Open Graph tags.
3. Add the route entry to `src/app/sitemap.ts` if it should be indexed.
4. Ensure navigation/footer links in `src/data/navigation.ts` point to `/<route>`.
