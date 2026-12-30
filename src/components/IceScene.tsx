"use client";

import {
  type CSSProperties,
  type PointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { drifters, features, ripples } from "@/lib/features";
import { homeHtml, type Look, penguinHtml } from "@/lib/ice";

const home = homeHtml();
const vars = (values: Record<`--${string}`, string | number>) =>
  values as CSSProperties;
const markup = (html: string) => ({ __html: html });

/** The penguin blinks now and then, and looks toward the pointer. */
function Penguin() {
  const [look, setLook] = useState<Look>(0);
  const [shut, setShut] = useState(false);
  const box = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let open: number | undefined;
    const blink = window.setInterval(() => {
      setShut(true);
      open = window.setTimeout(() => setShut(false), 130);
    }, 4600);
    const follow = (event: globalThis.PointerEvent) => {
      const place = box.current?.getBoundingClientRect();
      if (!place) return;
      const offset = event.clientX - place.left - place.width / 2;
      setLook(offset < -160 ? -1 : offset > 160 ? 1 : 0);
    };
    window.addEventListener("pointermove", follow);
    return () => {
      window.clearInterval(blink);
      window.clearTimeout(open);
      window.removeEventListener("pointermove", follow);
    };
  }, []);

  return (
    <pre
      ref={box}
      className="penguin"
      role="img"
      aria-label="A penguin made of code, sitting on a piece of ice called your code"
      dangerouslySetInnerHTML={markup(penguinHtml({ look, shut }))}
    />
  );
}

/** The penguin on its ice, with one floating piece per feature. */
export function IceScene() {
  const [open, setOpen] = useState<string | null>(null);
  const touched = useRef(false);

  const hover = (id: string | null) => (event: PointerEvent) => {
    if (event.pointerType === "mouse") setOpen(id);
  };

  return (
    <div className="ice-box">
      <div
        className="ice"
        onKeyDown={(event) => event.key === "Escape" && setOpen(null)}
      >
        {[...ripples, ...drifters].map(([x, y, text], i) => (
          <pre
            key={`${x}-${y}`}
            className={i < ripples.length ? "ripple" : "chip"}
            style={vars({ "--x": x, "--y": y, "--late": `${-i * 0.9}s` })}
            aria-hidden="true"
          >
            {text}
          </pre>
        ))}
        <div className="home">
          <pre aria-hidden="true" dangerouslySetInnerHTML={markup(home)} />
          <Penguin />
        </div>
        <ul>
          {features.map(({ id, name, note, soon, html, at, noteAt, drift }) => (
            <li
              key={id}
              className={open === id ? "open" : undefined}
              style={vars({
                "--x": at[0],
                "--y": at[1],
                "--note-x": noteAt[0],
                "--note-y": noteAt[1],
                "--drift-x": `${drift[0]}em`,
                "--drift-y": `${drift[1]}em`,
                "--time": `${drift[2]}s`,
              })}
            >
              <button
                type="button"
                aria-label={soon ? `${name}, soon` : name}
                aria-expanded={open === id}
                aria-describedby={`note-${id}`}
                onPointerDown={(event) => {
                  touched.current = event.pointerType !== "mouse";
                }}
                onPointerEnter={hover(id)}
                onPointerLeave={hover(null)}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible"))
                    setOpen(id);
                }}
                onBlur={() => setOpen(null)}
                onClick={() => {
                  setOpen(touched.current && open === id ? null : id);
                  touched.current = false;
                }}
              >
                <pre
                  aria-hidden="true"
                  dangerouslySetInnerHTML={markup(html)}
                />
              </button>
              <p id={`note-${id}`} className="note">
                {note}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
