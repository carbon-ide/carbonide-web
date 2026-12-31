"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { excerpt, searchDocs, type SearchEntry } from "@/lib/docs";

/** The text with the words that were looked for in bold. */
function Found({ text, query }: { text: string; query: string }) {
  const words = query
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (words.length === 0) return text;
  return text
    .split(new RegExp(`(${words.join("|")})`, "gi"))
    .map((part, index) => (index % 2 ? <mark key={index}>{part}</mark> : part));
}

export function Search() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [query, setQuery] = useState("");
  const [at, setAt] = useState(0);
  const results = searchDocs(entries ?? [], query);

  const open = async () => {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    if (entries) return;
    setFailed(false);
    try {
      const answer = await fetch("/docs/search.json");
      if (!answer.ok) throw new Error(answer.statusText);
      setEntries(await answer.json());
    } catch {
      setFailed(true);
    }
  };
  const close = () => dialog.current?.close();

  const openLatest = useRef(open);
  useEffect(() => {
    openLatest.current = open;
  });
  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        void openLatest.current();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (entry: SearchEntry | undefined) => {
    if (!entry) return;
    close();
    router.push(entry.href);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      if (results.length > 0) setAt((at + step + results.length) % results.length);
    } else if (event.key === "Enter" && !event.nativeEvent.isComposing) {
      event.preventDefault();
      go(results[at]);
    }
  };

  let message = "";
  if (failed) message = "The search did not load. Close it and try again.";
  else if (query.trim() && entries && results.length === 0)
    message = `Nothing in the docs matches “${query.trim()}”.`;

  return (
    <>
      <button type="button" className="search-field" onClick={open}>
        <span>Search the docs</span>
        <kbd>Ctrl K</kbd>
      </button>
      <dialog
        ref={dialog}
        className="search"
        aria-label="Search the docs"
        onClose={() => {
          setQuery("");
          setAt(0);
        }}
        onClick={(event) => event.target === dialog.current && close()}
      >
        <div className="search-top">
          <input
            autoFocus
            role="combobox"
            aria-label="Search the docs"
            aria-expanded={results.length > 0}
            aria-controls="search-results"
            aria-activedescendant={results[at] ? `result-${at}` : undefined}
            autoComplete="off"
            spellCheck={false}
            placeholder="Search the docs"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setAt(0);
            }}
            onKeyDown={onKeyDown}
          />
          <button type="button" onClick={close}>
            <kbd>Escape</kbd>
          </button>
        </div>
        <ul id="search-results" role="listbox" aria-label="Results">
          {results.map((entry, index) => (
            <li
              key={entry.href}
              id={`result-${index}`}
              role="option"
              aria-selected={index === at}
              ref={(item) => {
                if (index === at) item?.scrollIntoView?.({ block: "nearest" });
              }}
              onMouseMove={() => index !== at && setAt(index)}
              onClick={() => go(entry)}
            >
              <strong>{entry.heading}</strong>
              <span>{entry.page}</span>
              <p>
                <Found text={excerpt(entry.text, query)} query={query} />
              </p>
            </li>
          ))}
        </ul>
        <p className="search-message" role="status">
          {message}
        </p>
        <p className="search-keys" aria-hidden="true">
          <kbd>Up</kbd> <kbd>Down</kbd> to choose <kbd>Enter</kbd> to open
        </p>
      </dialog>
    </>
  );
}
