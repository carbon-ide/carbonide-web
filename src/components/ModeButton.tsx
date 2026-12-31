"use client";

import { switchMode } from "@/lib/page";

/** Names the mode you get by pressing it. The stylesheet shows the right word. */
export function ModeButton() {
  return (
    <button
      type="button"
      className="mode"
      aria-label="Switch light or dark"
      onClick={switchMode}
    >
      <span className="to-light">light</span>
      <span className="to-dark">dark</span>
    </button>
  );
}
