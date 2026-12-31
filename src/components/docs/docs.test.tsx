import { fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { docsHref, docsPages } from "@/lib/docs";
import { restoreMode, switchMode } from "@/lib/page";
import { DocsPage } from "./DocsPage";
import { DocsShell } from "./DocsShell";

let path = "/docs";
const push = vi.fn();
vi.mock("next/navigation", () => ({
  usePathname: () => path,
  useRouter: () => ({ push }),
}));

const entries = [
  { href: "/docs/themes", page: "Themes", heading: "Themes", text: "Colors of the app" },
  { href: "/docs/settings#theme", page: "Settings", heading: "Pick a theme", text: "In settings" },
];
const answer = vi.fn();

beforeEach(() => {
  path = "/docs";
  push.mockReset();
  answer.mockReset().mockResolvedValue({ ok: true, json: async () => entries });
  vi.stubGlobal("fetch", answer);
  // jsdom does not open dialogs.
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new Event("close"));
  };
});
afterEach(() => {
  vi.unstubAllGlobals();
  localStorage.clear();
  delete document.documentElement.dataset.mode;
});

describe("DocsPage", () => {
  it.each(docsPages)("shows $slug", ({ slug, group }) => {
    const { container } = render(<DocsPage slug={slug} />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByText(group, { selector: ".group" })).toBeVisible();
    // Markdown that was not understood would show up as text.
    const clone = container.cloneNode(true) as HTMLElement;
    clone.querySelectorAll("code").forEach((code) => code.remove());
    expect(clone.textContent).not.toMatch(/\*\*|\]\(|<\/?kbd>|&#?\w+;/);
  });

  it("links to the pages before and after it", () => {
    render(<DocsPage slug={docsPages[1].slug} />);
    const turn = within(screen.getByRole("navigation", { name: "Previous and next page" }));
    expect(turn.getAllByRole("link").map((link) => link.getAttribute("href"))).toEqual([
      "/docs",
      docsHref(docsPages[2].slug),
    ]);
  });
});

describe("DocsShell", () => {
  it("marks the page that is open", () => {
    path = "/docs/themes";
    render(<DocsShell>text</DocsShell>);
    const side = within(screen.getByRole("navigation", { name: "Docs" }));
    expect(side.getByRole("link", { current: "page" })).toHaveTextContent("Themes");
  });

  it("closes the menu when a page is picked", () => {
    render(<DocsShell>text</DocsShell>);
    const button = screen.getByRole("button", { name: "menu" });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-expanded", "true");
    fireEvent.click(screen.getByRole("link", { name: "Themes" }));
    expect(button).toHaveAttribute("aria-expanded", "false");
  });
});

describe("Search", () => {
  const look = async (query: string) => {
    render(<DocsShell>text</DocsShell>);
    fireEvent.keyDown(window, { key: "k", ctrlKey: true });
    const input = screen.getByRole("combobox", { name: "Search the docs" });
    await waitFor(() => expect(answer).toHaveBeenCalledWith("/docs/search.json"));
    fireEvent.change(input, { target: { value: query } });
    return input;
  };

  it("opens the result that was chosen with the keys", async () => {
    const input = await look("theme");
    expect(await screen.findAllByRole("option")).toHaveLength(2);
    fireEvent.keyDown(input, { key: "ArrowDown" });
    expect(screen.getByRole("option", { selected: true })).toHaveTextContent("Pick a theme");
    fireEvent.keyDown(input, { key: "Enter" });
    expect(push).toHaveBeenCalledWith("/docs/settings#theme");
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("says when nothing was found", async () => {
    await look("banana");
    expect(await screen.findByText("Nothing in the docs matches “banana”.")).toBeVisible();
  });

  it("says when it did not load", async () => {
    answer.mockRejectedValue(new Error("offline"));
    await look("theme");
    expect(await screen.findByText(/The search did not load/)).toBeVisible();
  });
});

describe("the mode", () => {
  it("is the same on the next page", () => {
    switchMode();
    delete document.documentElement.dataset.mode;
    new Function(restoreMode)();
    expect(document.documentElement.dataset.mode).toBe("light");
    switchMode();
    delete document.documentElement.dataset.mode;
    new Function(restoreMode)();
    expect(document.documentElement.dataset.mode).toBeUndefined();
  });
});
