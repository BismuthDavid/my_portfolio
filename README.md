# David Bismuth — Portfolio

Bilingual (Hebrew RTL / English) portfolio. Next.js 16 (App Router, Cache Components) · TypeScript · Tailwind v4 · Motion.

## Develop
```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /he or /en by browser language
```

## Content
All copy lives in `src/content/he.ts` and `src/content/en.ts` (typed by `src/content/types.ts`).
Add a project there and it gets a card on the home page, a case-study page, and a sitemap entry.
Project visuals in `src/components/project-visual.tsx` are illustrative sketches with sample data only.

## Deploy (Docker + Caddy)
```bash
cp .env.example .env   # set DOMAIN and (optionally) SMTP for the contact form
docker compose up -d --build
```
Without SMTP settings the contact form answers 503 and points visitors to LinkedIn.
