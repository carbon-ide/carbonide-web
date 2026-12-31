# carbonide-web

The website of [Carbonide](https://github.com/carbon-ide/carbonide-app), a visual development environment for working with coding agents. It is live at [carbonide.dev](https://carbonide.dev).

The app itself is in [`carbonide-app`](https://github.com/carbon-ide/carbonide-app). To report a problem with the app, use the issues there.

## Stack

Next.js App Router, TypeScript, one plain stylesheet (`src/app/globals.css`). No Tailwind.

The page is rendered on the server and comes to life in the browser.

| File | What it does |
|------|--------------|
| `src/lib/iso.ts` | Turns flat plates into the 3D line drawings |
| `src/lib/map.ts` | The map in the hero: its cards, its lines, and which feature is built where |
| `src/lib/features.ts` | The six features: name, title, description, and `soon` for the ones that are not in the app yet |
| `src/components/Blueprint.tsx` | The drafting marks: border numbers, floor grid, and the penguin with its title block |
| `src/lib/architect.ts` | The steps of "You are the architect": what is asked, planned and built |

When a feature marked `soon` ships, remove the mark in `features.ts` and, for the preview, next to the heading of the architect part.

## Develop

```bash
npm install
npm run dev
npm test
```

## Fonts

Spline Sans Mono, loaded through `next/font`, so the site serves the font itself.

## Calls to action

Carbonide is open source from day 1. The primary button is **View on GitHub** and links to https://github.com/carbon-ide/carbonide-app. **See how it works** scrolls down the page. Do not add a waitlist, email capture, or early access. The only form is the shell in the hero, which sends nothing.

## Deploy

Vercel, project `carbonide-web`.
