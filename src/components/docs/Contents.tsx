"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/docs-content";

/** "On this page". Marks the heading that the reader is at. */
export function Contents({ headings, edit }: { headings: Heading[]; edit: string }) {
  const [current, setCurrent] = useState<string | undefined>(headings[0]?.id);

  useEffect(() => {
    const look = () => {
      const isAtEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = headings.filter(({ id }) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        return top !== undefined && top < 140;
      });
      setCurrent((isAtEnd ? headings.at(-1) : (passed.at(-1) ?? headings[0]))?.id);
    };
    look();
    window.addEventListener("scroll", look, { passive: true });
    window.addEventListener("resize", look);
    return () => {
      window.removeEventListener("scroll", look);
      window.removeEventListener("resize", look);
    };
  }, [headings]);

  return (
    <nav className="contents" aria-label="On this page">
      <div>
        <strong>On this page</strong>
        <ul>
          {headings.map(({ id, text }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={id === current ? "location" : undefined}>
                {text}
              </a>
            </li>
          ))}
        </ul>
        <a href={edit}>Edit this page on GitHub</a>
      </div>
    </nav>
  );
}
