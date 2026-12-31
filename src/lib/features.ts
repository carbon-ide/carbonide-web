export type Feature = {
  id: "context" | "relationships" | "adapters" | "preview" | "infrastructure" | "source";
  name: string;
  title: string;
  about: readonly [string, string];
  /** Not in the app yet. */
  soon?: boolean;
};

export const features: readonly Feature[] = [
  {
    id: "context",
    name: "Human context",
    title: "Agents know what each part is for",
    about: ["Your notes on each part of the code,", "so agents know too."],
  },
  {
    id: "relationships",
    name: "Feature relationships",
    title: "See what a change touches",
    about: ["Lines show which files use each other,", "so you know where to look."],
  },
  {
    id: "adapters",
    name: "Multi-provider adapters",
    title: "Use the agents you have",
    about: ["Claude, Codex and Cursor,", "in the same app."],
  },
  {
    id: "preview",
    name: "Agent feature preview",
    title: "See the plan before it is built",
    about: ["New parts show up as outlines.", "Nothing is written until you say yes."],
    soon: true,
  },
  {
    id: "infrastructure",
    name: "Infrastructure visualization",
    title: "See what your code runs on",
    about: ["Databases and servers,", "on the same map as your code."],
    soon: true,
  },
  {
    id: "source",
    name: "Open source",
    title: "Read it, change it, make it yours",
    about: ["MIT licensed", "and built in the open."],
  },
];
