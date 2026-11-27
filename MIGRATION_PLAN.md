# MantraAssist Migration Plan (`htmlfolder/` → `assist-next/`)

> **Phase 1 Audit Status:** Complete  
> **Phase 2 & 3 Implementation Status:** Complete in `/assist-next`  
> **Phase 4 Verification Status:** `npm run lint` & `npm run build` passing (`7/7` routes); `npm run dev` running on `http://localhost:3000` (automated Chrome DevTools MCP unavailable in session; manual browser inspection ready)  
> **Primary Static Source:** `/home/ravi/Desktop/MantraAssist/htmlfolder/`  
> **Supplementary JS Source:** `assist.zip` (`mantraassist.com/html/wp-content/litespeed/js/d0386e13995b75e9d02102d5edafe112.js`, referenced by `htmlfolder/index.html`)

---

## 1. Source File Tree Summary

### `htmlfolder/` (45 files)
- `index.html` (194 KB, 457 lines) — Full rendered homepage (`page-id-385420`)
- `css/d1242f55378778d2c3cd0f86a687bc32.css` (831 KB) — LiteSpeed-combined Astra, Elementor, Elementor Pro, Gravity Forms Orbital, and custom page/widget CSS
- `js/hooks.min.js` (5.0 KB) — `@wordpress/hooks` (Gravity Forms dependency)
- `js/i18n.min.js` (5.7 KB) — `@wordpress/i18n` (Gravity Forms dependency)
- `fonts/` (3 files):
  - `gform-icons-orbital.ttf`, `gform-icons-orbital.woff`, `gform-icons-orbital.woff2`
- `images/` (38 files):
  - **Brand & Favicons:** `logo.png`, `logo-300x49.png`, `favicon-150x150.png`, `favicon-300x300.png`
  - **Hospital Logos Carousel (`carousel1` #1, 10 slides):** `20.png` through `29.png` (225×100)
  - **EHR / Stack Logos Carousel (`carousel1` #2, 9 slides):** `aetna-health.png`, `allscripts.png`, `care-cloud.png`, `eclinical-works.png`, `Epic.png`, `meditech.png`, `nextgen-healthcare.png`, `practice-fusion.png`, `Advanced-MD.png` (225×100)
  - **Section Photos:** `scribe.jpg` (1024×768), `doctor-patient-0l84sYmQ.jpg` (1024×768)
  - **CSS Section Backgrounds:** `banner-blue-bg.png`, `banner-blue-2.png`, `banner-dark-blue-1.png`
  - **Gravity Forms / Chosen UI Sprites (CSS-referenced):** `chosen-sprite.png`, `chosen-sprite@2x.png`, `down-arrow.svg`, `flags.webp`, `flags@2x.webp`, `gf-creditcards.svg`, `gf-creditcards-check.svg`, `gform-icons-orbital.svg`, `globe.webp`, `globe@2x.webp`

---

## 2. Page-to-Route Mapping Table

| Source File | Target Next.js Route | Status in `htmlfolder/` | Notes |
| --- | --- | --- | --- |
| `htmlfolder/index.html` | `/` (`src/app/page.tsx`) | **Present** | Complete homepage (`page-id-385420`) |
| `https://mantraassist.com/voice-ai/` | `/voice-ai` | **Missing HTML** | Linked in Header ("Our Solutions") & Footer |
| `https://mantraassist.com/call-center-automation/` | `/call-center-automation` | **Missing HTML** | Linked in Header ("Our Solutions") & Footer |
| `https://mantraassist.com/appointment-automation/` | `/appointment-automation` | **Missing HTML** | Linked in Header ("Our Solutions") & Footer |
| `https://mantraassist.com/revenue-cycle-management/` | `/revenue-cycle-management` | **Missing HTML** | Linked in Header ("Our Solutions") & Footer |
| `https://mantraassist.com/value-based-care/` | `/value-based-care` | **Missing HTML** | Linked in Header ("Our Solutions") & Footer |
| `https://mantraassist.com/dermatology/` | `/dermatology` | **Missing HTML** | Linked in Header ("Specialities"), Footer, & Specialty Card |
| `https://mantraassist.com/eye-clinic/` | `/eye-clinic` | **Missing HTML** | Linked in Header ("Specialities"), Footer, & Specialty Card |
| `https://mantraassist.com/women-wellness/` | `/women-wellness` | **Missing HTML** | Linked in Header ("Specialities"), Footer, & Specialty Card |
| `https://mantraassist.com/orthopedic/` | `/orthopedic` | **Missing HTML** | Linked in Header ("Specialities"), Footer, & Specialty Card |
| `https://mantraassist.com/about-us/` | `/about-us` | **Missing HTML** | Linked in Header ("Who We Are") & Footer |
| `https://mantraassist.com/contact-us/` | `/contact-us` | **Missing HTML** | Linked in Header ("Who We Are") & Footer |
| `https://mantraassist.com/pricing/` | `/pricing` | **Missing HTML** | Linked in Header |
| `https://mantraassist.com/career/` | `/career` | **Missing HTML** | Linked in Footer |
| `https://mantraassist.com/reviews/` | `/reviews` | **Missing HTML** | Linked in Footer |
| `https://mantraassist.com/blogs/` | `/blogs` | **Missing HTML** | Linked in Footer |
| `https://mantraassist.com/privacy-policy/` | `/privacy-policy` | **Missing HTML** | Linked in Footer |
| `https://mantraassist.com/terms/` | `/terms` | **Missing HTML** | Linked in Footer |
| `https://mantraassist.com/refund-policy/` | `/refund-policy` | **Missing HTML** | Linked in Footer |
| `https://app.mantraassist.com/login` | External Link | External | Header "Login" link |

*(See **Section 7: Risks & Unclear Items** regarding missing subpage HTML files.)*

---

## 3. Design System & Global Styles Audit

- **Fonts (via `WebFontConfig` / CSS):**
  - `Inter` (primary body/UI font; 400–700)
  - `Fraunces` (italic serif display accent in headings; `Fraunces, ui-serif, Georgia, serif`)
  - `Roboto` & `Roboto Slab` (Elementor kit-6 defaults)
  - `Nunito` & `Hind` (loaded in `WebFontConfig`)
- **Color Palette:**
  - Navy / Primary Brand: `#043570`, `#0A4A94`, `#1E3A5F`, `#0b3478`
  - Cyan / Accent: `#00C0FF`, `#00A3FF`, `#0089C2`, `#6EC1E4`, `#8FD3F7`, `#A7CDFF`, `#D8F1FF`
  - Light Surface / Tint: `#EFF6FF`, `#F3FAFF`, `#F8FAFC`, `#FFFFFF`
  - Dark Surface (Footer / CTA): `#111827`, `#071027`, `#0f182b`, `#112337`
  - Text & Neutrals: `#020817`, `#334155`, `#475569`, `#54595F`, `#64748B`, `#7A7A7A`, `#94A3B8`, `#9CA3AF`, `#E2E8F0`
  - Network Orbs: orange (`#ff9d62`/`#f47c30`), green (`#b6e879`/`#6dbb3e`), blue (`#9dbcf2`/`#526da5`), purple (`#ca9bef`/`#873ac4`), gold (`#edc35d`/`#bf8a15`), pharma green (`#b9e7c7`/`#6bae7c`), plus red/reception/pink gradients
- **Container & Breakpoints:**
  - Max widths: `1300px` (header/footer/page inner sections), `1140px` (Elementor kit-6 default)
  - Responsive breakpoints: `1024px` (tablet), `767px` / `768px` (mobile), `500px`, `380px`

---

## 4. Component Inventory

| Component | Path | Used On | Key Props / Data |
| --- | --- | --- | --- |
| `Header` | `src/components/layout/Header.tsx` | Root Layout (`layout.tsx`) | `navItems`, `ctaLabel`, `ctaHref` (desktop & responsive tablet/mobile hamburger menu with dropdowns) |
| `Footer` | `src/components/layout/Footer.tsx` | Root Layout (`layout.tsx`) | `brandDescription`, `footerColumns`, `complianceBadges`, `legalLinks`, `socialLinks` |
| `ScrollToTop` | `src/components/layout/ScrollToTop.tsx` | Root Layout (`layout.tsx`) | Scroll threshold (`#ast-scroll-top` behavior) |
| `HeroSection` | `src/components/sections/HeroSection.tsx` | Home (`/`) | Eyebrow (`AI Employees for Healthcare`), `h1` with italic `Fraunces` span, body copy, subheading, `Book a Demo` CTA (`#form`), 3 trust points (`HIPAA-aligned`, `Live in 2 weeks`, `Specialty-trained`), embeds `AgentNetwork` |
| `AgentNetwork` | `src/components/sections/AgentNetwork.tsx` | HeroSection (right column) | Interactive 9-agent orbital/network diagram (`AI Interpreter`, `AI Triage Nurse`, `AI Consultant`, `AI Medical Coder`, `AI Nurse`, `AI Pharmacist`, `AI Scribe`, `AI Receptionist`, `AI Researcher`), SVG orthogonal rounded routing bus, animated flowing dots, progress bar, collaborator chips, autoplay + pause on hover/focus |
| `LogoCarouselSection` | `src/components/sections/LogoCarouselSection.tsx` | Home (`/`) — used **twice** | `title`, `italicHighlight`, `logos[]`, `slidesPerView` (7 desktop / 3 tablet / 2 mobile, continuous autoplay `speed: 4000`) — Hospital logos (`20.png`–`29.png`) & EHR stack logos (`aetna-health.png`–`Advanced-MD.png`) |
| `SolutionsGrid` | `src/components/sections/SolutionsGrid.tsx` | Home (`/`) | Section header + 6 `SolutionCard` items (`AI Receptionist`, `AI Call Center / CRM`, `AI EHR / Billing`, `AI Scribe / Prescriptions`, `AI Appointment Reminders`, `AI Nurse`) with Lucide/inline SVG icons & `feature-pill` tags |
| `InsideTheRoomSection` | `src/components/sections/InsideTheRoomSection.tsx` | Home (`/`) | `scribe.jpg` inside `.tm-image-card` with floating `Note ready` HIPAA badge + 4 checkmark items |
| `SpecialtiesSection` | `src/components/sections/SpecialtiesSection.tsx` | Home (`/`) | 6 specialty cards (`IVF & Fertility`, `Eye Care`, `Orthopedics`, `OB-GYN & Women's Health`, `Dental`, `Dermatology`) with icons, descriptions, and `Learn More` links |
| `SafetyByDesignSection` | `src/components/sections/SafetyByDesignSection.tsx` | Home (`/`) | 3 safety cards (`Clinicians stay in the loop`, `Answers with a source`, `Escalates like a good hire`) |
| `StatsCountersSection` | `src/components/sections/StatsCountersSection.tsx` | Home (`/`) | 4 animated counter cards (`1,284,000` Patient calls answered, `9,400,000` Minutes scribed, `730,000` Claims prepared, `4,200+` Clinicians supported) |
| `HowItWorksSection` | `src/components/sections/HowItWorksSection.tsx` | Home (`/`) | `doctor-patient-0l84sYmQ.jpg` inside `.psych-image-card` with floating `Reminder sent` card + 3 numbered steps (`01 We map your clinic`, `02 Agents get trained`, `03 Live in your stack`) |
| `CaseStudyHighlightSection` | `src/components/sections/CaseStudyHighlightSection.tsx` | Home (`/`) | Quote icon, orthopedic group case study quote, divider, and 3 animated metric counters (`2.8 hrs`, `3.4x`, `$18k`) |
| `FaqSection` | `src/components/sections/FaqSection.tsx` | Home (`/`) | 5-item accordion (`Questions clinics always ask.`) with first item expanded by default, single-item expand mode (`max_items_expended: "one"`), +/- icon toggle |
| `DemoBookingSection` | `src/components/sections/DemoBookingSection.tsx` | Home (`/`, `#form`) | Left CTA copy + Right dark-bordered card housing `TrialBookingForm` |
| `TrialBookingForm` | `src/components/ui/TrialBookingForm.tsx` | `DemoBookingSection` | Controlled React form replacing Gravity Form #1 (`Name`, `Job Title`, `Practice/Company Name`, `Work Email`, `Phone`, submit `"Book a Trial Session"`) posting to `/api/contact` |
| `AnimatedCounter` | `src/components/ui/AnimatedCounter.tsx` | `StatsCountersSection`, `CaseStudyHighlightSection` | IntersectionObserver-triggered 2000ms count-up animation supporting integer/decimal formatting, prefix (`$`), suffix (`+`, ` hrs`, `x`, `k`), and comma delimiter |

---

## 5. Library Mapping (Old → Next.js / React)

| Original Library / Feature | Replacement in `assist-next/` |
| --- | --- |
| WordPress + Astra Theme (`4.11.13`) + Elementor (`4.3.6`) / Pro | Next.js App Router + TypeScript + Semantic HTML + CSS Modules + `src/styles/globals.css` |
| LiteSpeed Cache lazy-loader (`data-src`, SVG placeholders) | `next/image` (with `priority` on above-the-fold hero logo/assets) |
| `WebFontConfig` / `webfontloader.min.js` | `next/font/google` (`Inter`, `Fraunces`, `Roboto`, `Roboto_Slab`) |
| Elementor Nav Menu (jQuery) | Custom React `"use client"` `Header` / `MobileMenu` with accessible dropdowns & keyboard support |
| Elementor Image Carousel (Swiper) | `swiper` (`swiper/react` `Swiper`, `SwiperSlide`, `Autoplay`) |
| Elementor Counter (jQuery / waypoints) | Custom React `AnimatedCounter` hook using `IntersectionObserver` + `requestAnimationFrame` |
| Elementor Nested Accordion (`<details>`) | Custom React `FaqAccordion` preserving `<details>` / `<summary>` semantics & single-open behavior with smooth height transition |
| Custom `.mantra-network` Vanilla JS (`d0386e13995b75e9d02102d5edafe112.js`) | Modular `"use client"` `AgentNetwork` React component porting exact geometry, SVG bus routing, flowing dots, hover/focus/autoplay timer, and responsive scaling |
| Gravity Forms (`gform_1`) + `hooks.min.js` + `i18n.min.js` | Controlled React form + Next.js Route Handler `POST /api/contact` (`src/app/api/contact/route.ts`) |
| Inline Font Awesome SVGs & Lucide SVGs | `lucide-react` + preserved inline brand/specialty SVGs |
| Yoast SEO (`<title>`, meta, OG, Twitter, JSON-LD `WebPage` + `Organization`) | Next.js Metadata API (`export const metadata`) + JSON-LD `<script type="application/ld+json">` + `sitemap.ts` + `robots.ts` |

---

## 6. Interactive Behaviors Requiring Client-Side JS (`"use client"`)

1. **Header & Mobile Menu (`Header.tsx`):**
   - Desktop hover/click dropdown menus (`Our Solutions`, `Specialities`, `Who We Are`) with `aria-expanded` and underline hover pointer (`e--pointer-underline`).
   - Tablet/mobile hamburger toggle (`<= 1024px`) opening/closing full-width drawer and nested sub-menus.
2. **Hero Agent Network (`AgentNetwork.tsx`):**
   - 9 clickable/keyboard-navigable agent pills (`ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown`/`Home`/`End`), plus touch swipe left/right on the center card.
   - Auto-cycling every `5500ms` with progress bar (`scaleX`), pausing on hover, focus, hidden tab, or for `15000ms` after user interaction; stops/simplifies under `prefers-reduced-motion`.
   - Dynamic orthogonal rounded SVG bus + animated flowing cyan dots + target ping effect + responsive `transform: scale()` fitting `760×740` stage to container width.
   - Collaborator chips inside the card (`[data-goto]`, `+N` overflow badge with hover highlight hints).
3. **Dual Logo Carousels (`LogoCarouselSection.tsx`):**
   - Continuous linear marquee-style Swiper autoplay (`speed: 4000`, `autoplay_speed: 0`, `loop: true`, `7` / `3` / `2` slides per view).
4. **Animated Counters (`AnimatedCounter.tsx`):**
   - 7 counters across 2 sections (`1,284,000`, `9,400,000`, `730,000`, `4,200+`, `2.8 hrs`, `3.4x`, `$18k`), animating over `2000ms` when scrolled into view.
5. **FAQ Accordion (`FaqSection.tsx`):**
   - Item 1 open by default; single-item expanded behavior (`max_items_expended: "one"`), keyboard accessible (`Enter`/`Space`/`Escape`).
6. **Book Your Free Trial Form (`TrialBookingForm.tsx`):**
   - Client-side validation for 5 required fields (`Name`, `Job Title`, `Practice/Company Name`, `Work Email`, `Phone`), loading/submitting state, inline validation error messages, and success confirmation state via `POST /api/contact`.
7. **Scroll-to-Top Button (`ScrollToTop.tsx`):**
   - Appears on scroll and smoothly scrolls back to top.

---

## 7. SEO & Metadata (from `htmlfolder/index.html`)

- **Title:** `AI Receptionist for Healthcare Practices | MantraAssist`
- **Meta Description:** `MantraAssist is an AI receptionist for healthcare practices, automating calls, scheduling & billing 24/7 while syncing with your EHR.`
- **Canonical:** `https://mantraassist.com/`
- **Open Graph:** `og:locale="en_US"`, `og:type="website"`, `og:title`, `og:description`, `og:url`, `og:site_name="MantraAssist"`, `og:image="/images/20.png"`
- **Twitter Card:** `summary_large_image`
- **Structured Data (JSON-LD):** Yoast `@graph` (`WebPage`, `ImageObject`, `BreadcrumbList`, `WebSite`) + `Organization` schema (`foundingDate: "2024"`, `email: "contact@mantraassist.com"`, `sameAs` social URLs)
- **Favicons:** `favicon-150x150.png` (32×32), `favicon-300x300.png` (192×192 & apple-touch-icon)

---

## 8. Risks, Ambiguities & Questions for User Approval

1. **Scope of Pages (Important):**
   - `htmlfolder/` contains **only `index.html` (the homepage)**, whereas the header and footer link to 18 internal subpages (`/voice-ai/`, `/call-center-automation/`, `/appointment-automation/`, `/revenue-cycle-management/`, `/value-based-care/`, `/dermatology/`, `/eye-clinic/`, `/women-wellness/`, `/orthopedic/`, `/about-us/`, `/contact-us/`, `/pricing/`, `/career/`, `/reviews/`, `/blogs/`, `/privacy-policy/`, `/terms/`, `/refund-policy/`).
   - Should we:
     - **(A)** Rebuild the **homepage (`/`)** from `htmlfolder/index.html` + custom `not-found.tsx`, keeping nav/footer links ready (or pointing to placeholder/coming-soon pages if desired)?
     - **(B)** Or will you provide the exported `.html` files for those subpages?
2. **Placeholder Links in Source (`href="#"`):**
   - In `htmlfolder/index.html`, the Mobile Menu's `"Request Demo"` link has `href="#"` (while desktop has `href="#form"`). Similarly, `"IVF & Fertility"` and `"Dental"` specialty cards have `href="#"`, and the `AgentNetwork` `"Explore <Agent>"` buttons all have `url: "#"` in the JS config. Should Mobile Menu `"Request Demo"` point to `#form` (matching desktop), and should `#` links stay `#` or link elsewhere?
3. **Bitrix24 Chat Widget (`cdn.bitrix24.in/.../loader_96_lpbq0r.js`):**
   - Found inside the LiteSpeed JS bundle (`d0386e13995b75e9d02102d5edafe112.js`). Should we include this third-party Bitrix24 script (behind an env flag / Next.js `<Script strategy="lazyOnload" />`) or omit it?
4. **Source Directory Convention:**
   - Note that the original prompt mentions `source/`, while the files you provided are in `htmlfolder/`. I will treat `htmlfolder/` (unmodified) as the HTML/CSS/image source of truth and `assist.zip`'s `d0386e13995b75e9d02102d5edafe112.js` as reference for the `.mantra-network` JS.
5. **Visual Comparison & CSS Porting Approach:**
   - The original site uses Astra + Elementor + Gravity Forms CSS (`d1242f55378778d2c3cd0f86a687bc32.css`, no Tailwind utility framework in production—only leftover `data-tsd-source` attributes in inline SVGs). As specified in Phase 2, I will use **CSS Modules + `globals.css`** (no Tailwind) unless you prefer otherwise.
