import type { ReactNode } from "react";
import { type Feature, features } from "@/lib/features";
import {
  type Box,
  bars,
  faces,
  line,
  type Point,
  project,
} from "@/lib/iso";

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

/** The logo, as sheets on top of each other. */
function Sheets() {
  const upper: Point[] = [[8, 32], [30, 8], [56, 8], [45, 20], [35, 20], [24, 32]];
  const lower: Point[] = [[8, 32], [30, 56], [56, 56], [45, 44], [35, 44], [24, 32]];
  const shape = (points: Point[], z: number) =>
    `${line(points.map(([x, y]) => project(x * 2.9, y * 2.9, z)))}Z`;
  return [0, 1, 2, 3].map((i) => (
    <g key={i} className={i === 3 ? "card hi" : "card"}>
      <path className="top sheet-line" d={shape(upper, i * 15)} />
      <path className="top sheet-line half" d={shape(lower, i * 15)} />
    </g>
  ));
}

const card = { w: 96, h: 60 };
/** Each drawing with the part of the floor it shows. */
const DRAWINGS: Record<Feature["id"], readonly [view: string, art: ReactNode]> = {
  context: [
    "-191 -85 430 220",
    <>
      <Plate x={0} y={0} w={150} h={94} rows={0} />
      {[[18, 80], [132, 80], [132, 14]].map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          className="post"
          d={line([project(x, y, 9), project(x, y, 74)])}
        />
      ))}
      <Plate x={18} y={14} w={114} h={66} t={5} lift={74} look="hi" rows={3} />
    </>,
  ],
  relationships: [
    "-176 -17 492 252",
    <>
      <Wire look="on" at={[[48, 30], [168, 30], [168, 90], [198, 90]]} />
      <Wire look="on" at={[[48, 150], [168, 150], [168, 90]]} />
      <Wire look="on" at={[[198, 90], [300, 90]]} />
      <Plate x={0} y={0} {...card} look="on" />
      <Plate x={0} y={120} {...card} look="on" />
      <Plate x={150} y={60} {...card} look="hi" lift={20} />
      <Plate x={270} y={60} {...card} look="on" />
    </>,
  ],
  adapters: [
    "-199 -19 471 241",
    <>
      {[0, 70, 140].map((y) => (
        <Wire
          key={y}
          look="on"
          at={[[38, y + 22], [128, y + 22], [128, 92], [180, 92]]}
        />
      ))}
      {[0, 70, 140].map((y) => (
        <Plate key={y} x={0} y={y} w={76} h={44} look="on" rows={1} />
      ))}
      <Plate x={170} y={42} w={110} h={100} look="hi" rows={3} />
    </>,
  ],
  preview: [
    "-242 -23 528 270",
    <>
      <Wire at={[[48, 30], [208, 30]]} />
      <Wire look="plan" at={[[48, 130], [218, 130], [218, 166]]} />
      <Wire look="plan" at={[[208, 30], [218, 30], [218, 130]]} />
      <Plate x={0} y={0} {...card} />
      <Plate x={160} y={0} {...card} />
      <Plate x={0} y={100} {...card} />
      <Plate x={170} y={136} {...card} look="plan" lift={20} posts />
    </>,
  ],
  infrastructure: [
    "-227 -103 490 250",
    <>
      {[0, 1, 2].map((i) => (
        <Plate
          key={i}
          x={0}
          y={0}
          w={150}
          h={110}
          t={0}
          look="plan"
          lift={i * 44}
          rows={i === 2 ? 2 : 0}
        />
      ))}
      {faces({ x: 0, y: 0, w: 150, h: 110 }).corners.map(([x, y]) => (
        <path key={x} className="post" d={`M${x} ${y}V${y - 88}`} />
      ))}
    </>,
  ],
  source: ["-207 -18 430 220", <Sheets key="sheets" />],
};

export function Features() {
  return (
    <ul className="features">
      {features.map(({ id, name, title, about, soon }) => (
        <li key={id}>
          <svg className="iso" viewBox={DRAWINGS[id][0]} aria-hidden="true">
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
