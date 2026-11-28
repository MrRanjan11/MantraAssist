# Stubbed Integrations & External Embeds (`docs/STUBS.md`)

Because this is a Next.js App Router rebuild from a local HTTrack mirror, server-side WordPress/Gravity Forms endpoints are not present locally.

## 1. Forms (`src/app/api/contact/route.ts` & `src/components/MirrorPageClient.tsx`)

All forms (`form[id^="gform_"]`) across `/`, `/call-center-automation`, `/appointment-automation`, `/revenue-cycle-management`, `/value-based-care`, `/contact-us`, `/request-demo`, `/apply-now`, and speciality pages are intercepted in `MirrorPageClient.tsx`:

- **Client-side validation:** Validates all `aria-required="true"` fields and highlights missing inputs.
- **Next.js Route Handler (`/api/contact`):**
  - Validates that the JSON payload contains non-empty form fields (returns `400` if empty).
  - When `CONTACT_API_URL` is configured in `.env.local`, forwards the `POST` JSON payload to `CONTACT_API_URL`.
  - When `CONTACT_API_URL` is unset, returns a clearly labeled stub response: `{ ok: true, stub: true, message: "Form validated (stub mode). Configure CONTACT_API_URL in .env.local to forward submissions." }`.

## 2. External Links & App Portal

- **Login (`https://app.mantraassist.com/login`):** Kept as an external `<a>` link to the MantraAssist web application.
- **Social links:** Facebook, LinkedIn, X/Twitter, YouTube, Instagram links preserved as external links.

## 3. Third-Party Fonts & Analytics

- **Google Fonts:** Loaded via `next/font/google` (`Inter`, `Fraunces`, `Hind`, `Roboto`, `Roboto_Slab`, `Open_Sans`) in `src/app/layout.tsx`, plus local icon fonts (`gform-icons-orbital`, `dashicons`) in `public/assets/fonts/`.
- **Analytics (`NEXT_PUBLIC_GA_ID`):** Optional env flag documented in `.env.example`; disabled unless configured.
