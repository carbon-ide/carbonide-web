import { floeHtml } from "./ice";

/** Places are in em of the scene, from its top left corner. */
type Place = readonly [x: number, y: number];

export type Feature = {
  id: string;
  name: string;
  note: string;
  /** Not in the app yet. */
  soon?: boolean;
  html: string;
  at: Place;
  /** Where the note goes, from the corner of its own piece. */
  noteAt: Place;
  /** How far it drifts, in em, and how long one way takes, in seconds. */
  drift: readonly [x: number, y: number, seconds: number];
};

export const features: readonly Feature[] = [
  {
    id: "context",
    name: "Human context",
    note: "Your notes on what each part is for,\nso agents know too.",
    at: [10, 12.5],
    noteAt: [1.25, 7.67],
    drift: [-0.6, 0.5, 7],
    html: floeHtml({
      seed: 23,
      label: ["Human context"],
      labelAt: [7, 1],
      cuts: [9, 18],
      top: [
        [6, 21],
        [3, 25],
        [1, 24],
      ],
      side: [
        [2, 24],
        [4, 22],
        [9, 17],
      ],
    }),
  },
  {
    id: "preview",
    name: "Agent feature preview",
    note: "See the plan on your map\nbefore anything is built.",
    soon: true,
    at: [37.5, 0],
    noteAt: [19, 1.17],
    drift: [-0.5, 0.6, 8],
    html: floeHtml({
      seed: 31,
      soon: true,
      label: ["Agent feature", "preview "],
      labelAt: [8, 1],
      cuts: [8, 19],
      top: [
        [8, 21],
        [5, 25],
        [2, 26],
        [1, 28],
      ],
      side: [
        [1, 27],
        [4, 26],
        [7, 20],
      ],
    }),
  },
  {
    id: "relationships",
    name: "Feature relationships",
    note: "See what a change touches.",
    at: [62.5, 9.83],
    noteAt: [1.67, 8.67],
    drift: [0.6, -0.5, 9],
    html: floeHtml({
      seed: 47,
      label: ["Feature", "relationships"],
      labelAt: [8, 1],
      cuts: [10, 21],
      top: [
        [7, 20],
        [4, 22],
        [3, 26],
        [1, 27],
      ],
      side: [
        [2, 27],
        [3, 24],
        [8, 21],
      ],
    }),
  },
  {
    id: "infrastructure",
    name: "Infrastructure visualization",
    note: "See the services\nyour code runs on.",
    soon: true,
    at: [63.67, 43.17],
    noteAt: [1.67, 9.83],
    drift: [-0.6, 0.6, 8],
    html: floeHtml({
      seed: 53,
      soon: true,
      label: ["Infrastructure", "visualization"],
      labelAt: [8, 1],
      cuts: [7, 18, 25],
      top: [
        [7, 23],
        [5, 27],
        [2, 28],
        [1, 30],
      ],
      side: [
        [1, 29],
        [4, 28],
        [7, 24],
        [12, 19],
      ],
    }),
  },
  {
    id: "adapters",
    name: "Multi-provider adapters",
    note: "Use Claude, Codex or Cursor.",
    at: [30, 50.17],
    noteAt: [4.17, -3.33],
    drift: [0.6, -0.5, 7],
    html: floeHtml({
      seed: 61,
      label: ["Multi-provider", "adapters"],
      labelAt: [8, 1],
      cuts: [12, 21],
      top: [
        [8, 24],
        [4, 26],
        [3, 28],
        [1, 28],
      ],
      side: [
        [2, 28],
        [5, 25],
        [9, 19],
      ],
    }),
  },
  {
    id: "source",
    name: "Open source",
    note: "Read it, change it,\nmake it yours.",
    at: [3, 40.83],
    noteAt: [1.17, 6.83],
    drift: [0.6, -0.5, 9],
    html: floeHtml({
      seed: 71,
      label: ["Open source"],
      labelAt: [6, 1],
      cuts: [9],
      top: [
        [5, 18],
        [2, 21],
        [1, 20],
      ],
      side: [
        [2, 19],
        [5, 15],
      ],
    }),
  },
];

/** Small loose pieces and ripples between the ice. Decoration only. */
export const drifters: ReadonlyArray<
  readonly [x: number, y: number, text: string]
> = [
  [54.17, 9.33, "/\\\n\\/"],
  [71.67, 34.17, "/_\\\n\\_/"],
  [17.17, 36.67, "/\\\n\\/"],
  [55.83, 54.17, "/__\\\n\\_/"],
  [26.67, 6.83, "/_\\\n\\/"],
];
export const ripples: typeof drifters = [
  [0, 2.75, "~ ~~"],
  [76.2, 25.5, "~  ~"],
  [60, 56.92, "~ ~~"],
  [12.6, 7.08, "~ ~~"],
  [33, 8.17, "~  ~"],
  [49.8, 52.58, "~  ~"],
  [13.2, 27.67, "~  ~"],
  [8.4, 35.25, "~"],
  [12, 56.92, "~  ~"],
  [19.8, 56.92, "~  ~"],
  [74.4, 58, "~  ~"],
];
