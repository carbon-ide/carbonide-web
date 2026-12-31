import { readdirSync } from "node:fs";
import { join } from "node:path";
import { walkTokens, type Token } from "marked";
import { describe, expect, it } from "vitest";
import { docsHref, docsPages, excerpt, searchDocs, type SearchEntry } from "./docs";
import { headingId, parseDoc, plainText, readDoc, searchEntries } from "./docs-content";
import { figures } from "@/components/docs/Figures";
import { resolveLink } from "@/components/docs/Markdown";

const slugs = docsPages.map(({ slug }) => slug);

function find(slug: string, type: string): Token[] {
  const found: Token[] = [];
  walkTokens(readDoc(slug).body, (token) => {
    if (token.type === type) found.push(token);
  });
  return found;
}
const headings = (slug: string) =>
  find(slug, "heading").map((token) => headingId(plainText(token)));

describe("the docs", () => {
  it("lists every file in the sidebar, once", () => {
    const files = readdirSync(join(process.cwd(), "content", "docs"));
    expect(files.sort()).toEqual(slugs.map((slug) => `${slug}.md`).sort());
  });

  it.each(slugs)("gives each heading of %s its own address", (slug) => {
    const ids = headings(slug);
    expect(ids).not.toContain("");
    expect(ids).toEqual([...new Set(ids)]);
  });

  it.each(slugs)("has no broken links on %s", (slug) => {
    const places = new Set(
      slugs.flatMap((page) => [
        docsHref(page),
        ...headings(page).map((id) => `${docsHref(page)}#${id}`),
      ]),
    );
    for (const token of find(slug, "link")) {
      const { href } = token as { href: string } & Token;
      if (/^https:\/\//.test(href)) continue;
      const link = resolveLink(href);
      expect(places, `${href} on ${slug}`).toContain(
        link.startsWith("#") ? docsHref(slug) + link : link,
      );
    }
  });

  it.each(slugs)("has a drawing for every figure on %s", (slug) => {
    for (const token of find(slug, "image")) {
      const { href } = token as { href: string } & Token;
      expect(Object.keys(figures).map((name) => `figure:${name}`)).toContain(href);
    }
  });

  it("does not take a page without a title or a first paragraph", () => {
    expect(() => parseDoc("page", "Text")).toThrow("page.md must start with a title");
    expect(() => parseDoc("page", "# Title\n\n## Part")).toThrow("page.md needs one paragraph");
  });
});

describe("the search", () => {
  const entry = (heading: string, text: string, page = "Page"): SearchEntry => ({
    href: `/docs/${heading}`,
    page,
    heading,
    text,
  });

  it("puts a match in the heading above one in the text", () => {
    const entries = [entry("Other", "about themes"), entry("Themes", "colors")];
    expect(searchDocs(entries, "themes").map(({ heading }) => heading)).toEqual(["Themes", "Other"]);
  });

  it("needs every word, and finds nothing without one", () => {
    const entries = [entry("Themes", "colors")];
    expect(searchDocs(entries, "THEMES colors")).toHaveLength(1);
    expect(searchDocs(entries, "themes missing")).toEqual([]);
    expect(searchDocs(entries, "  ")).toEqual([]);
  });

  it("points only to headings that exist", () => {
    const places = slugs.flatMap((slug) => [
      docsHref(slug),
      ...headings(slug).map((id) => `${docsHref(slug)}#${id}`),
    ]);
    expect(searchEntries().map(({ href }) => href)).toEqual(places);
  });

  it("shows the text around the match", () => {
    const text = `${"before ".repeat(30)}needle ${"after ".repeat(30)}`;
    const piece = excerpt(text, "needle");
    expect(piece).toMatch(/^… .*needle.* …$/);
    expect(piece.length).toBeLessThan(100);
    expect(excerpt("Short text", "missing")).toBe("Short text");
  });
});
