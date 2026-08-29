# Basis — finance landing page

A fintech landing page built with Next.js 14 (App Router), Tailwind CSS,
and a hand-rolled Three.js hero: a wireframe terrain that stands in for a
live yield curve, colored by "height" from ink → brass → teal and driven
by an animation loop (with a static fallback for `prefers-reduced-motion`).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/page.tsx` — composes the page from the sections below
- `components/Hero3D.tsx` — the Three.js scene (plain `three`, no
  React-three-fiber, so it's easy to read top to bottom)
- `components/Hero.tsx`, `Nav.tsx`, `MetricsTicker.tsx`, `Features.tsx`,
  `Process.tsx`, `Proof.tsx`, `CTAFooter.tsx` — page sections
- `tailwind.config.ts` — the design tokens (colors, fonts)

## Deploy

Push to GitHub and import the repo at https://vercel.com/new — no config
needed, it's a stock Next.js app.

## Notes for reuse

- Swap the copy in each component (`Basis`, the metrics, the quote) for
  your own product.
- `Hero3D.tsx`'s `heightAt()` function is the whole "look" of the terrain —
  tweak the sine frequencies/amplitudes there to change its character.
- Terrain resolution drops automatically on small viewports
  (`segments = isSmall ? 46 : 72`) to keep mobile smooth.
