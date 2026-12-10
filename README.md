# BABAYOGA — Yoga & Pilates Partner Platform

A frontend-only React + Vite + Tailwind CSS v4 site for the BABAYOGA Pilates
partner platform: class schedule and booking, instructor onboarding, venue
partnering, and pricing.

## Run locally

Prerequisites: Node.js 18+

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build & deploy

```bash
npm run build
npm run preview   # preview the production build
npm run lint      # typecheck (tsc --noEmit)
```

Deploy `dist/` to any static host. `vercel.json` ships security headers
(Content-Security-Policy, HSTS, nosniff, frame denial, Referrer-Policy,
Permissions-Policy) for Vercel deployments.

## Notes

- No environment variables or API keys are required — there is no backend
  and no secrets in this repo. Bookings are stored client-side only
  (personal details such as email/phone/medical notes are kept in memory
  and never written to `localStorage`).
- Never commit real credentials. `.env*` files are git-ignored.
