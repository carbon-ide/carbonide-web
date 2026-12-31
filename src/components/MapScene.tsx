"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { bars, faces, length, line } from "@/lib/iso";
import { cards, columns, links, reach, scenes } from "@/lib/map";
import { FLOOR, FloorGrid } from "./Blueprint";

/** How long each feature is worked on before the next one starts, in milliseconds. */
const TURN = 5600;
/** How far a card is lifted: the one being written, and those next in line. */
const LIFT = [86, 34];
const vars = (values: Record<`--${string}`, string | number>) =>
  values as CSSProperties;

const drawn = cards.map(({ id, box }) => ({
  id,
  ...faces(box),
  bars: bars(box, 3).map((points) => ({
    d: line(points),
    length: length(points),
  })),
}));
const reaches = scenes.map(({ active }) => reach(active));

/** Hits the block to its left. The end of the handle is at 0, 0. */
function Hammer() {
  return (
    <g className="hammer">
      <path d="M-22 1H-8" />
      <path className="spark" d="M-21 -2L-26 -3M-20 -6L-24 -9M-17 -10L-19 -14" />
      <g className="swing">
        <path className="handle" d="M0 0V-12" />
        <path className="head" d="M-6 -11V-17H3L7 -11Z" />
      </g>
    </g>
  );
}

/** The live map: features get built in turn, and each change runs down the lines. */
export function MapScene() {
  const [turn, setTurn] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number | undefined;
    const watch = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer);
      box.current?.toggleAttribute("data-still", !entry.isIntersecting);
      if (entry.isIntersecting)
        timer = window.setInterval(
          () => setTurn((before) => (before + 1) % scenes.length),
          TURN,
        );
    });
    if (box.current) watch.observe(box.current);
    return () => {
      window.clearInterval(timer);
      watch.disconnect();
    };
  }, []);

  const { feature, active, featureTag, filesTag } = scenes[turn];
  const { near, lit, files } = reaches[turn];
  const count = files === 1 ? "1 file" : `${files} files`;
  const use = files === 1 ? "uses this part" : "use this part";

  return (
    <div className="scene" ref={box}>
      <svg
        className="iso"
        viewBox="-440 -90 990 690"
        role="img"
        aria-label="A map of your code. One feature is being built, and the files that use it light up."
      >
        <FloorGrid box={[-520, -90, 1180, 760]} />
        <g className="columns" transform={FLOOR}>
          {columns.map(({ name, x, width }) => (
            <g key={name}>
              <path
                d={`M${x} 462V508M${x + width} 462V508M${x - 8} 500H${x + width + 8}M${x - 5} 495L${x + 5} 505M${x + width - 5} 495L${x + width + 5} 505`}
              />
              <text x={x + width / 2} y="522" textAnchor="middle">
                {name}
              </text>
            </g>
          ))}
        </g>
        {links.map((link) => (
          <path key={link.id} className="wire" d={line(link.points)} />
        ))}
        {links.map((link) => {
          const step = lit.get(link.id);
          return (
            <path
              key={link.id}
              className={step === undefined ? "flow" : "flow on"}
              d={line(link.points)}
              style={vars({ "--len": link.length, "--step": step ?? 0 })}
            />
          );
        })}
        {links.map((link) => {
          const step = lit.get(link.id);
          if (step === undefined) return null;
          const places = link.points.flatMap(([x, y], i) => [
            [`--x${i}`, `${x}px`],
            [`--y${i}`, `${y}px`],
          ]);
          return (
            <path
              key={`${turn}-${link.id}`}
              className="dot"
              d="M0 -4L7 0L0 4L-7 0Z"
              style={vars({ ...Object.fromEntries(places), "--step": step })}
            />
          );
        })}
        {drawn.map((card) => {
          const step = near.get(card.id);
          const lift =
            card.id === active ? LIFT[0] : step === 1 ? LIFT[1] : 0;
          const look =
            card.id === active ? "card hi" : step === undefined ? "card" : "card on";
          return (
            <g
              key={card.id}
              className={lift ? `${look} up` : look}
              style={vars({ "--lift": lift, "--step": step ?? 0 })}
            >
              <path className="floor" d={card.floor} />
              {card.corners.map(([x, y]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                  <path className="post" d={`M0 0V-${LIFT[0]}`} />
                </g>
              ))}
              <g className="body">
                <path className="side" d={card.left} />
                <path className="side far" d={card.right} />
                <path className="top" d={card.top} />
                {card.bars.map((bar, i) => (
                  <path
                    key={bar.d}
                    className="bar-line"
                    d={bar.d}
                    style={vars({ "--len": bar.length, "--i": i })}
                  />
                ))}
              </g>
            </g>
          );
        })}
        <g key={turn} className="tags">
          {[
            { tag: featureTag, title: feature, text: "building" },
            { tag: filesTag, title: count, text: use },
          ].map(({ tag, title, text }) => (
            <g key={text}>
              <path d={tag.line} />
              <text x={tag.at[0]} y={tag.at[1]}>
                {title}
              </text>
              <text className="soft" x={tag.at[0]} y={tag.at[1] + 20}>
                {text}
              </text>
              {tag === featureTag && (
                <g
                  transform={`translate(${tag.at[0] + 92} ${tag.at[1] + 20})`}
                >
                  <Hammer />
                </g>
              )}
            </g>
          ))}
        </g>
      </svg>
      <p className="caption" aria-hidden="true">
        <b>{feature}</b> building
        <svg viewBox="-28 -20 40 23">
          <Hammer />
        </svg>
        <br />
        <b>{count}</b> {use}
      </p>
    </div>
  );
}
