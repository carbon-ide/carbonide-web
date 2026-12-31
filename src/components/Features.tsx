import type { CSSProperties, ReactNode } from "react";
import { type Feature, features } from "@/lib/features";
import {
  type Box,
  bars,
  faces,
  line,
  type Point,
  project,
} from "@/lib/iso";
import { FloorGrid } from "./Blueprint";

type Look = "" | "on" | "hi" | "plan";

function Plate({
  look = "",
  rows = 2,
  lift = 0,
  posts = false,
  ...box
}: Box & { look?: Look; rows?: number; lift?: number; posts?: boolean }) {
  const { floor, corners, left, right, top } = faces(box);
  return (
    <g className={`card ${look}`}>
      {posts && <path className="floor" d={floor} />}
      {posts &&
        corners.map(([x, y]) => (
          <path key={x} className="post" d={`M${x} ${y}V${y - lift}`} />
        ))}
      <g transform={`translate(0 ${-lift})`}>
        {look !== "plan" && <path className="side" d={left} />}
        {look !== "plan" && <path className="side far" d={right} />}
        <path className="top" d={top} />
        {bars(box, rows).map((bar) => (
          <path key={line(bar)} className="bar-line" d={line(bar)} />
        ))}
      </g>
    </g>
  );
}

const Wire = ({ at, look = "" }: { at: Point[]; look?: Look }) => (
  <path
    className={`wire ${look}`}
    d={line(at.map(([x, y]) => project(x, y)))}
  />
);

const vars = (values: Record<`--${string}`, string | number>) =>
  values as CSSProperties;

/** A dot that runs along a wire, once per loop. Needs four points. */
function Dot({ at, wait }: { at: Point[]; wait: number }) {
  const places = at.flatMap(([x, y], i) => {
    const [left, top] = project(x, y);
    return [
      [`--x${i}`, `${left}px`],
      [`--y${i}`, `${top}px`],
    ];
  });
  return (
    <path
      className="dot"
      d="M0 -4L7 0L0 4L-7 0Z"
      style={vars({ ...Object.fromEntries(places), "--wait": `${wait}s` })}
    />
  );
}

/** A dashed line straight up. It shrinks to --short when its plate comes down. */
const Post = ({ at: [x, y], height, short }: { at: Point; height: number; short: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      className="post shrink"
      d={`M0 0V-${height}`}
      style={vars({ "--short": short })}
    />
  </g>
);

/** Comes down by --fall and goes back up. */
const Fall = ({ by, children }: { by: number; children: ReactNode }) => (
  <g className="fall" style={vars({ "--fall": `${by}px` })}>
    {children}
  </g>
);

/** Jumps up a little, `wait` seconds into the loop. */
const Hop = ({ wait, often, children }: { wait: number; often?: boolean; children: ReactNode }) => (
  <g className={often ? "hop often" : "hop"} style={vars({ "--wait": `${wait}s` })}>
    {children}
  </g>
);

/** The logo, as sheets on top of each other. */
function Sheets() {
  const upper: Point[] = [[8, 32], [30, 8], [56, 8], [45, 20], [35, 20], [24, 32]];
  const lower: Point[] = [[8, 32], [30, 56], [56, 56], [45, 44], [35, 44], [24, 32]];
  const shape = (points: Point[], z: number) =>
    `${line(points.map(([x, y]) => project(x * 2.9, y * 2.9, z)))}Z`;
  return [0, 1, 2, 3].map((i) => (
    <Fall key={i} by={i * 11}>
      <g className={i === 3 ? "card hi" : "card"}>
        <path className="top sheet-line" d={shape(upper, i * 15)} />
        <path className="top sheet-line half" d={shape(lower, i * 15)} />
      </g>
    </Fall>
  ));
}

const card = { w: 96, h: 60 };
/** From the changed part to each part it touches. */
const TOUCHES: Point[][] = [
  [[198, 90], [168, 90], [168, 30], [48, 30]],
  [[198, 90], [168, 90], [168, 150], [48, 150]],
  [[198, 90], [240, 90], [280, 90], [318, 90]],
];
/** From each agent to the app. */
const PLUGS: Point[][] = [0, 70, 140].map((y) => [
  [38, y + 22],
  [128, y + 22],
  [128, 92],
  [200, 92],
]);
const PLANNED: Point[][] = [
  [[48, 130], [218, 130], [218, 166]],
  [[208, 30], [218, 30], [218, 130]],
];

/** Each drawing with the part of the floor it shows. */
const DRAWINGS: Record<Feature["id"], readonly [view: string, art: ReactNode]> = {
  // Your note comes down onto the part it is about.
  context: [
    "-191 -85 430 220",
    <>
      <Plate x={0} y={0} w={150} h={94} rows={0} />
      {[[18, 80], [132, 80], [132, 14]].map(([x, y]) => (
        <Post
          key={`${x}-${y}`}
          at={project(x, y, 9)}
          height={65}
          short={0.08}
        />
      ))}
      <Fall by={60}>
        <Plate x={18} y={14} w={114} h={66} t={5} lift={74} look="hi" rows={3} />
      </Fall>
    </>,
  ],
  // One part changes, and the change reaches the parts around it.
  relationships: [
    "-176 -17 492 252",
    <>
      {TOUCHES.map((at, i) => (
        <Wire key={i} look="on" at={at} />
      ))}
      {TOUCHES.map((at, i) => (
        <Dot key={i} at={at} wait={0.4} />
      ))}
      <Hop wait={1.7}>
        <Plate x={0} y={0} {...card} look="on" />
      </Hop>
      <Hop wait={1.7}>
        <Plate x={0} y={120} {...card} look="on" />
      </Hop>
      <Hop wait={0}>
        <Plate x={150} y={60} {...card} look="hi" lift={20} />
      </Hop>
      <Hop wait={1.7}>
        <Plate x={270} y={60} {...card} look="on" />
      </Hop>
    </>,
  ],
  // The agents take turns.
  adapters: [
    "-199 -19 471 241",
    <>
      {PLUGS.map((at, i) => (
        <Wire key={i} look="on" at={at} />
      ))}
      {PLUGS.map((at, i) => (
        <Dot key={i} at={at} wait={0.3 + i * 2.1} />
      ))}
      {[0, 70, 140].map((y, i) => (
        <g key={y} className="turn" style={vars({ "--wait": `${i * 2.1}s` })}>
          <Plate x={0} y={y} w={76} h={44} look="on" rows={1} />
        </g>
      ))}
      <Hop wait={1.6} often>
        <Plate x={170} y={42} w={110} h={100} look="hi" rows={3} />
      </Hop>
    </>,
  ],
  // An outline first, then the real thing.
  preview: [
    "-242 -23 528 270",
    <>
      <Wire at={[[48, 30], [208, 30]]} />
      <g className="planned">
        {PLANNED.map((at, i) => (
          <Wire key={i} look="plan" at={at} />
        ))}
      </g>
      <g className="built">
        {PLANNED.map((at, i) => (
          <Wire key={i} look="on" at={at} />
        ))}
      </g>
      <Plate x={0} y={0} {...card} />
      <Plate x={160} y={0} {...card} />
      <Plate x={0} y={100} {...card} />
      <g className="planned">
        <Plate x={170} y={136} {...card} look="plan" lift={20} posts />
      </g>
      <g className="built land">
        <Plate x={170} y={136} {...card} look="on" />
      </g>
    </>,
  ],
  // The layers below your code come apart.
  infrastructure: [
    "-227 -103 490 250",
    <>
      {[0, 1, 2].map((i) => (
        <Fall key={i} by={i * 30}>
          <Plate
            x={0}
            y={0}
            w={150}
            h={110}
            t={0}
            look="plan"
            lift={i * 44}
            rows={i === 2 ? 2 : 0}
          />
        </Fall>
      ))}
      {faces({ x: 0, y: 0, w: 150, h: 110 }).corners.map((at) => (
        <Post key={at[0]} at={at} height={88} short={0.318} />
      ))}
    </>,
  ],
  source: ["-207 -18 430 220", <Sheets key="sheets" />],
};

/** Graph paper a bit larger than the drawing on it. */
const paper = (view: string) => {
  const [x, y, width, height] = view.split(" ").map(Number);
  return [x - 40, y - 10, width + 80, height + 40];
};

export function Features() {
  return (
    <ul className="features">
      {features.map(({ id, name, title, about, soon }, i) => (
        <li key={id}>
          <span className="figure" aria-hidden="true">
            Fig. {i + 1}
          </span>
          <svg className={`iso ${id}`} viewBox={DRAWINGS[id][0]} aria-hidden="true">
            <FloorGrid box={paper(DRAWINGS[id][0])} />
            {DRAWINGS[id][1]}
          </svg>
          <div>
            <p className="name">
              {name}
              {soon && <span className="soon">soon</span>}
            </p>
            <h3>{title}</h3>
            <p>
              {about[0]} <br />
              {about[1]}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
