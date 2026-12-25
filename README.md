# NewBug — Digital Agency Website (`newbug.pages.dev`)

Production-ready bilingual (Arabic default RTL + English LTR) website for **NewBug**, built with **React 19, TypeScript, Vite, Vanilla CSS, Framer Motion**, and **Cloudflare Pages Functions**.

## Features Implemented

- **Bilingual RTL/LTR Engine**: Arabic default (`dir="rtl"`), English (`dir="ltr"`), persistent via `localStorage`, updating document metadata, headings, forms, and validation messages across all routes.
- **Complete Multi-Page Structure**:
  - `/` — Editorial Homepage with custom interactive Architecture Visual, Capabilities Marquee, Interactive Services Index, Featured Concept Demos, Why NewBug, Process Timeline (01–06), FAQ Accordion, and Final CTA.
  - `/services` — Searchable & filterable 15-service catalog (6 core + 9 specialized) with business value, deliverables, related services, and direct quote CTAs.
  - `/solutions` — Sector-tailored solutions (Startups, Restaurants & F&B, Medical Clinics, E-commerce, Companies).
  - `/portfolio` & `/portfolio/:slug` — 5 clearly labeled internal **Concept Demos** with generated showcase visuals and full case study pages (no invented clients, reviews, or metrics).
  - `/pricing` — 5 configurable scope-based packages with EGP / SAR / USD quote-currency toggle (no fabricated fixed prices or fake live FX).
  - `/process` — Detailed 01–06 methodology with stage deliverables.
  - `/about` — Honest studio philosophy and engineering principles.
  - `/contact` — 3-step validated project inquiry wizard wired to `POST /api/inquiry` + configurable direct contact channels.
  - `/privacy` — Bilingual privacy policy.
- **Cloudflare Pages Backend (`functions/api/inquiry.ts`)**:
  - Strict validation & sanitization + honeypot spam protection.
  - Optional integrations: **Resend**, **Telegram Bot API**, **Cloudflare Turnstile**, and **Cloudflare KV**.
  - Returns honest `503 NOT_CONFIGURED` if no server delivery destination is set (never fakes success).
- **SEO & Security**: Dynamic metadata per route, `sitemap.xml`, `robots.txt`, JSON-LD Organization schema, OG banner, `_headers` (CSP + caching + security headers), and `_redirects`.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages (`newbug.pages.dev`)

1. Connect the repository to Cloudflare Pages (or deploy with `npx wrangler pages deploy dist --project-name=newbug`).
2. Build command: `npm run build` | Output directory: `dist`.
3. Configure optional **Frontend** environment variables (see `.env.example`):
   - `VITE_CONTACT_EMAIL`, `VITE_WHATSAPP_NUMBER`, `VITE_TELEGRAM_HANDLE`, social URLs.
4. Configure at least one **Server Secret** (under Cloudflare Pages > Settings > Environment variables, **never** prefixed with `VITE_`):
   - Resend: `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`
   - Telegram: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
   - Optional KV binding: `INQUIRIES_KV` (see `wrangler.toml`)
   - Optional anti-bot: `TURNSTILE_SECRET_KEY`
