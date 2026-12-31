"use client";

import {
  type FormEvent,
  type KeyboardEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { installCommands } from "@/lib/copy";
import { features } from "@/lib/features";
import { playArchitect, switchMode } from "@/lib/page";

const HELP = `features  what the ice stands for
plan      watch a feature get planned
agents    what works with it
install   how to get it
theme     light or dark
penguin   say hello
clear     empty this shell`;

const hello = () => "\\[^<>^]/  hello!";
const COMMANDS = new Map<string, () => string>([
  ["help", () => HELP],
  [
    "features",
    () =>
      features
        .map(({ name, soon }) => (soon ? `${name} (soon)` : name))
        .join("\n"),
  ],
  [
    "plan",
    () => {
      playArchitect();
      return "playing, have a look below";
    },
  ],
  ["agents", () => "claude code\ncodex\ncursor"],
  ["install", () => installCommands],
  ["theme", () => `${switchMode()} mode`],
  ["penguin", hello],
  ["hello", hello],
  ["hi", hello],
]);

/** One line at the foot of the hero that takes a few commands. */
export function HeroShell() {
  const [lines, setLines] = useState<{ id: number; text: string }[]>([]);
  const [text, setText] = useState("");
  const history = useRef<string[]>([]);
  const at = useRef(0);
  const count = useRef(0);
  const out = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (out.current) out.current.scrollTop = out.current.scrollHeight;
  }, [lines]);

  const run = (event: FormEvent) => {
    event.preventDefault();
    const typed = text.trim();
    setText("");
    if (!typed) return;
    history.current.push(typed);
    at.current = history.current.length;
    const name = typed.split(/\s+/)[0].toLowerCase();
    if (name === "clear") {
      setLines([]);
      return;
    }
    const answer =
      COMMANDS.get(name)?.() ?? `${name}: not a command here. type help`;
    const id = count.current++;
    setLines((before) =>
      [...before, { id, text: `$ ${typed}\n${answer}` }].slice(-20),
    );
  };

  const recall = (event: KeyboardEvent) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    const step = event.key === "ArrowUp" ? -1 : 1;
    at.current = Math.max(
      0,
      Math.min(history.current.length, at.current + step),
    );
    setText(history.current[at.current] ?? "");
  };

  return (
    <div className="shell">
      <div
        ref={out}
        className="out"
        role="log"
        aria-label="Shell output"
        tabIndex={lines.length ? 0 : undefined}
      >
        {lines.map((line) => (
          <p key={line.id}>{line.text}</p>
        ))}
      </div>
      <form onSubmit={run}>
        <span aria-hidden="true">$</span>
        <input
          aria-label="Type a command"
          placeholder="type help"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={recall}
        />
      </form>
      <span className="tip">this shell works</span>
    </div>
  );
}
