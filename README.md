# AEGIS Labs

Independent innovation studio building digital ecosystems for communities, education, and competitive gaming.

## Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animation:** Framer Motion
- **Fonts:** Fraunces (display), Inter (body), IBM Plex Mono (data/labels)
- **Deployment:** Vercel

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

### Via Vercel CLI

```bash
npx vercel --prod
```

### Via Vercel Dashboard

Push the repo to GitHub and import it at [vercel.com/new](https://vercel.com/new). No environment variables are required unless you wire up an email API for the contact form.

## Project structure

```
app/              — routes, layout, global styles
components/
  layout/         — Navbar, Footer
  sections/       — Hero, About, WhatWeDo, Projects, Stats, etc.
  ui/             — Divider, Button, SectionHeading
lib/data.ts       — single source of truth for projects, timeline, stats
public/           — favicon, Open Graph image
```
