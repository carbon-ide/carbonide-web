/** Flat plates seen from one angle: x runs down right, y down left, z up. */
export type Point = readonly [x: number, y: number];

/** The thickness of a plate. */
export const THICK = 9;

const round = (value: number) => Math.round(value * 10) / 10;

/** Where a point of the floor lands on the screen. */
export const project = (x: number, y: number, z = 0): Point => [
  round((x - y) * 0.866),
  round((x + y) * 0.5 - z),
];

export const line = (points: readonly Point[]) =>
  `M${points.map(([x, y]) => `${x} ${y}`).join("L")}`;

export const length = (points: readonly Point[]) =>
  Math.ceil(
    points
      .slice(1)
      .reduce(
        (sum, [x, y], i) =>
          sum + Math.hypot(x - points[i][0], y - points[i][1]),
        0,
      ),
  );

export type Box = { x: number; y: number; w: number; h: number; t?: number };

/** The outlines of a plate that lies on the floor. */
export function faces({ x, y, w, h, t = THICK }: Box) {
  const edge = (z: number) => ({
    back: project(x, y, z),
    right: project(x + w, y, z),
    front: project(x + w, y + h, z),
    left: project(x, y + h, z),
  });
  const low = edge(0);
  const high = edge(t);
  const ring = ({ back, right, front, left }: typeof low) =>
    `${line([back, right, front, left])}Z`;
  return {
    floor: ring(low),
    top: ring(high),
    left: `${line([high.left, high.front, low.front, low.left])}Z`,
    right: `${line([high.right, high.front, low.front, low.right])}Z`,
    /** The three corners you can see from here. */
    corners: [low.left, low.front, low.right],
  };
}

/** The short lines on top of a plate that stand for its text. */
export function bars({ x, y, w, h, t = THICK }: Box, count: number) {
  return [0.5, 0.68, 0.4].slice(0, count).map((size, i) => {
    const row = y + h * (0.3 + i * 0.24);
    return [
      project(x + w * 0.13, row, t),
      project(x + w * (0.13 + size), row, t),
    ] as const;
  });
}
