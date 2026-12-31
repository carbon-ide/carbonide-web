/** What parts of the page ask each other to do. */

const MODE = "carbonide:mode";

/** Runs before the first paint, so a page opens in the mode that was chosen last. */
export const restoreMode = `try{if(localStorage.getItem("${MODE}")==="light")document.documentElement.dataset.mode="light"}catch{}`;

/** Switches the page between dark and light, and says which one it is now. */
export function switchMode(): "dark" | "light" {
  const root = document.documentElement;
  const next = root.dataset.mode === "light" ? "dark" : "light";
  root.dataset.mode = next;
  try {
    localStorage.setItem(MODE, next);
  } catch {
    // Without storage, the mode lasts until the page is loaded again.
  }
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
