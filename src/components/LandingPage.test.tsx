import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LandingPage } from "./LandingPage";
import { githubSourceUrl, landingCopy } from "@/lib/copy";

describe("LandingPage", () => {
  it("renders the locked hero copy and both buttons", () => {
    render(<LandingPage />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      landingCopy.headline,
    );
    expect(screen.getAllByText(landingCopy.brand).length).toBeGreaterThan(0);
    expect(screen.getAllByText(landingCopy.supporting).length).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: landingCopy.primaryCta }),
    ).toHaveLength(2);
    expect(
      screen.getByRole("link", { name: landingCopy.secondaryCta }),
    ).toBeInTheDocument();
  });

  it("scrolls See how it works to the below-fold section", () => {
    render(<LandingPage />);

    const link = screen.getByRole("link", { name: landingCopy.secondaryCta });
    expect(link).toHaveAttribute("href", `#${landingCopy.howItWorksId}`);
    expect(document.getElementById(landingCopy.howItWorksId)).not.toBeNull();
    expect(
      screen.getByRole("heading", { name: landingCopy.manifestoLine }),
    ).toBeInTheDocument();
  });

  it("links View on GitHub to the public Carbonide org and omits early access", () => {
    render(<LandingPage />);

    const githubLinks = screen.getAllByRole("link", {
      name: landingCopy.primaryCta,
    });
    for (const link of githubLinks) {
      expect(link).toHaveAttribute("href", githubSourceUrl);
    }
    expect(screen.queryByText(/get early access/i)).not.toBeInTheDocument();
    expect(document.querySelector("form")).toBeNull();
    expect(document.querySelector("input")).toBeNull();
    expect(document.querySelector("textarea")).toBeNull();
    expect(document.body.textContent).not.toMatch(/mailto:/i);
    expect(document.body.textContent).not.toMatch(/waitlist/i);
  });
});
