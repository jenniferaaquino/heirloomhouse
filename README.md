# Heirloom House

AI-powered watercolor portrait service. Upload a photo of any home, receive a museum-quality framed watercolor print with a custom address caption — ready to ship.

## What it does

A customer uploads a standard phone photo of a home. The pipeline calls a Gemini / Replicate image model to render a watercolor in ~10 seconds, composites it onto a dimension-locked frame + mat template, typesets the address in italic serif, and queues a print-ready PDF for the fulfillment partner.

Two production lanes share one canonical layout:

| Lane | Volume | Cost / image | Latency |
|------|--------|-------------|---------|
| **Online** (Shopify real-time) | ~100 orders / day | $0.04 | 8–14 s |
| **Offline** (nightly batch) | ~2,000 images / night | $0.02 | < 6 h |

## Features

- **Before/after hero slider** — drag to compare original photo and framed watercolor output
- **How it works** — four-step process overview (upload → AI render → auto-frame → ship)
- **Frame catalog** — 9 frame styles × 4 sizes with live frame/mat preview mockup
- **Live AI configurator** — upload any home photo, pick frame/mat/size, generate a real watercolor via Supabase Edge Function → Gemini, download proof or add to cart
- **Gallery** — grid of nine sample commissions, each in a distinct frame style
- **Dual-lane workflow** — tabbed deep-dive into the online (Replicate/Gemini) and offline (Photoshop batch) tech stacks with step-by-step pipeline
- **Unit economics calculator** — interactive volume slider with real-time margin, COGS, and revenue projections

## Tech stack

| Layer | Choice |
|-------|--------|
| UI framework | React 18 + TypeScript |
| Build | Vite |
| Styling | Tailwind CSS |
| Component library | shadcn/ui (Radix UI) |
| Backend / AI | Supabase Edge Functions → Google Gemini image model |
| Routing | React Router v6 |
| State | React Context + TanStack Query |

## Getting started

```bash
npm install
npm run dev
```

The AI configurator requires a Supabase project with a `generate-watercolor` Edge Function that calls the Gemini image API. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env.local`.

## Print specs

All output targets `300 dpi` at the chosen size. Four sizes are supported:

- **8 × 10 in** — desk / gift
- **11 × 14 in** — standard
- **16 × 20 in** — statement
- **20 × 24 in** — heirloom

## Frame styles

Gallery Black · Natural Oak · American Walnut · Antique Gold · Museum White · Charcoal Linen · Sage Heritage · Ebony Modern · Cherry Estate
