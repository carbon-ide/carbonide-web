/** Draws the text penguin of the landing page, 30 columns by 19 rows. */

type Wing = "down" | "mid" | "up";
type Span = readonly [number, number];

export type PenguinOptions = {
  wings?: Wing;
  eyes?: "open" | "shut";
  look?: -1 | 0 | 1;
  /** Where in the code text the body starts, so the text seems to run. */
  shift?: number;
  /** How many characters are typed so far. All of them when left out. */
  typed?: number;
};

const BODY = [
  3, 6, 8, 9, 9, 10, 10, 10, 10, 11, 11, 11, 11, 11, 11, 10, 9, 7, 0,
];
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
  14: [0, 8],
  15: [0, 7],
  16: [0, 5],
};
const WING: Record<Wing, Record<number, Span>> = {
  down: {
    10: [11, 11],
    11: [11, 12],
    12: [11, 13],
    13: [11, 13],
    14: [12, 13],
    15: [12, 13],
  },
  mid: { 9: [11, 12], 10: [11, 14], 11: [11, 14] },
  up: {
    4: [13, 14],
    5: [13, 14],
    6: [12, 14],
    7: [11, 13],
    8: [10, 12],
    9: [11, 11],
  },
};
const CODE =
  "map=open(folder);for(page.of(map)){draw(page);link(page.from,page.to)}save(map);";

/** More characters than the body has, so typing is complete at this count. */
export const TYPED_ALL = 204;

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;");

export function penguinHtml(options: PenguinOptions = {}): string {
  const {
    wings = "down",
    eyes = "open",
    look = 0,
    shift = 0,
    typed = Infinity,
  } = options;
  let count = 0;
  const lines: string[] = [];

  for (let row = 0; row < 19; row++) {
    let html = "";
    let run = "";
    let runKey = " ";
    const flush = () => {
      if (run)
        html +=
          runKey === " "
            ? run
            : `<span class="${runKey}">${escapeHtml(run)}</span>`;
      run = "";
    };

    for (let column = 0; column < 30; column++) {
      const x = column - 15;
      const distance = x >= 0 ? x : -x - 1;
      const hole = HOLE[row];
      const wing = WING[wings][row];
      const eyeX = x - look;
      const eyeDistance = eyeX >= 0 ? eyeX : -eyeX - 1;

      let char = " ";
      let key = " ";
      if ((row === 6 && distance < 2) || (row === 7 && distance < 1)) {
        key = "k";
        char = x < 0 ? "<" : ">";
      } else if (
        (row === 4 || row === 5) &&
        (eyeDistance === 3 || eyeDistance === 4)
      ) {
        if (eyes === "open") [key, char] = ["e", "@"];
        else if (row === 5) [key, char] = ["e", "-"];
      } else if (row === 18 && distance >= 2 && distance < 7) {
        key = "f";
      } else if (distance < BODY[row]) {
        if (!hole || distance < hole[0] || distance >= hole[1]) key = "b";
      } else if (wing && distance >= wing[0] && distance <= wing[1]) {
        key = "w";
      }

      if (key === "b" || key === "w" || key === "f") {
        char =
          count < typed
            ? CODE[(count + shift) % CODE.length]
            : count === typed
              ? "_"
              : " ";
        count++;
      } else if (count > typed) {
        char = " ";
      }

      if (key !== runKey) {
        flush();
        runKey = key;
      }
      run += char;
    }
    flush();
    lines.push(html);
  }
  return lines.join("\n");
}
