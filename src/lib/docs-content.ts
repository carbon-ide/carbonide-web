import { readFileSync } from "node:fs";
import { join } from "node:path";
import { lexer, type Token, type Tokens } from "marked";
import { docsHref, docsPages, type SearchEntry } from "./docs";

export type Heading = { id: string; text: string; depth: number };
export type Doc = {
  slug: string;
  title: string;
  lead: string;
  body: Token[];
  /** The headings that "On this page" lists. */
  contents: Heading[];
};

export function headingId(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Marked leaves entities as they are, and the docs need only the numbered ones. */
export function decode(text: string): string {
  return text.replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(+code));
}

/** The words of a token without any formatting. */
export function plainText(token: Token): string {
  switch (token.type) {
    case "html":
    case "space":
      return "";
    case "image":
    case "code":
    case "codespan":
      return token.text;
    case "list":
      return (token as Tokens.List).items.map(plainText).join(" ");
    case "table": {
      const { rows } = token as Tokens.Table;
      return rows
        .flat()
        .map(({ tokens }) => tokens.map(plainText).join(""))
        .join(" ");
    }
    default: {
      const between = token.type === "blockquote" ? " " : "";
      return "tokens" in token && token.tokens
        ? token.tokens.map(plainText).join(between)
        : decode("text" in token ? token.text : "");
    }
  }
}

export function parseDoc(slug: string, markdown: string): Doc {
  const [title, lead, ...body] = lexer(markdown).filter(
    ({ type }) => type !== "space",
  );
  if (title?.type !== "heading" || title.depth !== 1)
    throw new Error(`${slug}.md must start with a title`);
  if (lead?.type !== "paragraph")
    throw new Error(`${slug}.md needs one paragraph below its title`);
  return {
    slug,
    title: plainText(title),
    lead: plainText(lead),
    body,
    contents: body
      .filter((token) => token.type === "heading" && token.depth === 2)
      .map((token) => {
        const text = plainText(token);
        return { id: headingId(text), text, depth: 2 };
      }),
  };
}

export function readDoc(slug: string): Doc {
  const file = join(process.cwd(), "content", "docs", `${slug}.md`);
  return parseDoc(slug, readFileSync(file, "utf8"));
}

/** Everything that the search looks through: one entry for each heading. */
export function searchEntries(): SearchEntry[] {
  return docsPages.flatMap(({ slug, name }) => {
    const { lead, body } = readDoc(slug);
    const href = docsHref(slug);
    const entries: SearchEntry[] = [{ href, page: name, heading: name, text: lead }];
    for (const token of body) {
      const text = plainText(token);
      if (token.type === "heading")
        entries.push({ href: `${href}#${headingId(text)}`, page: name, heading: text, text: "" });
      else {
        const entry = entries[entries.length - 1];
        entry.text = `${entry.text} ${text}`.replace(/\s+/g, " ").trim();
      }
    }
    return entries;
  });
}
