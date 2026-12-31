import type { Metadata } from "next";
import { DocsPage } from "@/components/docs/DocsPage";
import { firstDoc } from "@/lib/docs";
import { readDoc } from "@/lib/docs-content";

export function generateMetadata(): Metadata {
  const { title, lead } = readDoc(firstDoc);
  return { title: `${title} | Carbonide docs`, description: lead };
}

export default function Page() {
  return <DocsPage slug={firstDoc} />;
}
