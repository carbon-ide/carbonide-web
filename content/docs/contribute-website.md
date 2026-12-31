# Work on the website

carbonide-web is carbonide.dev, including these docs. It is a Next.js app with one plain stylesheet for each part.

## Run it

The site opens at `localhost:3000`.

```terminal
git clone https://github.com/carbon-ide/carbonide-web.git
cd carbonide-web
npm install
npm run dev
```

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site and reloads it while you edit |
| `npm test` | Runs the tests |
| `npm run lint` | Checks the code style |
| `npm run build` | Builds the site for production |

## Where things are

| Path | What it is |
| --- | --- |
| `content/docs` | The text of these docs, one Markdown file per page |
| `src/lib/docs.ts` | The order of the docs in the sidebar |
| `src/app/globals.css` | The styles of the site. The colors for dark and light are at the top |
| `src/app/docs/docs.css` | The styles of the docs |
| `src/lib/copy.ts` | The tagline, the install commands and the GitHub address |
| `src/lib/features.ts` | The six features, and which ones are marked as coming soon |
| `src/components` | The parts of the pages |

## Change the docs

Every page has the link **Edit this page on GitHub**. It opens the text of that page, so you can fix a sentence without running the site.

When a change to the app makes a page wrong, update that page together with the change.

1. Write the text in `content/docs`. The first heading is the title, and the first paragraph is the introduction.
2. For a new page, add its file name to `src/lib/docs.ts`.
3. Run `npm test`. It checks that every page is in the sidebar and that every link leads somewhere.

## Rules for the site

- One font, Spline Sans Mono. The site serves it itself.
- No Tailwind. Use the color variables, so dark and light both work.
- No waitlist and no email form. The main button is **View on GitHub**.
- When a feature marked **soon** ships, remove its mark in `features.ts`.
