import { githubRepoUrl } from "@/lib/copy";
import { penguinHtml } from "@/lib/penguin";
import { LandingBehaviour } from "./LandingBehaviour";
import { Logo } from "./Logo";

export function LandingPage() {
  return (
    <>
      <header>
        <div className="in">
          <a className="logo" href="#top" aria-label="Carbonide">
            <Logo />
          </a>
          <a className="x" href="#how">
            how it works
          </a>
          <a className="x" href="#agents">
            agents
          </a>
          <a href={githubRepoUrl}>github</a>
          <button id="mode" aria-label="Switch light or dark" type="button">
            light
          </button>
        </div>
      </header>
      <section id="top">
        <div className="in">
          <div className="hero">
            <div>
              <h1>Keep up with your agents</h1>
              <p className="sub">
                See every agent’s work on one live graph, as it happens.
              </p>
              <div className="cta">
                <a className="btn main" href={githubRepoUrl}>
                  View on GitHub
                </a>
                <a className="btn" href="#how">
                  See how it works
                </a>
              </div>
            </div>
            <fieldset className="pen">
              <legend>penguin.txt</legend>
              <pre
                id="pg"
                role="img"
                aria-label="A penguin made of code"
                dangerouslySetInnerHTML={{ __html: penguinHtml() }}
              />
            </fieldset>
          </div>
          <div className="demo p5" id="demo">
            <fieldset className="map">
              <legend>
                <b>map</b>
                {" mini-next"}
              </legend>
              <div className="view">
                <div className="stage">
                  <svg width="844" height="470">
                    <path className="hit" d="M236 62H434" />
                    <path d="M236 170H372V372H434" />
                    <path d="M236 278H372" />
                    <path className="hit" d="M236 386H336V112H434" />
                  </svg>
                  <button
                    className="card far"
                    data-f="/"
                    id="home"
                    style={{ left: "20px", top: "22px" }}
                    type="button"
                  >
                    <b>/</b>
                    <i>Home, greets visitors</i>
                  </button>
                  <button
                    className="card far"
                    data-f="/about"
                    style={{ left: "20px", top: "130px" }}
                    type="button"
                  >
                    <b>/about</b>
                    <i>Who we are</i>
                  </button>
                  <button
                    className="card far"
                    data-f="/blog/[slug]"
                    style={{ left: "20px", top: "238px" }}
                    type="button"
                  >
                    <b>/blog/[slug]</b>
                    <i>One blog post</i>
                  </button>
                  <button
                    className="card far"
                    data-f="/api/hello"
                    id="api"
                    style={{ left: "20px", top: "346px" }}
                    type="button"
                  >
                    <b>/api/hello</b>
                    <i>Returns the greeting</i>
                  </button>
                  <div className="card on" id="greet">
                    <b>
                      <span>greet</span>
                      <span className="g n">+2</span>
                      <span className="r n">-1</span>
                    </b>
                    <i>Builds the greeting text</i>
                    <div id="code">
                      <span>{"  export function greet(name) {"}</span>
                      <span className="del">
                        <s className="r">{"-"}</s>
                        {"   return `Hi ${name}`"}
                      </span>
                      <span className="add">
                        <s className="g">{"+"}</s>
                        {"   const who = name.trim() || 'there'"}
                      </span>
                      <span className="add">
                        <s className="g">{"+"}</s>
                        {"   return `Hello, ${who}`"}
                      </span>
                      <span>{"  }"}</span>
                    </div>
                    <div className="act">
                      <em id="msg">2 files use this</em>
                      <button data-c="discard" type="button">
                        Discard
                      </button>
                      <button className="main" data-c="accept" type="button">
                        Accept
                      </button>
                    </div>
                  </div>
                  <button
                    className="card"
                    data-f="Button"
                    id="btn"
                    style={{ left: "434px", top: "334px" }}
                    type="button"
                  >
                    <b>Button</b>
                    <i>The one button we use</i>
                  </button>
                </div>
                <div className="stat">
                  <span>main</span>
                  <span id="st">1 change to review</span>
                  <span>claude code connected</span>
                </div>
              </div>
            </fieldset>
            <fieldset>
              <legend>
                <b>agent</b>
                {" claude code"}
              </legend>
              <ul id="log" />
            </fieldset>
            <fieldset className="sh">
              <legend>
                <b>shell</b>
                {" drives this demo"}
              </legend>
              <div id="out" role="log" tabIndex={0} aria-label="Shell output" />
              <form id="f">
                <span className="a">$</span>
                <input
                  id="cli"
                  aria-label="Type a command"
                  placeholder="type help"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
              </form>
              <div className="chips">
                <button data-c="run" type="button">
                  run
                </button>
                <button data-c="accept" type="button">
                  accept
                </button>
                <button data-c="penguin" type="button">
                  penguin
                </button>
                <button data-c="help" type="button">
                  help
                </button>
              </div>
            </fieldset>
          </div>
        </div>
      </section>
      <section id="how">
        <div className="in pad">
          <h2>Watch the work, then decide what stays</h2>
          <div className="three">
            <fieldset>
              <legend>open</legend>
              <pre aria-hidden="true">
                <span className="d">{"["}</span>
                {" /          "}
                <span className="d">{"]--+"}</span>
                {"\n              "}
                <span className="d">{"+->"}</span>{" "}
                <span className="a">{"[ greet  ]"}</span>
                {"\n"}
                <span className="d">{"["}</span>
                {" /api/hello "}
                <span className="d">{"]--+"}</span>
                {"\n\n"}
                <span className="d">{"["}</span>
                {" /about     "}
                <span className="d">{"]--+"}</span>
                {"\n              "}
                <span className="d">{"+->"}</span>
                {" [ Button ]\n"}
                <span className="d">{"["}</span>
                {" /blog      "}
                <span className="d">{"]--+"}</span>
              </pre>
              <h3>Open a folder</h3>
              <p>
                Carbonide reads the code and draws it as a map. Every file is a
                card that says what it does, with lines to the files it uses.
              </p>
            </fieldset>
            <fieldset>
              <legend>ask</legend>
              <pre aria-hidden="true">
                {"yours  "}
                <span className="d">{"o--------------------"}</span>
                {"o\n        "}
                <span className="d">{"\\                  ."}</span>
                {"\n         "}
                <span className="d">{"\\                ."}</span>
                {"\nagent     "}
                <span className="a">{"o----o----o"}</span>{" "}
                <span className="d">{". . ."}</span>
                {"\n          "}
                <span className="d">{"|    |    |"}</span>
                {"\n          read edit test"}
              </pre>
              <h3>Ask an agent</h3>
              <p>
                It works in its own copy of the project, so your files don’t
                change while it thinks. Run several at once and follow each one.
              </p>
            </fieldset>
            <fieldset>
              <legend>decide</legend>
              <pre aria-hidden="true">
                {"greet             "}
                <span className="g">{"+2"}</span>{" "}
                <span className="r">{"-1"}</span>
                {"\n\n"}
                <span className="r">{"- return `Hi ${name}`"}</span>
                {"\n"}
                <span className="g">{"+ return `Hello, ${who}`"}</span>
                {"\n\n"}
                <span className="d">{"used by"}</span>
                {" / "}
                <span className="d">{"and"}</span>
                {" /api/hello\n[ discard ]   "}
                <span className="a">{"[ accept ]"}</span>
              </pre>
              <h3>Keep it or drop it</h3>
              <p>
                Changed cards open with their edits, and the lines show what
                else they touch. Accept it, or discard it and your files stay
                the same.
              </p>
            </fieldset>
          </div>
        </div>
      </section>
      <section>
        <div className="in pad two">
          <div>
            <h2>Programming is a spectrum.</h2>
            <p>
              Manual work keeps the context and stays slow. Full vibe coding
              goes fast and loses the plot. Carbonide is for more context and
              more speed.
            </p>
          </div>
          <fieldset>
            <legend>spectrum.txt</legend>
            <pre
              id="plot"
              role="img"
              aria-label="Manual work has more context, full vibe coding has more speed, Carbonide has both"
            >
              <span className="d">{"more context\n^"}</span>
              {"\n"}
              <span className="d">{"|"}</span>
              {"  o manual work                "}
              <span className="a">{"<< carbonide"}</span>
              {"\n"}
              <span className="d">
                {
                  "|     .\n|         .\n|             .\n|                 .\n|                     .\n|"
                }
              </span>
              {"                         o full vibe coding\n"}
              <span className="d">
                {
                  "+-------------------------------------------->\n                                    more speed"
                }
              </span>
            </pre>
          </fieldset>
        </div>
      </section>
      <section id="agents">
        <div className="in pad two" style={{ alignItems: "start" }}>
          <h2>Bring the agents you already use</h2>
          <fieldset>
            <legend>readme</legend>
            <dl>
              <div>
                <dt>
                  claude code
                  <br />
                  codex
                  <br />
                  cursor
                </dt>
                <dd>
                  Carbonide finds the ones on your computer and helps you set up
                  the rest.
                </dd>
              </div>
              <div>
                <dt>next.js only, today</dt>
                <dd>
                  That is what the map can read right now. Other kinds of
                  projects don’t open yet.
                </dd>
              </div>
              <div>
                <dt>60+ files</dt>
                <dd>
                  Folders become cards, so large projects stay readable. Open
                  one to see what is inside.
                </dd>
              </div>
              <div>
                <dt>ask about any line</dt>
                <dd>Pick lines in a file and send them with your question.</dd>
              </div>
            </dl>
          </fieldset>
        </div>
      </section>
      <section id="get">
        <div className="in pad">
          <h2>Open source from day one</h2>
          <div className="end">
            <svg
              className="p"
              id="fp"
              viewBox="0 0 200 200"
              role="img"
              aria-label="The Carbonide penguin"
            >
              <g stroke="var(--dim)" strokeWidth="1.5">
                <path
                  d="M62 178L82 168L94 178L90 188H54ZM138 178L118 168L106 178L110 188H146Z"
                  fill="#8fb3ff"
                />
                <path
                  d="M50 82L36 108L28 146L42 142L54 122ZM150 92L176 70L190 40L174 42L144 70Z"
                  fill="#343d57"
                />
                <path
                  d="M100 14L132 26L146 56L154 100L150 150L128 176H72L50 150L46 100L54 56L68 26Z"
                  fill="#1b2030"
                />
              </g>
              <path
                d="M100 104L130 92L140 122L134 150L118 168H82L66 150L60 122L70 92Z"
                fill="#fff"
              />
              <path
                d="M100 104L130 92L140 122L134 150L118 168H100Z"
                fill="#cbd8f3"
              />
              <path
                d="M100 50L118 38L134 52L132 76L116 90H84L68 76L66 52L82 38Z"
                fill="#fff"
              />
              <path d="M77 54H89V66H77ZM111 54H123V66H111Z" fill="#101114" />
              <path d="M100 64L114 74L100 88L86 74Z" fill="#8fb3ff" />
              <path d="M86 74H114L100 88Z" fill="#5e8cf0" />
            </svg>
            <fieldset>
              <legend>install</legend>
              <pre id="cmd">
                <span>{"$ "}</span>
                {"git clone https://github.com/carbon-ide/carbonide-app\n"}
                <span>{"$ "}</span>
                {"cd carbonide-app\n"}
                <span>{"$ "}</span>
                {"npm install\n"}
                <span>{"$ "}</span>
                {"npm run launch"}
              </pre>
              <div className="cta">
                <a className="btn main" href={githubRepoUrl}>
                  View on GitHub
                </a>
                <button id="copy" type="button">
                  Copy commands
                </button>
              </div>
            </fieldset>
          </div>
        </div>
      </section>
      <footer>
        <div className="in">
          <span className="logo">
            <Logo />
          </span>
          <a href="#how">how it works</a>
          <a href="#agents">agents</a>
          <a href={githubRepoUrl}>github</a>
        </div>
      </footer>
      <LandingBehaviour />
    </>
  );
}
