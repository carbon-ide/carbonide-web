import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { githubRepoUrl } from "@/lib/copy";
import { LandingPage } from "./LandingPage";

const type = (command: string) => {
  const input = screen.getByRole("textbox", { name: "Type a command" });
  fireEvent.change(input, { target: { value: command } });
  fireEvent.submit(input);
};
const shell = () => screen.getByRole("log", { name: "Shell output" });

describe("LandingPage", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("matchMedia", () => ({ matches: false }));
    delete document.documentElement.dataset.mode;
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("shows the headline and links to the repository", () => {
    render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Keep up with your agents",
    );
    for (const link of screen.getAllByRole("link", { name: "View on GitHub" }))
      expect(link).toHaveAttribute("href", githubRepoUrl);
  });

  it("points every link inside the page at a part that exists", () => {
    render(<LandingPage />);
    for (const link of document.querySelectorAll('a[href^="#"]'))
      expect(document.querySelector(link.getAttribute("href")!)).not.toBeNull();
  });

  it("accepts the change once", () => {
    render(<LandingPage />);
    type("accept");
    expect(shell()).toHaveTextContent("accepted. 1 file changed");
    expect(screen.getByRole("button", { name: "Accept" })).toBeDisabled();
    type("discard");
    expect(shell()).toHaveTextContent("nothing to discard. type run");
  });

  it("runs the agent again up to the review", () => {
    render(<LandingPage />);
    type("discard");
    type("run");
    type("accept");
    expect(shell()).toHaveTextContent("the agent is still working");
    act(() => vi.advanceTimersByTime(8000));
    expect(screen.getByRole("button", { name: "Accept" })).toBeEnabled();
  });

  it("answers cat, unknown commands and built-in object names", () => {
    render(<LandingPage />);
    type("cat button");
    expect(shell()).toHaveTextContent("components/Button.tsx");
    type("constructor");
    expect(shell()).toHaveTextContent("constructor: not a command here");
  });

  it("switches between dark and light", () => {
    render(<LandingPage />);
    fireEvent.click(
      screen.getByRole("button", { name: "Switch light or dark" }),
    );
    expect(document.documentElement.dataset.mode).toBe("light");
    type("theme");
    expect(document.documentElement.dataset.mode).toBe("dark");
  });

  it("stops its timers when it leaves the page", () => {
    const { unmount } = render(<LandingPage />);
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
