# Texsaathi waitlist (Next.js)

Next.js 14 (App Router) + TypeScript + Tailwind. The hero's right side is a real-time 3D scene
(react-three-fiber): a glowing trade-network globe with gold city nodes and routes, encircled by
gold and teal fabric ribbons and orbiting rolls of fabric. It tilts with the mouse or finger.

## Run
```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Google Sheet signups
1. Open `apps-script/Code.gs`, follow the steps in its header, deploy as a web app.
2. Put the URL in `.env.local` as `NEXT_PUBLIC_SHEET_ENDPOINT`.
Each signup gets a referral code (`TEX501`...) and queue position; `?ref=CODE` credits the referrer.
Campaign tracking: add `?src=tradefair` (shows a badge) or `?utm_source=...` to ad / QR links.

## Structure
- `app/` layout (fonts, metadata) and page
- `components/Hero.tsx` form + thank-you/referral state
- `components/HeroVisual.tsx` + `HeroScene.tsx` the 3D scene (client-only, pauses off-screen)
- `lib/i18n.ts` six-language strings (EN, Hindi, Gujarati, Marathi, Tamil, Telugu)

## Before launch
Replace placeholders: "500+ businesses joined", the FAQ/founder copy, the WhatsApp number, privacy/terms links.
