# carbonide-web

Marketing landing (and future cloud surface) for [Carbonide](https://carbonide.dev).

| Surface | Repo |
|---------|------|
| Open-source IDE | [`carbonide`](https://github.com/carbon-ide/carbonide) (and sister crates) |
| Landing / cloud web | **this repo** → [carbonide.dev](https://carbonide.dev) |

## Stack

Next.js App Router, TypeScript, one plain stylesheet (`src/app/globals.css`). No Tailwind.

The page is rendered on the server. `src/lib/landing.ts` adds the demo, its shell, the penguin and the mode button in the browser.

## Develop

```bash
npm install
npm run dev
npm test
```

## Fonts

Spline Sans Mono, loaded through `next/font`, so the site serves the font itself.

## Calls to action

Carbonide is open source from day 1. The primary button is **View on GitHub** and links to https://github.com/carbon-ide/carbonide-app. **See how it works** scrolls down the page. Do not add a waitlist, email capture, or early access. The only form is the shell of the demo, which sends nothing.

## Deploy

Vercel, project `carbonide-web`.
