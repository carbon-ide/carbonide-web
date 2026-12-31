import { githubRepoUrl, installLines, tagline } from "@/lib/copy";
import { Architect } from "./Architect";
import { BlueprintDefs, PenguinSheet, Zones } from "./Blueprint";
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
  ["next.js first", "Next.js projects open today. More kinds are planned."],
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
      <BlueprintDefs />
      <header id="top">
        <Zones />
        <nav className="in bar" aria-label="Main">
          <a className="logo" href="#top" aria-label="Carbonide">
            <Logo />
          </a>
          <Links />
          <ModeButton />
        </nav>
      </header>
      <main>
        <section className="hero" data-zone="A">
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
        <section id="features" data-zone="B">
          <div className="in">
            <h2>What you get</h2>
            <Features />
          </div>
        </section>
        <section id="architect" data-zone="C">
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
        <section id="agents" data-zone="D">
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
        <section id="get" data-zone="E">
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
            <PenguinSheet />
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
