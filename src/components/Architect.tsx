"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  asking,
  buildRows,
  CARD,
  focusOf,
  mapOf,
  next,
  requests,
  type Row,
  start,
  stay,
  type Story,
} from "@/lib/architect";
import { onPlayArchitect } from "@/lib/page";

let GRID = "";
for (let x = -58; x < 1060; x += 141)
  for (let y = 80; y < 560; y += 104)
    GRID += `M${x - 3} ${y}h6M${x} ${y - 3}v6`;

function Rows({ rows }: { rows: Row[] }) {
  return (
    <ul className="rows">
      {rows.map(({ mark, text }) => (
        <li key={text} data-mark={mark}>
          <span>{mark}</span>
          {text}
        </li>
      ))}
    </ul>
  );
}

/** The map on the left and the talk with the agent on the right. */
export function Architect() {
  // The question is what shows before any script runs, or when motion is off.
  const [story, setStory] = useState<Story>(asking);
  const [playing, setPlaying] = useState(false);
  /** Once someone presses a button, the page waits for them. */
  const [theirs, setTheirs] = useState(false);
  const [still, setStill] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- only the browser knows this
    if (calm) setStill(true);
    const replay = () => {
      setTheirs(false);
      setStory(calm ? asking : start());
    };
    const stopListening = onPlayArchitect(replay);
    if (calm || !box.current || !("IntersectionObserver" in window))
      return stopListening;
    let begun = false;
    const observer = new IntersectionObserver(([entry]) => {
      setPlaying(entry.isIntersecting);
      if (entry.isIntersecting && !begun) {
        begun = true;
        replay();
      }
    });
    observer.observe(box.current);
    return () => {
      stopListening();
      observer.disconnect();
    };
  }, []);

  const { phase, count } = story;
  useEffect(() => {
    if (!playing || still) return;
    const waits = phase === "ask" || phase === "done";
    if (phase === "kept" || phase === "undone" || (waits && theirs)) return;
    const timer = window.setTimeout(() => {
      setStory((now) => {
        if (now.phase === "ask") return { ...now, phase: "building", count: 0 };
        if (now.phase === "done") return start();
        return next(now);
      });
    }, stay(story));
    return () => window.clearTimeout(timer);
  }, [playing, still, theirs, phase, story]);

  const press = (then: Story) => () => {
    setTheirs(true);
    setStory(then);
  };
  const request = requests[story.request];
  const { cards, lines } = mapOf(story);
  const begin = (which: 0 | 1): Story =>
    still ? { ...asking, request: which } : start(which);

  let answer: ReactNode = null;
  if (phase === "reading" || phase === "drawing")
    answer = (
      <Rows
        rows={[
          {
            mark: phase === "reading" ? ".." : "ok",
            text: "Read 10 parts of your code",
          },
          {
            mark: phase === "reading" ? "--" : "..",
            text: "Drawing the plan on your map",
          },
        ]}
      />
    );
  else if (phase === "ask")
    answer = (
      <>
        <p>{request.plan} Nothing is written yet.</p>
        <p className="ask">Does this look right?</p>
        <div className="buttons">
          <button
            type="button"
            className="main"
            onClick={press({
              ...story,
              phase: still ? "done" : "building",
              count: 0,
            })}
          >
            Yes, build it
          </button>
          <button
            type="button"
            onClick={press(begin(story.request === 0 ? 1 : 0))}
          >
            Change it
          </button>
        </div>
      </>
    );
  else if (phase === "building") answer = <Rows rows={buildRows(story)} />;
  else if (phase === "done")
    answer = (
      <>
        <Rows
          rows={[
            { mark: "ok", text: `${request.build.length} parts built` },
            { mark: "ok", text: `${request.tests} tests passed` },
          ]}
        />
        <p className="ask">{request.ready}</p>
        <div className="buttons">
          <button
            type="button"
            className="main"
            onClick={press({ ...story, phase: "kept" })}
          >
            Keep it
          </button>
          <button type="button" onClick={press({ ...story, phase: "undone" })}>
            Undo
          </button>
        </div>
      </>
    );
  else if (phase === "kept" || phase === "undone")
    answer = (
      <>
        <p className="ask">
          {phase === "kept"
            ? "Kept. It is part of your project now."
            : "Undone. Your project is as it was."}
        </p>
        <div className="buttons">
          <button type="button" onClick={press(begin(0))}>
            Play again
          </button>
        </div>
      </>
    );

  const said = phase === "building" || phase === "done";
  return (
    <div className="architect" ref={box}>
      <div
        className="map"
        role="img"
        aria-label="A map of a small shop. New parts show up as dashed cards, then get built."
        style={{ "--look": focusOf(story) } as CSSProperties}
      >
        <div className="sheet">
          <svg viewBox="0 0 1010 480" aria-hidden="true">
            <path className="grid" d={GRID} />
            {["pages", "components", "functions", "data"].map((name, i) => {
              const x = i * 282;
              const end = x + CARD.width;
              return (
                <g key={name} className="columns">
                  <path
                    d={`M${x} -12V-42M${end} -12V-42M${x - 8} -36H${end + 8}M${x - 4} -32L${x + 4} -40M${end - 4} -32L${end + 4} -40`}
                  />
                  <text x={x + CARD.width / 2} y="-48" textAnchor="middle">
                    {name}
                  </text>
                </g>
              );
            })}
            {lines.map(({ id, state, path }) => (
              <path key={id} className={state} d={path} />
            ))}
          </svg>
          {cards.map(({ id, state, x, y, name, about }) => (
            <div
              key={id}
              className={`card ${state}`}
              style={
                {
                  "--x": x,
                  "--y": y,
                  "--w": CARD.width,
                  "--h": CARD.height,
                } as CSSProperties
              }
            >
              <b>{name}</b>
              <span>
                {state === "work"
                  ? "Building"
                  : state === "wait"
                    ? "Waiting"
                    : about}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="chat" aria-live={theirs ? "polite" : "off"}>
        <div className="talk">
          {phase !== "typing" && (
            <>
              <h3>you</h3>
              <p className="you">{request.ask}</p>
              {said && <p className="you yes">Yes, build it</p>}
              <h3>agent</h3>
              {answer}
            </>
          )}
        </div>
        <div className={phase === "typing" ? "box on" : "box"} aria-hidden="true">
          {phase === "typing" ? (
            <>
              {request.ask.slice(0, count)}
              <i />
            </>
          ) : (
            "Ask for a change"
          )}
        </div>
      </div>
    </div>
  );
}
