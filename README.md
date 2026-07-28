# CK Bookkeeping Services, LLC — Marketing Site

Single-page marketing site for CK Bookkeeping Services, LLC (Christine Kirk, Certified QuickBooks ProAdvisor — Castle Rock, CO, remote nationwide).

Built with Next.js 15 (App Router), React 19, and Framer Motion. One global stylesheet, no CSS framework. Fonts are self-hosted via `next/font` (Newsreader, Libre Franklin, Spline Sans Mono).

## Development

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

## Production

```bash
pnpm build
pnpm start
```

## Routes

- `/` — the site, with entrance/scroll animation (respects `prefers-reduced-motion`)
- `/capture` — identical page rendered animation-free; used for screenshot tooling, audits, and Lighthouse runs (noindex)

## Before launch

- Replace the three placeholder testimonials with real client quotes.
- Confirm pricing tiers ($349 / $649 / $1,149 are placeholder anchors).
- Add Christine's portrait and the official Intuit ProAdvisor badge to the About card.
- Wire the contact form to a real endpoint (Formspree or a Next API route) and/or put a Calendly link behind the booking CTAs. The current form opens a pre-filled email (mailto) and stores nothing.
