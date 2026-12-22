import { describe, expect, it } from "vitest";
import { githubSourceUrl, landingCopy } from "./copy";

describe("locked landing copy", () => {
  it("keeps the locked hero lines and GitHub primary CTA", () => {
    expect(landingCopy.brand).toBe("Carbonide");
    expect(landingCopy.headline).toBe("Keep up with your agents");
    expect(landingCopy.supporting).toBe(
      "See every agent’s work on one live graph, as it happens.",
    );
    expect(landingCopy.primaryCta).toBe("View on GitHub");
    expect(landingCopy.secondaryCta).toBe("See how it works");
    expect(landingCopy.manifestoLine).toBe("Programming is a spectrum.");
    expect(githubSourceUrl).toBe("https://github.com/carbon-ide");
  });

  it("does not define an early-access call to action", () => {
    expect(JSON.stringify(landingCopy)).not.toMatch(/early access/i);
  });
});
