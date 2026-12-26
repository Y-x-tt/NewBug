# NewBug — Digital Agency Website (`newbug-production.pages.dev`)

Production bilingual (Arabic default RTL + English LTR) website for **NewBug**, built with **React 19, TypeScript, Vite 8, Vanilla CSS, Framer Motion**, and **Cloudflare Pages Functions**.

## Key Features

- **Bilingual RTL/LTR Engine**: Arabic default (`dir="rtl"`), English (`dir="ltr"`), persistent via `localStorage`, updating document metadata, headings, forms, and validation messages across every route.
- **Responsive Mobile-First Layout (320px–1280px+)**: Verified without horizontal overflow or clipped content in both Arabic (RTL) and English (LTR).
- **Centralized Contact Configuration (`src/config/site.ts`)**: Single source of truth for WhatsApp, Telegram, Email, Instagram, and future social profiles (`facebookUrl`, `linkedinUrl`, `xUrl`, `githubUrl`), overridable via `VITE_*` env vars.
- **Glassmorphic Animated Inquiry Card (`/contact`)**: 3-step wizard with floating labels, live brief completion meter, morphing submit button (idle → spinner → checkmark), and 3D card flip confirmation receipt on real server success (never fakes success on errors or unconfigured backends).
- **Cloudflare Pages Backend (`functions/api/inquiry.ts`)**: Payload size limit (32 KB), sanitization, honeypot spam trap, optional Turnstile verification (`remoteip`), 405 handlers, `X-Content-Type-Options: nosniff`, and Resend / Telegram Bot API / KV delivery support.
- **SEO, Performance & Security**: Dynamic route metadata, `sitemap.xml`, `robots.txt`, JSON-LD `Organization` with `contactPoint`/`sameAs`, optimized progressive images (`1200x675` / `1200x630` OG banner), route lazy-loading code splitting, and hardened `_headers` (HSTS, COOP, CORP, strict CSP).

## Development & Build

```bash
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

## Deploy to Cloudflare Pages (`newbug-production.pages.dev`)

1. Production branch: `newbug-production`.
2. Build command: `npm run build` | Output directory: `dist`.
3. Optional **Frontend** overrides (see `.env.example`): `VITE_CONTACT_EMAIL`, `VITE_WHATSAPP_NUMBER`, `VITE_TELEGRAM_HANDLE`, `VITE_INSTAGRAM_URL`, `VITE_FACEBOOK_URL`, `VITE_LINKEDIN_URL`, `VITE_X_URL`, `VITE_GITHUB_URL`, `VITE_TURNSTILE_SITE_KEY`.
4. Required **Server Secrets** for live `/api/inquiry` delivery (Cloudflare Pages → Settings → Environment variables, **never** prefixed with `VITE_`):
   - **Resend**: `RESEND_API_KEY`, `INQUIRY_TO_EMAIL`, `INQUIRY_FROM_EMAIL`
   - **Telegram**: `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
   - **Optional KV Binding**: `INQUIRIES_KV` (see `wrangler.toml`)
   - **Optional Turnstile**: `TURNSTILE_SECRET_KEY` (paired with `VITE_TURNSTILE_SITE_KEY`)
