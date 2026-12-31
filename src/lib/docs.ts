import { githubOrgUrl } from "./copy";

/** The docs in the order of the sidebar: the file name in `content/docs` and the name in the menu. */
export const docsGroups = [
  {
    name: "Start",
    pages: [
      ["quick-start", "Quick start"],
      ["connect-an-agent", "Connect an agent"],
    ],
  },
  {
    name: "Work in Carbonide",
    pages: [
      ["the-map", "The map"],
      ["threads", "Threads"],
      ["write-to-an-agent", "Write to an agent"],
      ["review-changes", "Review changes"],
      ["permissions", "Permissions"],
      ["files-and-search", "Files and search"],
      ["terminal", "Terminal"],
      ["tests", "Tests"],
    ],
  },
  {
    name: "Make it yours",
    pages: [
      ["briefs", "Briefs"],
      ["skills-and-mcp-servers", "Skills and MCP servers"],
      ["themes", "Themes"],
      ["settings", "Settings"],
    ],
  },
  {
    name: "Reference",
    pages: [
      ["shortcuts-and-commands", "Shortcuts and commands"],
      ["limits", "Limits"],
      ["where-data-is-stored", "Where data is stored"],
      ["troubleshooting", "Troubleshooting"],
    ],
  },
  {
    name: "Contribute",
    pages: [
      ["contribute-app", "The app"],
      ["contribute-website", "The website"],
    ],
  },
] as const;

export type DocsLink = { slug: string; name: string; group: string };

export const docsPages: readonly DocsLink[] = docsGroups.flatMap(
  ({ name: group, pages }) =>
    pages.map(([slug, name]) => ({ slug, name, group })),
);

/** The first page is the front page of the docs. */
export const firstDoc = docsPages[0].slug;

export function docsHref(slug: string): string {
  return slug === firstDoc ? "/docs" : `/docs/${slug}`;
}

export function editUrl(slug: string): string {
  return `${githubOrgUrl}/carbonide-web/edit/main/content/docs/${slug}.md`;
}

/** One heading of a page with the text below it. */
export type SearchEntry = {
  href: string;
  page: string;
  heading: string;
  text: string;
};

/** The parts that have every word, with the ones that have it in the heading first. */
export function searchDocs(
  entries: readonly SearchEntry[],
  query: string,
  limit = 8,
): SearchEntry[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const score = ({ page, heading, text }: SearchEntry) => {
    const places = [heading, page, text].map((place) => place.toLowerCase());
    let total = 0;
    for (const word of words) {
      const place = places.findIndex((text) => text.includes(word));
      if (place < 0) return 0;
      total += [9, 4, 1][place];
      if (place === 0 && places[0].startsWith(word)) total += 3;
    }
    return total;
  };
  return entries
    .map((entry) => ({ entry, points: score(entry) }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points)
    .slice(0, limit)
    .map(({ entry }) => entry);
}

/** The piece of the text around the first word that was found. */
export function excerpt(text: string, query: string, length = 76): string {
  const lower = text.toLowerCase();
  const found = query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => lower.indexOf(word))
    .filter((at) => at >= 0);
  const at = found.length > 0 ? Math.min(...found) : 0;
  let start = 0;
  if (at > 40) start = text.indexOf(" ", at - 40) + 1;
  const piece = text.slice(start, start + length);
  const end = start + length < text.length ? piece.lastIndexOf(" ") : -1;
  return `${start > 0 ? "… " : ""}${end > 0 ? `${piece.slice(0, end)} …` : piece}`;
}
