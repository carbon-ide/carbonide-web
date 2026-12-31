import { githubRepoUrl, installLines, tagline } from "@/lib/copy";
import { Architect } from "./Architect";
import { CopyButton } from "./CopyButton";
import { Features } from "./Features";
import { HeroShell } from "./HeroShell";
import { Logo } from "./Logo";
import { MapScene } from "./MapScene";
import { ModeButton } from "./ModeButton";

const AGENTS = [
  [
    "claude code, codex, cursor",
    "Finds the ones you have and helps you set up the rest.",
  ],
  ["next.js only, today", "Other kinds of projects don’t open yet."],
  ["large projects", "Folders become cards. Open one to look inside."],
  ["any line", "Pick lines in a file and send them with a question."],
];

function Links() {
  return (
    <>
      <a href="#features">features</a>
      <a href="#architect">architect</a>
      <a href="#agents">agents</a>
      <a href={githubRepoUrl}>github</a>
    </>
  );
}

export function LandingPage() {
  return (
    <>
      <header id="top">
        <nav className="in bar" aria-label="Main">
          <a className="logo" href="#top" aria-label="Carbonide">
            <Logo />
          </a>
          <Links />
          <ModeButton />
        </nav>
      </header>
      <main>
        <section className="hero">
          <div className="in">
            <div className="intro">
              <h1>Lead your agents</h1>
              <p className="lead">{tagline}</p>
              <div className="buttons">
                <a className="btn main" href={githubRepoUrl}>
                  View on GitHub
                </a>
                <a className="btn" href="#architect">
                  See how it works
                </a>
              </div>
            </div>
            <MapScene />
            <HeroShell />
          </div>
        </section>
        <section id="features">
          <div className="in">
            <h2>What you get</h2>
            <Features />
          </div>
        </section>
        <section id="architect">
          <div className="in">
            <h2>
              You are the architect <small>soon</small>
            </h2>
            <p className="lead">
              Say what you want. The plan shows up on your map first.{" "}
              <br />
              Nothing gets built until you say yes.
            </p>
            <Architect />
          </div>
        </section>
        <section id="agents">
          <div className="in two">
            <div>
              <h2>Programming is a spectrum</h2>
              <p className="lead">
                Writing it all by hand keeps the context and stays slow.{" "}
                <br />
                Full vibe coding goes fast and loses the plot.{" "}
                <br />
                Carbonide is for more of both.
              </p>
              <svg
                className="plot"
                viewBox="0 0 560 300"
                role="img"
                aria-label="Writing by hand has more context, vibe coding has more speed, Carbonide has both"
              >
                <path d="M20 10V270H540" />
                <path className="dash" d="M90 70L430 230" />
                <circle cx="90" cy="70" r="3.5" />
                <circle cx="430" cy="230" r="3.5" />
                <path className="us" d="M424 64l12 12M436 64l-12 12" />
                <text x="30" y="14">
                  more context
                </text>
                <text x="106" y="64">
                  by hand
                </text>
                <text x="446" y="235">
                  vibe coding
                </text>
                <text className="us" x="450" y="75">
                  carbonide
                </text>
                <text x="540" y="292" textAnchor="end">
                  more speed
                </text>
              </svg>
            </div>
            <div>
              <h2>Bring the agents you already use</h2>
              <dl>
                {AGENTS.map(([name, about]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{about}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
        <section id="get">
          <div className="in end">
            <div>
              <h2>Open source from day one</h2>
              <pre id="commands">
                {installLines.map((line) => (
                  <code key={line}>{`${line}\n`}</code>
                ))}
              </pre>
              <div className="buttons">
                <a className="btn main" href={githubRepoUrl}>
                  View on GitHub
                </a>
                <CopyButton />
              </div>
            </div>
            <svg
              className="mascot"
                            viewBox="0 0 200 200"
              role="img"
              aria-label="The Carbonide penguin"
            >
              <g stroke="var(--edge-of-penguin)" strokeWidth="1.5">
                <path
                  d="M62 178L82 168L94 178L90 188H54ZM138 178L118 168L106 178L110 188H146Z"
                  fill="#9a9a9a"
                />
                <path
                  d="M50 82L36 108L28 146L42 142L54 122ZM150 92L176 70L190 40L174 42L144 70Z"
                  fill="#3d3d3d"
                />
                <path
                  d="M100 14L132 26L146 56L154 100L150 150L128 176H72L50 150L46 100L54 56L68 26Z"
                  fill="#1c1c1c"
                />
              </g>
              <path
                d="M100 104L130 92L140 122L134 150L118 168H82L66 150L60 122L70 92Z"
                fill="#fff"
              />
              <path
                d="M100 104L130 92L140 122L134 150L118 168H100Z"
                fill="#d4d4d4"
              />
              <path
                d="M100 50L118 38L134 52L132 76L116 90H84L68 76L66 52L82 38Z"
                fill="#fff"
              />
              <path d="M77 54H89V66H77ZM111 54H123V66H111Z" fill="#111111" />
              <path d="M100 64L114 74L100 88L86 74Z" fill="#9a9a9a" />
              <path d="M86 74H114L100 88Z" fill="#6e6e6e" />
            </svg>
          </div>
        </section>
      </main>
      <footer>
        <div className="in bar">
          <span className="logo">
            <Logo />
          </span>
          <Links />
        </div>
      </footer>
    </>
  );
}
