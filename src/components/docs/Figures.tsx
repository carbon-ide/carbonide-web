import type { ReactNode } from "react";

/** The drawings in the docs. Markdown names one as `![caption](figure:map)`. */

type CardProps = {
  at: readonly [number, number];
  title: string;
  file?: string;
  about: string;
  more?: string;
  width?: number;
  state?: "on" | "copy";
};

function Card({ at: [x, y], title, file, about, more, width = 250, state }: CardProps) {
  return (
    <g className={`node ${state ?? ""}`} transform={`translate(${x} ${y})`}>
      <rect width={width} height={more ? 92 : 70} rx="7" />
      <text className="name" x="14" y="29">
        {title}
      </text>
      {file && (
        <text x={width - 14} y="29" textAnchor="end">
          {file}
        </text>
      )}
      <text className="about" x="14" y="53">
        {about}
      </text>
      {more && (
        <text className="more" x="14" y="75">
          {more}
        </text>
      )}
    </g>
  );
}

function Tag({ at: [x, y], children }: { at: readonly [number, number]; children: number }) {
  return (
    <g className="tag" transform={`translate(${x} ${y})`}>
      <rect width="18" height="18" />
      <text x="9" y="13" textAnchor="middle">
        {children}
      </text>
    </g>
  );
}

/** A word on a line, with the line hidden behind it. */
function Label({ at: [x, y], children, on }: { at: readonly [number, number]; children: string; on?: boolean }) {
  const width = children.length * 7 + 16;
  return (
    <g className={on ? "label on" : "label"} transform={`translate(${x} ${y})`}>
      <rect x={-width / 2} y="-8" width={width} height="16" />
      <text y="4" textAnchor="middle">
        {children}
      </text>
    </g>
  );
}

const BEFORE_LINES = 5;
const PICKED = 9;
const PICKED_CODE = [
  '  const name = "world";',
  "  if (name) {",
  "    greet(name);",
  "  } else {",
  '    greet("anon");',
  "  }",
  "  try {",
];

const CHANGES: readonly (readonly [number, " " | "+" | "-", string])[] = [
  [5, " ", "export function Button({ label }: { label: string }) {"],
  [6, "-", "  return <button className={styles.root}>{label}</button>;"],
  [6, "+", "  return ("],
  [7, "+", '    <button type="button" className={styles.root}>'],
  [8, "+", "      {label}"],
  [9, "+", "    </button>"],
  [10, "+", "  );"],
  [11, " ", "}"],
];

export const figures: Record<string, { height: number; drawing: ReactNode }> = {
  map: {
    height: 420,
    drawing: (
      <>
        <path d="M278 181H300V271H322M572 91H616" />
        <path className="on" d="M278 181H300V91H316" />
        <path className="head on" d="M315 86.5L322 91L315 95.5Z" />
        <Card at={[28, 150]} title="/" file="page.tsx" about="Greets the visitor" />
        <Card
          at={[322, 60]}
          title="Button({ label })"
          file="Button.tsx"
          about="A button with a label"
          more="+5 -1  waits for review"
          state="on"
        />
        <Card at={[322, 240]} title="greet(name)" file="greet.ts" about="No brief yet" />
        <Card at={[616, 60]} title="button.module.css" about="Styles of the button" />
        <Card at={[28, 330]} title="GET POST /api/hello" file="route.ts" about="Answers with ok" />
        <Card at={[322, 330]} title="/about" file="page.tsx" about="Who we are" />
        <Tag at={[19, 166]}>{1}</Tag>
        <Tag at={[269, 160]}>{2}</Tag>
        <Tag at={[19, 192]}>{3}</Tag>
        <Tag at={[291, 262]}>{4}</Tag>
        <Tag at={[313, 51]}>{5}</Tag>
      </>
    ),
  },
  folders: {
    height: 230,
    drawing: (
      <>
        <path d="M298 115H330V69H608M330 115V161H608" />
        <Card at={[48, 80]} title="app/" file="34 files" about="Pages and routes" />
        <Card at={[608, 34]} title="components/" file="21 files" about="Parts of the pages" />
        <Card at={[608, 126]} title="lib/" file="15 files" about="Shared functions" />
        <Label at={[469, 69]}>12</Label>
        <Label at={[469, 161]}>8</Label>
      </>
    ),
  },
  lines: {
    height: 244,
    drawing: (
      <>
        {PICKED_CODE.map((code, index) => {
          const line = BEFORE_LINES + index;
          const y = 36 + index * 28;
          return (
            <g key={line} className={line === PICKED ? "row on" : "row"}>
              {line === PICKED && <rect x="1" y={y - 18} width="904" height="27" />}
              <text x="28" y={y}>
                {line}
              </text>
              <text className="source" x="72" y={y}>
                {code}
              </text>
            </g>
          );
        })}
        <g className="press" transform="translate(724 132)">
          <rect width="150" height="34" rx="7" />
          <text x="75" y="22" textAnchor="middle">
            Ask about line {PICKED}
          </text>
        </g>
      </>
    ),
  },
  way: {
    height: 260,
    drawing: (
      <>
        <path d="M238 95H344M556 95H662" />
        <path className="head" d="M343 90.5L350 95L343 99.5ZM661 90.5L668 95L661 99.5Z" />
        <path className="on" d="M763 130V204H143V137" />
        <path className="head on" d="M138.5 137L143 130L147.5 137Z" />
        <Card at={[48, 60]} width={190} title="Your project" about="What you have open" />
        <Card at={[350, 60]} width={206} title="Isolated copy" about="Where the agent works" state="copy" />
        <Card at={[668, 60]} width={190} title="Your review" about="What the agent changed" />
        <Label at={[290, 95]}>copy</Label>
        <Label at={[608, 95]}>done</Label>
        <Label at={[453, 204]} on>
          Accept
        </Label>
      </>
    ),
  },
  changes: {
    height: 314,
    drawing: (
      <>
        <path className="rule" d="M0 48H906" />
        <text className="name" x="20" y="29">
          components/Button.tsx
        </text>
        <text className="more" x="206" y="29">
          +5 -1
        </text>
        <g className="press quiet" transform="translate(702 8)">
          <rect width="88" height="32" rx="7" />
          <text x="44" y="21" textAnchor="middle">
            Discard
          </text>
        </g>
        <g className="press" transform="translate(800 8)">
          <rect width="86" height="32" rx="7" />
          <text x="43" y="21" textAnchor="middle">
            Accept
          </text>
        </g>
        {CHANGES.map(([line, sign, code], index) => {
          const y = 80 + index * 30;
          return (
            <g key={`${line}${sign}`} className={sign === "+" ? "row on" : sign === "-" ? "row gone" : "row"}>
              {sign === "+" && <rect x="1" y={y - 19} width="904" height="30" />}
              <text x="28" y={y}>
                {line}
              </text>
              <text x="62" y={y}>
                {sign}
              </text>
              <text className="source" x="86" y={y}>
                {code}
              </text>
            </g>
          );
        })}
      </>
    ),
  },
  processes: {
    height: 190,
    drawing: (
      <>
        <path d="M228 95H258M448 95H478M668 95H698" />
        <Card at={[38, 60]} width={190} title="Window" about="src/renderer" />
        <Card at={[258, 60]} width={190} title="Bridge" about="src/preload" />
        <Card at={[478, 60]} width={190} title="Main process" about="src/main" />
        <Card at={[698, 60]} width={170} title="Host" about="src/host" />
      </>
    ),
  },
};

export function Figure({ name, caption }: { name: string; caption: string }) {
  const figure = figures[name];
  if (!figure) throw new Error(`There is no figure called ${name}`);
  return (
    <figure>
      {/* Small screens scroll the drawing sideways, so its text stays readable. */}
      <div className="figure-frame" tabIndex={0} role="group" aria-label="Drawing">
        <svg viewBox={`0 0 906 ${figure.height}`} role="img" aria-label={caption}>
          {figure.drawing}
        </svg>
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
