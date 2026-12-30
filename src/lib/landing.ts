import { installCommands } from "./copy";
import { penguinHtml, TYPED_ALL } from "./penguin";

type Card = { path: string; about: string; uses: string };

const LOG: ReadonlyArray<readonly [tone: string, mark: string, text: string]> =
  [
    ["a", ">", "Greet people properly, and handle an empty name."],
    ["g", "ok", "read 3 files"],
    ["g", "ok", "edited greet +2 -1"],
    ["d", "..", "2 files use greet"],
    ["g", "ok", "ran tests, 12 passed"],
    ["a", "**", "Ready to review. With no name it now says Hello, there."],
  ];
const REVIEW = LOG.length - 1;
/** How long each step of the demo stays, in milliseconds. */
const WAIT = [1500, 1500, 1500, 1300, 1300, 12000];
const WAVE_FRAMES = 18;

const CARDS: Record<string, Card> = {
  "/": { path: "app/page.tsx", about: "Home, greets visitors", uses: "greet" },
  "/about": { path: "app/about/page.tsx", about: "Who we are", uses: "Button" },
  "/blog/[slug]": {
    path: "app/blog/[slug]/page.tsx",
    about: "One blog post",
    uses: "Button",
  },
  "/api/hello": {
    path: "app/api/hello/route.ts",
    about: "Returns the greeting",
    uses: "greet",
  },
  Button: {
    path: "components/Button.tsx",
    about: "The one button we use",
    uses: "nothing",
  },
  greet: {
    path: "lib/greet.ts",
    about: "Builds the greeting text",
    uses: "nothing",
  },
};

const HELP = `run       start the agent again
accept    keep the change
discard   drop the change
ls        list the cards
cat NAME  look at one card
agents    what works with it
install   how to get it
penguin   say hello
theme     light or dark
clear     empty this shell`;

const byId = <T extends HTMLElement = HTMLElement>(id: string) => {
  const element = document.getElementById(id);
  if (!element) throw new Error(`The landing page has no #${id}`);
  return element as T;
};

/** Starts everything that moves or reacts on the page. Returns a function that stops it. */
export function startLanding(): () => void {
  const stop = new AbortController();
  const { signal } = stop;
  const still = window.matchMedia("(prefers-reduced-motion:reduce)").matches;

  const demo = byId("demo");
  const log = byId("log");
  const out = byId("out");
  const input = byId<HTMLInputElement>("cli");
  const penguin = byId("pg");
  const message = byId("msg");
  const status = byId("st");
  const mode = byId("mode");
  const copy = byId("copy");
  const lit = ["home", "api", "greet"].map((id) => byId(id));
  const reviewButtons =
    document.querySelectorAll<HTMLButtonElement>(".act button");

  // Penguin
  let frame = 0;
  let typed: number | undefined = still ? undefined : 0;
  let look: -1 | 0 | 1 = 0;
  let wave = 0;
  const drawPenguin = () => {
    let wings: "down" | "mid" | "up" = "down";
    if (wave > 0) {
      wave--;
      wings = wave % 6 > 2 ? "mid" : "up";
    }
    penguin.innerHTML = penguinHtml({
      wings,
      look,
      typed,
      eyes: frame % 46 === 30 ? "shut" : "open",
      shift: typed === undefined ? frame >> 1 : 0,
    });
    if (typed !== undefined && (typed += 9) > TYPED_ALL) typed = undefined;
    frame++;
  };
  let penguinTimer: number | undefined;
  if (!still) {
    drawPenguin();
    penguinTimer = window.setInterval(drawPenguin, 110);
    window.addEventListener(
      "pointermove",
      (event) => {
        const box = penguin.getBoundingClientRect();
        const offset = event.clientX - box.left - box.width / 2;
        look = offset < -160 ? -1 : offset > 160 ? 1 : 0;
      },
      { signal },
    );
  }

  // Demo
  let step = REVIEW;
  let outcome: "accepted" | "discarded" | null = null;
  let auto = !still;
  let stepTimer: number | undefined;

  const writeLog = (lines: typeof LOG) => {
    log.replaceChildren(
      ...lines.map(([tone, mark, text]) => {
        const item = document.createElement("li");
        const sign = document.createElement("span");
        sign.className = tone;
        sign.textContent = mark;
        const words = document.createElement("span");
        words.textContent = text;
        item.append(sign, words);
        return item;
      }),
    );
  };
  const setReviewable = (on: boolean) => {
    for (const button of reviewButtons) button.disabled = !on;
  };
  const show = (next: number) => {
    step = next;
    outcome = null;
    demo.className = `demo p${next}`;
    writeLog(LOG.slice(0, next + 1));
    const [home, api, greet] = lit;
    const users = next === 1 || next >= 3;
    home.classList.toggle("on", users);
    api.classList.toggle("on", users);
    greet.classList.toggle("on", next > 0);
    message.textContent =
      next < 2 ? "Reading" : next < REVIEW ? "Working" : "2 files use this";
    status.textContent =
      next < REVIEW ? "1 agent working" : "1 change to review";
    setReviewable(next === REVIEW);
  };
  const play = () => {
    window.clearTimeout(stepTimer);
    stepTimer = window.setTimeout(() => {
      if (step < REVIEW) show(step + 1);
      else if (auto) show(0);
      else return;
      play();
    }, WAIT[step]);
  };
  const finish = (accepted: boolean) => {
    window.clearTimeout(stepTimer);
    show(accepted ? REVIEW : 1);
    outcome = accepted ? "accepted" : "discarded";
    demo.classList.add(accepted ? "done" : "gone");
    writeLog([
      accepted
        ? ["g", "ok", "greet is now in your project"]
        : ["d", "--", "change dropped, your files are the same"],
    ]);
    message.textContent = accepted ? "Accepted" : "Discarded";
    status.textContent = "nothing to review";
    for (const card of lit) card.classList.remove("on");
    setReviewable(false);
    if (accepted) wave = WAVE_FRAMES;
  };

  // Shell
  const say = (text: string, tone = "") => {
    const line = document.createElement("div");
    line.textContent = text;
    line.className = tone;
    out.append(line);
    out.scrollTop = out.scrollHeight;
  };
  const switchMode = () => {
    const next =
      document.documentElement.dataset.mode === "light" ? "dark" : "light";
    document.documentElement.dataset.mode = next;
    mode.textContent = next === "light" ? "dark" : "light";
    return next;
  };
  const review = (accepted: boolean) => {
    const verb = accepted ? "accept" : "discard";
    if (outcome) say(`nothing to ${verb}. type run`);
    else if (step < REVIEW) say("the agent is still working");
    else {
      finish(accepted);
      if (accepted) say("accepted. 1 file changed", "g");
      else say("discarded. nothing changed");
    }
  };
  const list = () => say(Object.keys(CARDS).join("\n"));
  const greet = () => {
    wave = WAVE_FRAMES;
    say("\\[^<>^]/  hello!", "a");
  };
  const commands = new Map<string, (argument: string) => void>([
    ["help", () => say(HELP)],
    [
      "run",
      () => {
        show(0);
        play();
        say("agent started, watch the map");
      },
    ],
    ["accept", () => review(true)],
    ["discard", () => review(false)],
    ["ls", list],
    ["map", list],
    [
      "cat",
      (name) => {
        const found = Object.entries(CARDS).find(
          ([key]) => key.toLowerCase() === name.toLowerCase(),
        );
        if (found)
          say(`${found[1].path}\n${found[1].about}\nuses ${found[1].uses}`);
        else say("no such card. type ls", "r");
      },
    ],
    ["agents", () => say("claude code\ncodex\ncursor")],
    ["install", () => say(installCommands)],
    ["penguin", greet],
    ["hello", greet],
    ["hi", greet],
    ["theme", () => say(`${switchMode()} mode`)],
    ["clear", () => out.replaceChildren()],
  ]);

  const history: string[] = [];
  let historyAt = 0;
  const run = (line: string) => {
    const text = line.trim();
    if (!text) return;
    history.push(text);
    historyAt = history.length;
    auto = false;
    const [name, ...rest] = text.split(/\s+/);
    const command = commands.get(name.toLowerCase());
    if (name.toLowerCase() !== "clear") say(`$ ${text}`, "d");
    if (command) command(rest.join(" "));
    else say(`${name}: not a command here. type help`, "r");
  };

  byId("f").addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      run(input.value);
      input.value = "";
    },
    { signal },
  );
  input.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
      event.preventDefault();
      const next = historyAt + (event.key === "ArrowUp" ? -1 : 1);
      historyAt = Math.max(0, Math.min(history.length, next));
      input.value = history[historyAt] ?? "";
    },
    { signal },
  );
  for (const button of document.querySelectorAll<HTMLElement>("[data-c]"))
    button.addEventListener("click", () => run(button.dataset.c ?? ""), {
      signal,
    });
  for (const card of document.querySelectorAll<HTMLElement>("[data-f]"))
    card.addEventListener("click", () => run(`cat ${card.dataset.f}`), {
      signal,
    });
  mode.addEventListener("click", switchMode, { signal });

  let copyTimer: number | undefined;
  copy.addEventListener(
    "click",
    async () => {
      try {
        await navigator.clipboard.writeText(installCommands);
        copy.textContent = "Copied";
      } catch {
        window.getSelection()?.selectAllChildren(byId("cmd"));
        copy.textContent = "Selected";
      }
      window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(
        () => (copy.textContent = "Copy commands"),
        1800,
      );
    },
    { signal },
  );

  out.replaceChildren();
  say("This shell controls the map.\nAccept the change, or type help.");
  show(REVIEW);
  if (!still) play();

  return () => {
    stop.abort();
    window.clearInterval(penguinTimer);
    window.clearTimeout(stepTimer);
    window.clearTimeout(copyTimer);
  };
}
