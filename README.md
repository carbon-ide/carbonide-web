# carbonide-web

The website of [Carbonide](https://github.com/carbon-ide/carbonide-app), a desktop app that draws your Next.js project as a map. It is live at [carbonide.dev](https://carbonide.dev).

The app itself is in [`carbonide-app`](https://github.com/carbon-ide/carbonide-app). To report a problem with the app, use the issues there.

## Stack

Next.js App Router, TypeScript, plain stylesheets (`src/app/globals.css`, and `src/app/docs/docs.css` for the docs). No Tailwind.

The page is rendered on the server and comes to life in the browser.

| File | What it does |
|------|--------------|
| `src/lib/iso.ts` | Turns flat plates into the 3D line drawings |
| `src/lib/map.ts` | The map in the hero: its cards, its lines, and which feature is built where |
| `src/lib/features.ts` | The six features: name, title, description, and `soon` for the ones that are not in the app yet |
| `src/components/Blueprint.tsx` | The drafting marks: border numbers, floor grid, and the penguin with its title block |
| `src/lib/architect.ts` | The steps of "You are the architect": what is asked, planned and built |
| `src/components/SiteLinks.tsx` | The links in the header and the footer, for the landing page and the docs |

When a feature marked `soon` ships, remove the mark in `features.ts` and, for the preview, next to the heading of the architect part.

## Docs

The docs at `/docs` are Markdown files in `content/docs`, one for each topic. They become static pages when the site is built.

| File | What it does |
|------|--------------|
| `content/docs/*.md` | The text: a title, one paragraph that sums the page up, then the rest |
| `src/lib/docs.ts` | The order and the names in the sidebar, and the search |
| `src/lib/docs-content.ts` | Reads the Markdown and collects what the search looks through |
| `src/components/docs/Markdown.tsx` | Turns the Markdown into the page |
| `src/components/docs/Figures.tsx` | The drawings. `![Caption](figure:map)` shows the one called `map` |

To add a page, write the file and add it to `docsGroups` in `docs.ts`. Link to other pages by file name, such as `the-map.md#large-projects`, so the links work on GitHub too. `npm test` checks that every page is in the sidebar and that every link leads somewhere.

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
