# Srish Kulkarni — Atelier

Portfolio site for nine software products, each built around one person's real problem.

**Live:** https://srish-kulkarni.vercel.app

## The collection

| N° | Piece | Live |
|---|---|---|
| 01 | Sutranet — strategy advisor drawing on 23 business authors | [sutranet.vercel.app](https://sutranet.vercel.app) |
| 02 | Funding Radar — morning funding-news scan and draft outreach | by invitation |
| 03 | Aangan Concierge — voice agent for a design studio | [aangan-concierge.vercel.app](https://aangan-concierge.vercel.app) |
| 04 | Matchflix — two people, one film | [matchflix-red.vercel.app](https://matchflix-red.vercel.app) |
| 05 | HireUp — rubric-based CV screening | [soft-taffy-6a9a78.netlify.app](https://soft-taffy-6a9a78.netlify.app) |
| 06 | Market Signal Triage — hackathon, Squad 14 | [market-workflow-mesa20.vercel.app](https://market-workflow-mesa20.vercel.app) |
| 07 | Tata 1mg Assistant — medicine chatbot with safety rules | [udify.app](https://udify.app/chat/3balq2tdZij9v350) |
| 08 | Founderbot — Telegram notes to LinkedIn drafts | [founderbot-one.vercel.app](https://founderbot-one.vercel.app) |
| 09 | Group Trip Planner — fair date-picking for groups | resting · request it on the site |

## How the site works

- **Next.js 16** on Vercel. Every page is prerendered; only the two API routes run on demand.
- **Engravings** are generated as SVG line-work at build time (`lib/engrave.ts`), one motif per piece, and plotted as you scroll using CSS scroll-driven animations. All motion stops under reduced-motion settings.
- **Request it**: resting pieces can be requested. `app/api/requests` stores one request per visitor (a salted hash of IP and browser; the raw IP is never stored) in Neon Postgres and returns public counts. `app/api/notify` stores an optional email to notify when a piece returns; no endpoint ever returns emails.
- Content for all nine pieces lives in `lib/projects.ts`.

## Run locally

```bash
npm install
cp .env.example .env.local   # add DATABASE_URL and REQUEST_SALT
npm run dev
```

Type check with `npm run typecheck`; production build with `npm run build`.
