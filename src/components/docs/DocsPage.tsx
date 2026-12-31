import Link from "next/link";
import { docsHref, docsPages, editUrl } from "@/lib/docs";
import { readDoc } from "@/lib/docs-content";
import { Contents } from "./Contents";
import { Markdown } from "./Markdown";

export function DocsPage({ slug }: { slug: string }) {
  const { title, lead, body, contents } = readDoc(slug);
  const at = docsPages.findIndex((page) => page.slug === slug);
  const previous = docsPages[at - 1];
  const next = docsPages[at + 1];
  return (
    <>
      <main className="article" id="article">
        <p className="group">{docsPages[at].group}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <details className="contents-small">
          <summary>On this page</summary>
          <ul>
            {contents.map(({ id, text }) => (
              <li key={id}>
                <a href={`#${id}`}>{text}</a>
              </li>
            ))}
          </ul>
        </details>
        <Markdown tokens={body} />
        <p className="edit-small">
          <a href={editUrl(slug)}>Edit this page on GitHub</a>
        </p>
        <nav className="turn" aria-label="Previous and next page">
          {previous && (
            <Link href={docsHref(previous.slug)} rel="prev">
              <span>Previous</span> {previous.name}
            </Link>
          )}
          {next && (
            <Link href={docsHref(next.slug)} rel="next">
              <span>Next</span> {next.name}
            </Link>
          )}
        </nav>
      </main>
      <Contents headings={contents} edit={editUrl(slug)} />
    </>
  );
}
