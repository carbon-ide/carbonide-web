/** Locked landing copy. Do not add a second headline or a third hero button. */
export const landingCopy = {
  brand: "Carbonide",
  headline: "Keep up with your agents",
  supporting: "See every agent’s work on one live graph, as it happens.",
  primaryCta: "View on GitHub",
  secondaryCta: "See how it works",
  howItWorksId: "how-it-works",
  whatLabel: "What Carbonide is",
  whatBody:
    "Carbonide is a node canvas for the codebase. You watch the work as agents build it, instead of reading the change after it lands.",
  manifestoLabel: "Manifesto",
  manifestoLine: "Programming is a spectrum.",
  manifestoBody:
    "Manual work keeps the context and stays slow. Full vibe coding goes fast and loses the plot. Carbonide is for more context and more speed.",
} as const;

/**
 * Public Carbonide source. The org has more than one public product repo
 * (`carbonide` and `carbonide-app`), so the landing uses the org home.
 */
export const githubSourceUrl = "https://github.com/carbon-ide";
