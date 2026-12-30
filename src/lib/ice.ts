/**
 * Draws the ice of the hero as text. Every piece is a grid of characters with a
 * class name per character, so the page can shade the top, the sides and the label.
 */

type Span = readonly [left: number, right: number];
type FloeShape = {
  /** Rows you look down on. The last one is the rim. */
  top: readonly Span[];
  /** Rows under the rim. */
  side: readonly Span[];
  /** Columns where the side breaks into another face. */
  cuts: readonly number[];
  /** One entry per line. */
  label: readonly string[];
  labelAt: readonly [column: number, row: number];
  seed: number;
  /** A feature that is not built yet: a dashed outline that says "soon". */
  soon?: boolean;
};
type Grid = { chars: string[][]; keys: string[][] };

const CODE =
  "map=open(folder);for(page.of(map)){draw(page);link(page.from,page.to)}save(map);";
const FACES = ["s1", "s2", "s3", "s2"];

/** The same numbers every time, so the server and the browser draw the same ice. */
function randomFrom(seed: number) {
  let value = seed;
  return () => (value = (value * 16807) % 2147483647) / 2147483647;
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

function toHtml({ chars, keys }: Grid): string {
  return chars
    .map((row, y) => {
      let html = "";
      for (let from = 0, to = 0; from < row.length; from = to) {
        while (to < row.length && keys[y][to] === keys[y][from]) to++;
        const text = escapeHtml(row.slice(from, to).join(""));
        const key = keys[y][from];
        html += key === " " ? text : `<span class="${key}">${text}</span>`;
      }
      return html.replace(/ +$/, "");
    })
    .join("\n");
}

function drawFloe(shape: FloeShape): Grid {
  const { top, side, cuts, label, labelAt, seed, soon } = shape;
  const random = randomFrom(seed);
  const spans = [...top, ...side];
  const width = Math.max(...spans.map(([, right]) => right)) + 2;
  const chars = spans.map(() => Array<string>(width).fill(" "));
  const keys = spans.map(() => Array<string>(width).fill(" "));
  let typed = seed % 60;

  spans.forEach(([left, right], y) => {
    const onTop = y < top.length;
    const depth = y - top.length;
    const cutAt = (cut: number) => cut - depth * (cut % 2 ? 1 : -1);

    for (let x = left; x <= right; x++) {
      let char = " ";
      let key = " ";
      if (onTop) {
        if (y === 0 || y === top.length - 1) [char, key] = ["_", "h"];
        else if (random() < 0.045)
          [char, key] = [random() < 0.5 ? "." : "'", "o"];
      } else {
        char = CODE[typed++ % CODE.length];
        key = FACES[cuts.filter((cut) => x > cutAt(cut)).length % 4];
        const edge = cuts.find((cut) => x === cutAt(cut));
        if (edge) [char, key] = [edge % 2 ? "/" : "\\", "h"];
        if (y === spans.length - 1 && random() < 0.35) [char, key] = [" ", " "];
      }
      chars[y][x] = char;
      keys[y][x] = key;
    }
    if (y > 0) {
      const [leftAbove, rightAbove] = spans[y - 1];
      chars[y][left] = left < leftAbove ? "/" : left > leftAbove ? "\\" : "|";
      chars[y][right] =
        right > rightAbove ? "\\" : right < rightAbove ? "/" : "|";
      keys[y][left] = keys[y][right] = onTop ? "h" : "s1";
    }
  });

  const [labelX, labelY] = labelAt;
  label.forEach((text, line) => {
    for (let i = -1; i <= text.length; i++) {
      chars[labelY + line][labelX + i] = text[i] ?? " ";
      keys[labelY + line][labelX + i] = text[i] ? "lb" : " ";
    }
  });

  const grid = { chars, keys };
  if (soon) {
    thinOut(grid);
    const lastLine = label.length - 1;
    const at = labelX + label[lastLine].length + 1;
    [..."soon"].forEach((char, i) => {
      chars[labelY + lastLine][at + i] = char;
      keys[labelY + lastLine][at + i] = "sn";
    });
  }
  return grid;
}

/** Turns solid ice into an outline: dashed edges and a few dots inside. */
function thinOut({ chars, keys }: Grid) {
  chars.forEach((row, y) =>
    row.forEach((char, x) => {
      const key = keys[y][x];
      if (key === "lb") keys[y][x] = "pl";
      else if (char === "_") {
        if (x % 2) row[x] = " ";
        keys[y][x] = "s1";
      } else if ("/\\|".includes(char) && (key === "h" || key === "s1"))
        keys[y][x] = "s1";
      else if (key !== " " && char !== " ") {
        row[x] = (x + y) % 3 ? " " : ".";
        keys[y][x] = "s2";
      }
    }),
  );
}

export const floeHtml = (shape: FloeShape) => toHtml(drawFloe(shape));

/** Half the width of the body, per row. */
const BODY = [3, 6, 8, 9, 9, 10, 10, 10, 10, 11, 11, 12, 12, 12, 12, 11];
/** Where the face and the belly are, counted from the middle. */
const HOLE: Record<number, Span> = {
  3: [2, 6],
  4: [0, 7],
  5: [0, 7],
  6: [0, 7],
  7: [0, 6],
  8: [0, 4],
  10: [3, 7],
  11: [0, 8],
  12: [0, 8],
  13: [0, 8],
  14: [0, 7],
};
const WING: Record<number, Span> = {
  10: [12, 13],
  11: [13, 14],
  12: [13, 15],
  13: [13, 15],
};
const FEET: Record<number, Span> = { 15: [4, 10], 16: [3, 12] };
const inside = (span: Span | undefined, distance: number) =>
  !!span && distance >= span[0] && distance <= span[1];

export type Look = -1 | 0 | 1;
type Penguin = { look?: Look; shut?: boolean };

/** The sitting penguin. A key of "x" is body without text: it hides the ice behind it. */
function drawPenguin({ look = 0, shut = false }: Penguin = {}): Grid {
  const chars: string[][] = [];
  const keys: string[][] = [];
  let typed = 0;
  for (let y = 0; y < 17; y++) {
    const row: string[] = [];
    const rowKeys: string[] = [];
    for (let column = 0; column < 34; column++) {
      const x = column - 17;
      const distance = x >= 0 ? x : -x - 1;
      const eye = x - look >= 0 ? x - look : look - x - 1;
      const hole = HOLE[y];
      let char = " ";
      let key = " ";
      if ((y === 6 && distance < 2) || (y === 7 && distance < 1))
        [char, key] = [x < 0 ? "<" : ">", "k"];
      else if ((y === 4 || y === 5) && (eye === 3 || eye === 4))
        [char, key] = [shut ? (y === 5 ? "-" : " ") : "@", "k"];
      else if (inside(FEET[y], distance))
        [char, key] = [CODE[typed++ % CODE.length], "k"];
      else if (distance < (BODY[y] ?? 0)) {
        if (hole && distance >= hole[0] && distance < hole[1]) key = "x";
        else [char, key] = [CODE[typed++ % CODE.length], "pb"];
      } else if (inside(WING[y], distance))
        [char, key] = [CODE[typed++ % CODE.length], "s1"];
      row.push(char);
      rowKeys.push(key);
    }
    chars.push(row);
    keys.push(rowKeys);
  }
  return { chars, keys };
}

export const penguinHtml = (options?: Penguin) => toHtml(drawPenguin(options));

/** Where the penguin sits on the big piece: columns in, and rows above its top. */
const SEAT_COLUMN = 23;
const SEAT_ROWS = 11;

/** The big piece, with the ice behind the penguin left out. */
export function homeHtml(): string {
  const floe = drawFloe({
    seed: 11,
    label: ["your code"],
    labelAt: [63, 5],
    cuts: [18, 45, 65],
    top: [
      [24, 57],
      [21, 68],
      [12, 71],
      [10, 73],
      [8, 80],
      [3, 82],
      [1, 83],
      [2, 80],
    ],
    side: [
      [2, 80],
      [3, 79],
      [8, 77],
      [10, 70],
      [19, 68],
      [22, 55],
      [33, 51],
    ],
  });
  drawPenguin().keys.forEach((row, y) =>
    row.forEach((key, x) => {
      const under = floe.chars[y - SEAT_ROWS];
      if (key === " " || !under) return;
      under[x + SEAT_COLUMN] = " ";
      floe.keys[y - SEAT_ROWS][x + SEAT_COLUMN] = " ";
    }),
  );
  return toHtml(floe);
}
