/** What parts of the page ask each other to do. */

/** Switches the page between dark and light, and says which one it is now. */
export function switchMode(): "dark" | "light" {
  const root = document.documentElement;
  const next = root.dataset.mode === "light" ? "dark" : "light";
  root.dataset.mode = next;
  return next;
}

const PLAY = "carbonide:play";

/** Scrolls to the architect part and plays it from the start. */
export function playArchitect() {
  document.getElementById("architect")?.scrollIntoView?.();
  window.dispatchEvent(new Event(PLAY));
}

export function onPlayArchitect(play: () => void): () => void {
  window.addEventListener(PLAY, play);
  return () => window.removeEventListener(PLAY, play);
}
