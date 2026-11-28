# Antigravity Prompt: Rebuild the MantraAssist Website in Next.js from an HTTrack Mirror

> Paste everything below the line into Antigravity (Agent Manager / Editor) with the workspace folder open. The workspace must contain `index.html` **and** the `mantraassist.com/` folder next to it.

---

## ROLE

You are a senior Next.js / front-end engineer. Your job is to rebuild an existing website as a **Next.js (App Router) + TypeScript** project, with **pixel-perfect UI and identical behavior**, using a local HTTrack mirror as the only source of truth.

## CONTEXT

- The workspace root contains `index.html`. **This file is NOT the website.** It is only the HTTrack "Local index" wrapper. Ignore its styling (purple/blue HTTrack look, `fade.gif`, `backblue.gif`, "HTTrack Website Copier" header/footer). Do **not** recreate it.
- That file only:
  1. Lists one mirrored site: **"AI Receptionist for Healthcare Practices | MantraAssist"**, linking to `mantraassist.com/index.html`.
  2. Auto-redirects to `mantraassist.com/index.html` via `<meta http-equiv="Refresh" content="0; URL=mantraassist.com/index.html">`.
- **The real source is the folder `mantraassist.com/`** (HTML, CSS, JS, images, fonts, etc.).

## STEP 0: Preconditions (do first)

1. List the workspace tree and confirm `mantraassist.com/index.html` exists.
2. If `mantraassist.com/` is **missing or empty**, STOP and tell me: "The mirror folder is missing. Please add the `mantraassist.com/` directory next to `index.html`." Do not invent content or guess the design.
3. Do not fetch the live site unless I explicitly allow it. Work from the local mirror only.
4. Check that Node.js 18.18+ (ideally 20+) and npm are available. If not, tell me.

## STEP 1: Discovery and Inventory (artifact before coding)

Crawl the mirror and write `docs/SITE_INVENTORY.md` with:

1. **Page map**: every `.html` file (including nested folders and HTTrack-renamed files like `index2.html`, `page-xxxx.html`), with `<title>`, meta description, and the **Next.js route** it will map to (e.g. `mantraassist.com/pricing/index.html` → `app/pricing/page.tsx`).
2. **Shared layout analysis**: identify header, footer, nav, banners, popups, and floating widgets repeated across pages → these become layout/components.
3. **Component candidates**: repeated sections (hero, feature cards, testimonials, pricing cards, FAQ, CTA band, logo strip, etc.) with the pages that use them.
4. **Navigation graph**: all internal links (header, footer, buttons, CTAs, breadcrumbs). Flag dead or external links.
5. **Asset list**: CSS, JS, images (png/jpg/svg/webp/gif/ico), fonts, videos, favicons, and where each is used.
6. **Third-party dependencies**: jQuery, Bootstrap, Tailwind, GSAP, Swiper, AOS, Google Fonts, analytics, chat widgets, form providers, calendar/booking embeds, etc., with versions if detectable.
7. **Interactive features**: mobile menu, dropdowns, sliders/carousels, accordions/FAQ, tabs, modals, scroll animations, sticky header, forms (fields, validation, submit target), counters, pricing toggle, video/audio, demo widgets.
8. **Responsive breakpoints** in the CSS (media queries).
9. **SEO**: titles, meta, Open Graph/Twitter tags, canonical, JSON-LD, robots/sitemap.

Show me the inventory summary and proposed route/component map, then wait for my "go" before Step 2.

## STEP 2: Next.js Project Setup

1. Scaffold with `create-next-app` using: **TypeScript, App Router, `src/` directory, ESLint, import alias `@/*`**.
2. **Styling strategy (fidelity first):**
   - Default: **reuse the original CSS** (cleaned of HTTrack artifacts) so the rendering stays identical. Put global/vendor CSS in `src/styles/` and import it in `app/layout.tsx`; use CSS Modules only for new component-scoped rules that do not change output.
   - If the original site is built on Tailwind or Bootstrap, install the same library at the matching version and keep the same classes. Do not convert to a different styling system.
   - Do **not** redesign, "modernize," or swap the design system.
3. **Fonts:** use `next/font` (Google or local) with the **same families, weights, and fallbacks** as the original, wired to the same CSS variables/names so existing CSS still applies.
4. **Images:** place files in `public/` and use `next/image` where dimensions are known (set `width`/`height` or `fill` plus `sizes` to match the original rendering and crop). Use plain `<img>` only if `next/image` would change layout or the asset is SVG/animated GIF.
5. **Scripts:** convert jQuery/vanilla behavior into **React client components** (`"use client"`) using hooks (`useState`, `useEffect`, `useRef`). Load unavoidable third-party scripts with `next/script` (with the appropriate `strategy`).
6. **Metadata:** recreate each page's title, description, Open Graph/Twitter tags, canonical, and JSON-LD using the Next.js Metadata API (`export const metadata` / `generateMetadata`) and `<script type="application/ld+json">`.
7. Add `public/favicon.ico` and any icons/manifest found in the mirror.

## STEP 3: Rebuild Rules (strict)

### Structure
1. One `app/<route>/page.tsx` per original page, including **all sub-pages**. No page may be skipped, merged, or simplified.
2. Shared header/footer/nav go in `app/layout.tsx` or `src/components/layout/`. Repeated sections go in `src/components/sections/`, with content passed through props or typed data files (`src/data/*.ts`) so copy lives in one place.
3. Server Components by default. Add `"use client"` only for components that need state, effects, or browser APIs (menu toggle, sliders, accordions, forms, scroll animations).
4. Use `next/link` for all internal navigation (preserving `href`s exactly) and normal `<a>` for external links (keep `target`/`rel` as original).
5. Suggested layout:
   ```
   src/
   ├── app/
   │   ├── layout.tsx
   │   ├── page.tsx
   │   ├── <route>/page.tsx
   │   ├── not-found.tsx
   │   ├── sitemap.ts
   │   └── robots.ts
   ├── components/
   │   ├── layout/        (Header, Footer, MobileMenu)
   │   ├── sections/      (Hero, Features, Pricing, FAQ, CTA ...)
   │   └── ui/            (Button, Card, Accordion, Modal, Slider ...)
   ├── data/              (page copy, nav links, FAQ items, etc.)
   ├── hooks/
   ├── lib/               (config, helpers)
   └── styles/
   public/                (images, fonts, icons, videos)
   docs/
   ```

### UI fidelity
1. Keep the **exact** layout, spacing, typography, colors, gradients, shadows, radii, icons, stacking order, and image crops.
2. Preserve original class names and DOM hierarchy so the original CSS applies unchanged.
3. Preserve all breakpoints; the site must match the original at **1440, 1024, 768, and 375 px**.
4. Preserve hover/focus/active states and every animation (timing, easing, delay, scroll triggers). Reuse the same animation library (AOS, GSAP, etc.) if the original used one, or reproduce the exact behavior with `IntersectionObserver` and the original CSS keyframes.
5. Preserve all text content **exactly**. No rewriting, no lorem ipsum.
6. Avoid hydration mismatches: no random or date-dependent rendering on the server, and guard `window`/`document` access inside `useEffect`.

### Functionality
1. Re-implement every interaction as React client components, matching original behavior: mobile menu, dropdowns, sliders, accordions, tabs, modals, sticky header, smooth scroll/anchor links, counters, pricing toggle, etc.
2. **Repair HTTrack damage:** fix rewritten relative paths, restore lazy-load images (`data-src`/`srcset`), resolve renamed scripts/styles (e.g. `script-1.js`), and fix broken `href`/`src`.
3. **Forms and backend calls** (contact, demo booking, newsletter, AI-receptionist demo, chat): the mirror has no server logic.
   - Keep the exact form UI and client-side validation (use controlled components; add `react-hook-form` + `zod` only if it does not change behavior or look).
   - Submit to a **Next.js Route Handler** (`app/api/<name>/route.ts`) or Server Action that validates input and forwards to a configurable endpoint via environment variables (`.env.example`). If the real endpoint is unknown, return a clearly labeled stub response.
   - Document every stub in `docs/STUBS.md`. Do not silently fake a working backend.
4. **Third-party embeds** (analytics, chat widgets, booking/calendar iframes, maps, YouTube/Vimeo): keep the same embeds via `next/script` or `<iframe>`, gated by env flags (e.g. `NEXT_PUBLIC_GA_ID`). List each in `docs/STUBS.md`.
5. Remove HTTrack artifacts: `<!-- Mirrored from ... by HTTrack -->` comments, `hts-cache/`, `hts-log.txt`, `backblue.gif`, `fade.gif`, `cookies.txt`.

### Code quality
1. TypeScript strict mode; no `any` unless unavoidable (comment why).
2. Accessible markup: keep the original semantics; add `alt`, `aria-*`, and keyboard support to interactive components only where doing so does not change visuals or visible content.
3. Add `not-found.tsx`, `sitemap.ts`, and `robots.ts` (matching original if present).
4. Configure `next.config.js` for images/redirects only as needed (e.g. redirects from old HTTrack-style URLs like `/index.html` to `/`).
5. `npm run lint` and `npm run build` must pass with no errors.

## STEP 4: Verification (mandatory)

1. Run `npm run dev`, open **every route** in the built-in browser, and compare it side by side with the original mirror page at 1440, 1024, 768, and 375 px. Capture screenshots as artifacts, list differences, and fix them.
2. Click through every link, button, menu, accordion, slider, tab, modal, and form. No 404s, no broken images, no console errors or hydration warnings.
3. Confirm fonts, images, and animations match the original.
4. Run `npm run build && npm run start` and re-check key pages in production mode.
5. Run Lighthouse (or equivalent) on the home page and report Performance, Accessibility, Best Practices, and SEO scores. Fix regressions caused by the rebuild, but never at the cost of visual parity.
6. Write `docs/QA_REPORT.md`: routes checked, breakpoints checked, differences found/fixed, known gaps.

## STEP 5: Deliverables

- The complete Next.js project in the workspace, building cleanly.
- `README.md`: install, env setup, dev/build/start commands, project structure, and deployment steps (Vercel, or `next export`/static hosting if the site is fully static).
- `.env.example` listing all required environment variables.
- `docs/SITE_INVENTORY.md`, `docs/STUBS.md`, `docs/QA_REPORT.md`.
- A final summary table: original mirror file → Next.js route → page file.

## RULES OF ENGAGEMENT

- **Do not invent** pages, copy, images, or features that are not in the mirror. List anything missing under "Gaps" and ask me.
- **Do not redesign.** Visual and behavioral parity is the only goal; Next.js is the delivery framework, not a reason to change the UI.
- If a decision is ambiguous (styling approach, backend endpoint, missing asset), ask me once in a single batched question, then proceed.
- Work in small, verifiable steps: inventory → scaffold → layout/components → pages → interactions → API/forms → QA. Show a plan artifact before large changes.
- Only copy content from a site I own or have permission to reproduce.

## START NOW

Begin with **Step 0** and **Step 1**. Show me the inventory summary, the proposed route map, and the component map, then wait for my "go" before scaffolding the Next.js project.
