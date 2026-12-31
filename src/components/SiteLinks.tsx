import Link from "next/link";
import { githubRepoUrl } from "@/lib/copy";

const PARTS = ["features", "architect", "agents"];

/** The links in the header and the footer. From the docs, the parts of the landing page are on another page. */
export function SiteLinks({ from }: { from: "landing" | "docs" }) {
  return (
    <>
      {PARTS.map((part) =>
        from === "landing" ? (
          <a key={part} className="part" href={`#${part}`}>
            {part}
          </a>
        ) : (
          <Link key={part} className="part" href={`/#${part}`}>
            {part}
          </Link>
        ),
      )}
      <Link href="/docs" className={from === "docs" ? "here" : undefined}>
        docs
      </Link>
      <a href={githubRepoUrl}>github</a>
    </>
  );
}
