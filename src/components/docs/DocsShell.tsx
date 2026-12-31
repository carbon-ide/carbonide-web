"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { docsGroups, docsHref } from "@/lib/docs";
import { Zones } from "../Blueprint";
import { Logo } from "../Logo";
import { ModeButton } from "../ModeButton";
import { SiteLinks } from "../SiteLinks";
import { Search } from "./Search";

/** What stays on screen from page to page: the header, the sidebar and the footer. */
export function DocsShell({ children }: { children: ReactNode }) {
  const path = usePathname();
  const [hasMenu, setHasMenu] = useState(false);
  return (
    <div className="docs">
      <a className="skip" href="#article">
        Skip to the text
      </a>
      <header>
        <Zones />
        <div className="in bar">
          <Link className="logo" href="/" aria-label="Carbonide">
            <Logo />
          </Link>
          <Search />
          <nav className="site-links" aria-label="Main">
            <SiteLinks from="docs" />
          </nav>
          <ModeButton />
          <button
            type="button"
            className="menu-button"
            aria-expanded={hasMenu}
            aria-controls="docs-menu"
            onClick={() => setHasMenu(!hasMenu)}
          >
            {hasMenu ? "close" : "menu"}
          </button>
        </div>
      </header>
      <div className={hasMenu ? "in columns-3 has-menu" : "in columns-3"}>
        <nav className="side" id="docs-menu" aria-label="Docs">
          <div>
            {docsGroups.map(({ name, pages }) => (
              <div key={name}>
                <strong>{name}</strong>
                <ul>
                  {pages.map(([slug, label]) => (
                    <li key={slug}>
                      <Link
                        href={docsHref(slug)}
                        aria-current={path === docsHref(slug) ? "page" : undefined}
                        onClick={() => setHasMenu(false)}
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="side-links">
              <SiteLinks from="docs" />
            </div>
          </div>
        </nav>
        {children}
      </div>
      <footer>
        <div className="in bar">
          <span className="logo">
            <Logo />
          </span>
          <SiteLinks from="docs" />
        </div>
      </footer>
    </div>
  );
}
