# Murivest M&A Co. Ltd — institutional Next.js website

Production site for **Murivest M&A Co. Ltd** — an independent M&A boutique.
Next.js (App Router) React application with a boardroom-grade content
architecture, photographic hero sections, and an institutional design system:
navy/bone ground, bronze accents only, serif display over sans body, no
gradients, no rounded corners, no stock-people imagery.

Positioning: **"Transactions, run properly."** — *"We hold the process. You
hold the outcome."*

## Identity

One legal name, used uniformly everywhere — wordmark, footer, schema,
metadata. No trading-name variants: **Murivest M&A Co. Ltd**.

## Stack

- Next.js 16, React 19, TypeScript — App Router, pages prerendered
- No CMS: page copy lives in typed TSX/TS modules (`app/**/page.tsx`,
  `content/steps.ts`, `content/formats.ts`, `content/engage-data.ts`);
  research papers in `content/articles/*.ts` with `content/topics.ts`
- Self-hosted fonts via `next/font/local` (Instrument Serif 400, Inter var)
- Images pre-optimised as WebP in `public/images`, served unoptimized
- Contact route: `app/api/contact/route.ts` (JSON + native POST fallback,
  honeypot, size caps, no storage beyond server logs)

## Routes

| Route | Page |
| --- | --- |
| `/` | Home: exact H1, trust bar, board problem, answer, process, illustrative formats, sectors, Capital Threshold Monitor, CTA band |
| `/what-we-do` | Six mandate formats + representative formats + scope |
| `/sectors` | Six sectors with transaction types and regulatory notes |
| `/capital-thresholds` | Signature asset: sourced Kenya capital ladder + SVG chart |
| `/process` | Six-step mandate walk (objectives, gates, deliverables) |
| `/why-murivest` | Model, risk removed, control division, leadership policy, referrals |
| `/confidentiality` | NDA-first, conflicts, scope |
| `/insights` | Seven perspectives + searchable research library + question bank |
| `/contact` | Confidential board diagnostic form (12 fields, 9 categories) |
| `/legal` | Confidentiality, conflicts, scope, privacy, disclaimer, liability |
| `/research/[slug]` | Eight research notes (static params) |

## Copy rules (enforced by `../scripts/validate_next.py`)

- Board-memo tone; banned: startup/lean/hack/growth hype, AI-prose vocabulary,
  capital-raising framing
- One name only: "Murivest & Co." must not appear anywhere
- No client names, figures or dates outside the sourced Kenya capital schedule
  (`/capital-thresholds`, sources cited on page)
- Representative mandate formats are always labelled illustrative

## Commands

```bash
npm run dev     # development on :3000
npm run build   # production build
python3 ../scripts/validate_next.py   # validation suite (needs dev server)
```
