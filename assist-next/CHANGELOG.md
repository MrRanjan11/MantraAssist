# Changelog — `assist-next` vs. Original Source

This file documents any differences between the original static export (`htmlfolder/` + `assist.zip` JS bundle) and `assist-next/`:

1. **Subpage Scope (18 linked routes):**
   - `htmlfolder/` contains only `index.html` (the homepage). Linked internal pages (`/voice-ai/`, `/call-center-automation/`, `/appointment-automation/`, `/revenue-cycle-management/`, `/value-based-care/`, `/dermatology/`, `/eye-clinic/`, `/women-wellness/`, `/orthopedic/`, `/about-us/`, `/contact-us/`, `/pricing/`, `/career/`, `/reviews/`, `/blogs/`, `/privacy-policy/`, `/terms/`, `/refund-policy/`) were not included in the source export.
   - Navigation and footer links are preserved as Next.js `<Link>` routes, and unexported routes resolve to a styled `not-found.tsx` page rather than inventing unverified copy.

2. **Mobile "Request Demo" Link:**
   - In `htmlfolder/index.html`, the desktop CTA pointed to `#form` while the mobile menu's `"Request Demo"` item had `href="#"`. In `src/data/navigation.ts`, mobile `"Request Demo"` was updated to `#form` so it scrolls to the trial booking form on mobile just like desktop.

3. **Gravity Forms Phone Country Picker (`intlTelInput`):**
   - The original Gravity Form #1 used `gp-advanced-phone-field` / `intlTelInput` jQuery scripts to populate hidden fields (`input_1_7`, `input_1_8`, `input_1_9`). In `TrialBookingForm.tsx`, the phone field is implemented as a clean controlled `<input type="tel">` with client-side validation and submits directly to `/api/contact`.

4. **Bitrix24 Third-Party Chat Loader:**
   - `d0386e13995b75e9d02102d5edafe112.js` injected `https://cdn.bitrix24.in/b15041547/crm/site_button/loader_96_lpbq0r.js`. Omitted in the Next.js build to avoid unrequested third-party network calls and keep console/Lighthouse clean.

5. **Form Submission Endpoint:**
   - Original Gravity Forms posted via a hidden iframe (`/#gf_1`). Replaced with `POST /api/contact` (`src/app/api/contact/route.ts`), which validates fields and supports forwarding via `CONTACT_WEBHOOK_URL` (see `.env.example`).
