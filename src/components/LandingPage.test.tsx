import {
  act,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { githubRepoUrl } from "@/lib/copy";
import { features } from "@/lib/features";
import { LandingPage } from "./LandingPage";

let calm = false;
let seen: (inView: boolean) => void;
class Observer {
  constructor(tell: (entries: { isIntersecting: boolean }[]) => void) {
    seen = (isIntersecting) => act(() => tell([{ isIntersecting }]));
  }
  observe() {}
  disconnect() {}
}

const type = (command: string) => {
  const input = screen.getByRole("textbox", { name: "Type a command" });
  fireEvent.change(input, { target: { value: command } });
  fireEvent.submit(input);
};
const shell = () => screen.getByRole("log", { name: "Shell output" });
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }));
/** Each step sets the timer of the one after it, so go in small steps. */
const wait = (seconds: number) => {
  for (let i = 0; i < seconds * 10; i++)
    act(() => vi.advanceTimersByTime(100));
};

describe("LandingPage", () => {
  beforeEach(() => {
    calm = false;
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: calm }));
    vi.stubGlobal("IntersectionObserver", Observer);
    delete document.documentElement.dataset.mode;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("shows the headline and links to the repository", () => {
    render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Lead your agents",
    );
    for (const link of screen.getAllByRole("link", { name: "View on GitHub" }))
      expect(link).toHaveAttribute("href", githubRepoUrl);
  });

  it("points every link inside the page at a part that exists", () => {
    render(<LandingPage />);
    for (const link of document.querySelectorAll('a[href^="#"]'))
      expect(document.querySelector(link.getAttribute("href")!)).not.toBeNull();
  });

  it("has a piece of ice per feature and says which ones come later", () => {
    render(<LandingPage />);
    for (const { name, soon, note } of features) {
      const ice = screen.getByRole("button", {
        name: soon ? `${name}, soon` : name,
      });
      expect(ice).toHaveAccessibleDescription(note);
    }
    expect(features.filter(({ soon }) => soon).map(({ id }) => id)).toEqual([
      "preview",
      "infrastructure",
    ]);
  });

  it("opens one note at a time by touch, and closes it again", () => {
    render(<LandingPage />);
    const tap = (name: string) => {
      const ice = screen.getByRole("button", { name });
      fireEvent.pointerDown(ice, { pointerType: "touch" });
      fireEvent.click(ice);
      return ice;
    };
    const source = tap("Open source");
    expect(source).toHaveAttribute("aria-expanded", "true");
    const context = tap("Human context");
    expect(source).toHaveAttribute("aria-expanded", "false");
    expect(context).toHaveAttribute("aria-expanded", "true");
    tap("Human context");
    expect(context).toHaveAttribute("aria-expanded", "false");
  });

  it("plays the plan by itself, and builds it when nobody answers", () => {
    render(<LandingPage />);
    seen(true);
    expect(screen.queryByText("Does this look right?")).toBeNull();
    wait(11);
    expect(screen.getByText("Does this look right?")).toBeVisible();
    wait(9 + 8);
    expect(screen.getByText("Your saved page is ready.")).toBeVisible();
  });

  it("waits for the visitor once they press a button", () => {
    render(<LandingPage />);
    seen(true);
    wait(11);
    press("Change it");
    wait(60);
    expect(screen.getByText("Does this look right?")).toBeVisible();
    expect(screen.queryByText("getSaved()")).toBeNull();
    press("Yes, build it");
    wait(60);
    press("Undo");
    expect(screen.queryByText("SaveButton")).toBeNull();
    expect(screen.getByRole("button", { name: "Play again" })).toBeVisible();
  });

  it("stops while it is out of view", () => {
    render(<LandingPage />);
    seen(true);
    wait(1);
    seen(false);
    wait(60);
    expect(screen.queryByText("Does this look right?")).toBeNull();
  });

  it("skips the motion when the visitor asked for less of it", () => {
    calm = true;
    render(<LandingPage />);
    press("Yes, build it");
    expect(screen.getByText("Your saved page is ready.")).toBeVisible();
    expect(vi.getTimerCount()).toBe(0);
  });

  it("answers in the shell, also to built-in object names", () => {
    render(<LandingPage />);
    type("features");
    expect(within(shell()).getByText(/preview \(soon\)/)).toBeVisible();
    type("constructor");
    expect(shell()).toHaveTextContent("constructor: not a command here");
    type("clear");
    expect(shell()).toBeEmptyDOMElement();
  });

  it("switches between dark and light", () => {
    render(<LandingPage />);
    press("Switch light or dark");
    expect(document.documentElement.dataset.mode).toBe("light");
    type("theme");
    expect(document.documentElement.dataset.mode).toBe("dark");
  });

  it("stops its timers when it leaves the page", () => {
    const { unmount } = render(<LandingPage />);
    seen(true);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
