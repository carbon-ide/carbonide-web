"use client";

import { type CSSProperties, useEffect, useRef, useState } from "react";
import { bars, faces, length, line } from "@/lib/iso";
import { cards, links, reach, scenes } from "@/lib/map";

/** How long each agent works before the next one starts, in milliseconds. */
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

/** The live map: agents take turns, and each change runs down the lines. */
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

  const { agent, active, agentTag, filesTag } = scenes[turn];
  const { near, lit, files } = reaches[turn];
  const count = files === 1 ? "1 file" : `${files} files`;
  const use = files === 1 ? "uses this part" : "use this part";

  return (
    <div className="scene" ref={box}>
      <svg
        className="iso"
        viewBox="-400 -90 950 650"
        role="img"
        aria-label="A map of your code. An agent is writing one part, and the files that use it light up."
      >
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
            { tag: agentTag, title: agent, text: "writing the code" },
            { tag: filesTag, title: count, text: use },
          ].map(({ tag, title, text }) => (
            <g key={text} textAnchor={tag.end ? "end" : undefined}>
              <path d={tag.line} />
              <text x={tag.at[0]} y={tag.at[1]}>
                {title}
              </text>
              <text className="soft" x={tag.at[0]} y={tag.at[1] + 20}>
                {text}
              </text>
            </g>
          ))}
        </g>
      </svg>
      <p className="caption" aria-hidden="true">
        <b>{agent}</b> writing the code
        <br />
        <b>{count}</b> {use}
      </p>
    </div>
  );
}
