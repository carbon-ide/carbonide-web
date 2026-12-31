import type { Metadata } from "next";
import { DocsPage } from "@/components/docs/DocsPage";
import { docsPages, firstDoc } from "@/lib/docs";
import { readDoc } from "@/lib/docs-content";

type Props = { params: Promise<{ slug: string }> };

/** Only the pages in the sidebar exist, and all of them are made at build time. */
export const dynamicParams = false;

export function generateStaticParams() {
  return docsPages
    .filter(({ slug }) => slug !== firstDoc)
    .map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, lead } = readDoc((await params).slug);
  return { title: `${title} | Carbonide docs`, description: lead };
}

export default async function Page({ params }: Props) {
  return <DocsPage slug={(await params).slug} />;
}
