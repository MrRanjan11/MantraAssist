# MantraAssist — Next.js App (`assist-next`)

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org/)
[![ESLint](https://img.shields.io/badge/ESLint-passing-brightgreen?logo=eslint)](https://eslint.org/)

</div>

Production-ready **Next.js 15 App Router** rebuild of the MantraAssist website, migrated from a WordPress/Elementor static export.

---

## ✅ Prerequisites

- **Node.js** 20+ (22 LTS recommended)
- **npm** 10+

---

## 🚀 Getting Started

```bash
# From the repo root
cd assist-next

# Copy environment template
cp .env.example .env.local
# Fill in any required values in .env.local

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload |
| `npm run build` | Production build (outputs to `.next/`) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across all source files |

---

## 📁 Folder Structure

```text
assist-next/
├── public/
│   └── images/              # Static assets: logos, photography, backgrounds, favicons
├── src/
│   ├── app/                 # Next.js App Router — routes, layout, metadata
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts     # POST /api/contact — trial booking form handler
│   │   ├── layout.tsx           # Root layout: fonts, global metadata, JSON-LD, Header/Footer
│   │   ├── page.tsx             # Homepage — composes all section components
│   │   ├── not-found.tsx        # Styled 404 page
│   │   ├── sitemap.ts           # Dynamic XML sitemap (/sitemap.xml)
│   │   └── robots.ts            # Dynamic robots.txt (/robots.txt)
│   ├── components/
│   │   ├── layout/              # Header (desktop nav + mobile drawer), Footer, ScrollToTop
│   │   ├── sections/            # Page sections: Hero, AgentNetwork, LogoCarousel, Solutions,
│   │   │                        #   Specialties, SafetyStats, HowItWorks, CaseStudyFaq,
│   │   │                        #   DemoBooking, FaqAccordion
│   │   └── ui/                  # Shared primitives: AnimatedCounter, Icons, TrialBookingForm
│   ├── data/
│   │   ├── navigation.ts        # Header nav links, mobile nav, footer columns, social links
│   │   └── home.ts              # All homepage copy: cards, FAQs, logos, network graph, stats
│   ├── hooks/
│   │   ├── useInView.ts         # Intersection Observer hook for scroll-triggered animations
│   │   └── useReducedMotion.ts  # Respects prefers-reduced-motion user preference
│   ├── lib/
│   │   └── siteConfig.ts        # Site URL, default SEO metadata, JSON-LD Organization schema
│   └── styles/
│       ├── variables.css        # Brand colour palette & layout CSS custom properties
│       └── globals.css          # Global resets, base typography, utility classes
├── .env.example                 # Environment variable template (commit this, not .env.local)
├── .gitignore                   # Excludes node_modules, .next, .env.local, next-env.d.ts, etc.
├── CHANGELOG.md                 # Version history
├── eslint.config.mjs            # ESLint flat config (Next.js + TypeScript rules)
├── next.config.ts               # Next.js configuration
├── package.json
└── tsconfig.json
```

---

## ✏️ How to Edit Content

All text, links, images, cards, logos, stats, and FAQs are centralised in typed data files — **no need to touch JSX** for copy changes:

| What to change | File to edit |
|---|---|
| Header nav & footer links | [`src/data/navigation.ts`](src/data/navigation.ts) |
| Homepage copy, cards, FAQs, stats | [`src/data/home.ts`](src/data/home.ts) |
| Site URL, SEO defaults, JSON-LD schema | [`src/lib/siteConfig.ts`](src/lib/siteConfig.ts) |
| Brand colours & spacing tokens | [`src/styles/variables.css`](src/styles/variables.css) |

---

## ➕ How to Add a New Page

1. Create `src/app/<route>/page.tsx` (e.g. `src/app/voice-ai/page.tsx`).
2. Export a `metadata` object for `<title>`, `description`, and Open Graph tags.
3. Add the URL to `src/app/sitemap.ts` so search engines index it.
4. Add nav/footer links in `src/data/navigation.ts` pointing to `/<route>`.

---

## 🌐 Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/api/contact` | Trial booking form API (POST) |
| `/sitemap.xml` | Auto-generated XML sitemap |
| `/robots.txt` | Auto-generated robots.txt |
| `*` | Styled 404 not-found page |

---

## 🔒 Environment Variables

Copy `.env.example` to `.env.local` and fill in values. **Never commit `.env.local`.**

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical base URL (e.g. `https://mantraassist.com`) |
| `CONTACT_EMAIL` | Destination email for the contact/booking form |

---

## 📄 Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history.
