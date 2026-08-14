# Willow & Sage — Frontend

Next.js 14 marketing site + chat widget + admin dashboard for the spa booking
platform. Deploy target: **Vercel**.

## Stack

- Next.js 14 (App Router) + TypeScript + Tailwind
- Socket.io client (booking chat)
- Stripe Elements (deposit form inside the chat)
- JWT session cookie for `/admin` (no localStorage)

## Local

```bash
npm install
cp .env.example .env.local
npm run dev
```

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_API_URL` | Backend base URL (no trailing slash) |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_…`) |

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Landing |
| `/services` | Full menu + pricing |
| `/about` | Story + team |
| `/admin` | Dashboard (login-gated) |
| `/admin/appointments` | Appointments list |
| `/admin/slots` | Availability manager |

SEO: metadata + Open Graph, `sitemap.xml`, `robots.txt` (disallows `/admin`).
Error and loading UI via `error.tsx` / `loading.tsx`.

## Deploy to Vercel

1. New Vercel project → Root Directory = `frontend`
2. Set the env vars above to production values
3. Set `src/config/business.ts` → `siteUrl` to the live domain
4. Deploy (`vercel.json` is already present)

CORS: the backend's `CLIENT_ORIGIN` must include the exact Vercel URL
(e.g. `https://your-app.vercel.app` and the custom domain).

## Re-skinning

| What | File |
|------|------|
| Name, address, hours, phone, site URL | `src/config/business.ts` |
| Colors / fonts | `tailwind.config.ts` |
| Marketing service copy | `src/data/services.ts` |
| Testimonials | `src/data/testimonials.ts` |
