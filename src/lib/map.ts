import { type Box, length, type Point, project } from "./iso";

/** The code map in the hero: cards in columns and rows, joined left to right. */
type Cell = readonly [column: number, row: number];

const CELLS: readonly Cell[] = [
  [0, 0], [1, 0], [2, 0], [3, 1],
  [0, 2], [1, 2], [2, 1], [2, 2],
  [0, 3], [1, 3], [2, 3], [3, 3],
];
const LINKS: ReadonlyArray<readonly [from: Cell, to: Cell]> = [
  [[0, 0], [1, 0]],
  [[1, 0], [2, 0]],
  [[2, 0], [3, 1]],
  [[0, 2], [1, 2]],
  [[1, 2], [2, 1]],
  [[1, 2], [2, 2]],
  [[2, 1], [3, 1]],
  [[0, 3], [1, 3]],
  [[1, 3], [2, 3]],
  [[2, 3], [3, 3]],
];

const W = 118;
const H = 70;
const left = (column: number) => column * 176;
const top = (row: number) => row * 128;
const id = (cell: Cell) => cell.join("-");

export type Card = { id: string; box: Box };
export type Link = {
  id: string;
  from: string;
  to: string;
  /** Always four points, so a dot can travel any link the same way. */
  points: readonly [Point, Point, Point, Point];
  length: number;
};

/** Cards further back come first, so nearer ones cover them. */
export const cards: readonly Card[] = CELLS.map((cell) => ({
  id: id(cell),
  box: { x: left(cell[0]), y: top(cell[1]), w: W, h: H },
})).sort((a, b) => a.box.x + a.box.y - b.box.x - b.box.y);

export const links: readonly Link[] = LINKS.map(([from, to]) => {
  const x1 = left(from[0]) + W / 2;
  const x2 = left(to[0]) + W / 2;
  const y1 = top(from[1]) + H / 2;
  const y2 = top(to[1]) + H / 2;
  // A bend sits halfway between two columns, a straight link has none.
  const bend = left(to[0]) - (176 - W) / 2;
  const [b1, b2] =
    y1 === y2 ? [x1 + (x2 - x1) / 3, x1 + ((x2 - x1) * 2) / 3] : [bend, bend];
  const points = [
    project(x1, y1),
    project(b1, y1),
    project(b2, y2),
    project(x2, y2),
  ] as const;
  return {
    id: `${id(from)}_${id(to)}`,
    from: id(from),
    to: id(to),
    points,
    length: length(points),
  };
});

/** What each column of the map holds, and where it sits on the floor. */
export const columns = ["pages", "components", "functions", "data"].map(
  (name, column) => ({ name, x: left(column), width: W }),
);

type Tag = { line: string; at: Point };
export type Scene = {
  feature: string;
  active: string;
  featureTag: Tag;
  filesTag: Tag;
};

const farRight: Tag = { line: "M387.9 422V484H410", at: [420, 488] };

/** What gets built where. The page goes through these one by one. */
export const scenes: readonly Scene[] = [
  {
    feature: "login",
    active: "1-2",
    featureTag: { line: "M-69.3 121V-70H-48", at: [-38, -66] },
    filesTag: farRight,
  },
  {
    feature: "checkout",
    active: "1-0",
    featureTag: { line: "M152.4 -7V-70H174", at: [184, -66] },
    filesTag: farRight,
  },
  {
    feature: "search",
    active: "0-3",
    featureTag: { line: "M-332.5 97V20H-311", at: [-301, 24] },
    filesTag: { line: "M226.9 515H249", at: [259, 519] },
  },
];

/**
 * How far every card and link is from the active card. The card before it
 * counts as 0 too. Cards and links that are not here have nothing to do with it.
 */
export function reach(active: string) {
  const near = new Map([[active, 0]]);
  const lit = new Map<string, number>();
  const uses = new Set<string>();
  for (const queue = [active]; queue.length; ) {
    const from = queue.shift()!;
    for (const link of links) {
      if (link.from !== from) continue;
      const step = near.get(from)! + 1;
      lit.set(link.id, step);
      if (uses.has(link.to)) continue;
      near.set(link.to, step);
      uses.add(link.to);
      queue.push(link.to);
    }
  }
  for (const link of links) {
    if (link.to !== active) continue;
    near.set(link.from, 0);
    lit.set(link.id, 0);
  }
  return { near, lit, files: uses.size };
}
