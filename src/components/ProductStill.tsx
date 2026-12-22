import styles from "./product-still.module.css";

const icon = (name: string) => `/landing/${name}.svg`;

function Icon({
  name,
  size,
}: {
  name: string;
  size: number;
}) {
  return (
    // Decorative product chrome. Native SVG dimensions stay on the wrapper.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={icon(name)} alt="" width={size} height={size} />
  );
}

function NodeCard({
  title,
  meta,
  metaTone = "text",
  badge,
  fill,
  stroke,
  pad = 6,
  radius = 6,
}: {
  title: string;
  meta: string;
  metaTone?: "text" | "weak";
  badge?: string;
  fill: string;
  stroke: string;
  pad?: number;
  radius?: number;
}) {
  return (
    <div
      className={styles.nodeCard}
      style={{
        background: fill,
        borderColor: stroke,
        padding: pad,
        borderRadius: radius,
      }}
    >
      <div className={styles.nodeTitleRow}>
        {badge ? <span className={styles.fnBadge}>{badge}</span> : null}
        <span className={styles.nodeTitle}>{title}</span>
      </div>
      <span
        className={styles.nodeMeta}
        style={{
          color:
            metaTone === "weak" ? "var(--color-text-weak)" : "var(--color-text)",
        }}
      >
        {meta}
      </span>
    </div>
  );
}

export function ProductStill() {
  return (
    <div className={styles.still} aria-hidden="true">
      <div className={styles.top}>
        <p className={styles.topBrand}>Carbonide</p>
        <div className={styles.spacer} />
        <div className={styles.search}>
          <Icon name="search" size={12} />
          <span>Find a node</span>
        </div>
        <div className={styles.toolbar}>
          <span className={styles.iconHit}>
            <Icon name="sidebar" size={12} />
          </span>
          <span className={`${styles.iconHit} ${styles.iconHitRaised}`}>
            <Icon name="play" size={12} />
          </span>
          <span className={styles.iconHit}>
            <Icon name="stop" size={12} />
          </span>
          <span className={styles.iconHit}>
            <Icon name="arrow-clockwise" size={12} />
          </span>
          <span className={styles.toolbarSep} />
          <span className={styles.iconHit}>
            <Icon name="gear" size={12} />
          </span>
        </div>
        <p className={styles.cmdk}>Cmd K</p>
      </div>

      <div className={styles.mid}>
        <div className={styles.canvas}>
          <div className={styles.tabs}>
            <div className={styles.tab}>
              <Icon name="graph-tab" size={12} />
              <span>geocode</span>
            </div>
            <div className={`${styles.tab} ${styles.tabSelected}`}>
              <Icon name="graph-tab-selected" size={12} />
              <span>forecast</span>
              <Icon name="close" size={12} />
            </div>
            <div className={styles.tab}>
              <Icon name="graph-tab" size={12} />
              <span>hourly</span>
            </div>
            <div className={styles.tab}>
              <Icon name="graph-tab" size={12} />
              <span>respond</span>
            </div>
            <div className={styles.spacer} />
            <div className={styles.tabOverflow}>
              <Icon name="caret-left" size={12} />
              <Icon name="caret-right" size={12} />
              <Icon name="dots-three" size={12} />
            </div>
          </div>

          <div className={styles.graph}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.edgeCityGeocode}
              src={icon("edge-city-geocode")}
              alt=""
              width={197.25}
              height={1.5}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.edgeGeocodeForecast}
              src={icon("edge-geocode-forecast")}
              alt=""
              width={198}
              height={0.75}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.edgeForecastRespond}
              src={icon("edge-forecast-respond")}
              alt=""
              width={180.75}
              height={204}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.edgeGeocodeHourly}
              src={icon("edge-geocode-hourly")}
              alt=""
              width={25.5}
              height={202.5}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.edgeHourlyRespond}
              src={icon("edge-hourly-respond")}
              alt=""
              width={198}
              height={2.25}
            />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className={styles.edgeRetryForecast}
              src={icon("edge-retry-forecast")}
              alt=""
              width={751.5}
              height={437.25}
            />

            <div className={`${styles.node} ${styles.nodeCity}`}>
              <NodeCard
                title="city"
                meta="name=Berlin"
                metaTone="weak"
                badge="fn"
                fill="var(--color-raised)"
                stroke="var(--color-stroke-strong)"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portIn} src={icon("port-in")} alt="" width={10.5} height={10.5} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portOut} src={icon("port-out")} alt="" width={10.5} height={10.5} />
            </div>

            <div className={`${styles.node} ${styles.nodeGeocode}`}>
              <NodeCard
                title="geocode"
                meta="GET /v1/search"
                fill="#48301c"
                stroke="#e89448"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portIn} src={icon("port-out")} alt="" width={10.5} height={10.5} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portOut} src={icon("port-out")} alt="" width={10.5} height={10.5} />
            </div>

            <div className={`${styles.node} ${styles.nodeHourly}`}>
              <NodeCard
                title="hourly"
                meta="hourly=temp_2m"
                fill="#203048"
                stroke="var(--color-primary)"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portIn} src={icon("port-out")} alt="" width={10.5} height={10.5} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portOut} src={icon("port-out")} alt="" width={10.5} height={10.5} />
            </div>

            <div className={`${styles.node} ${styles.nodeRetry}`}>
              <NodeCard
                title="retry"
                meta="attempts < 3"
                fill="#342448"
                stroke="#b084dc"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portIn} src={icon("port-in")} alt="" width={10.5} height={10.5} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portOut} src={icon("port-out")} alt="" width={10.5} height={10.5} />
            </div>

            <div className={`${styles.node} ${styles.nodeForecast}`}>
              <NodeCard
                title="forecast"
                meta="GET /v1/forecast"
                fill="#203048"
                stroke="#609cd6"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portIn} src={icon("port-out")} alt="" width={10.5} height={10.5} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portOut} src={icon("port-out")} alt="" width={10.5} height={10.5} />
            </div>

            <div className={`${styles.node} ${styles.nodeRespond}`}>
              <NodeCard
                title="respond"
                meta="join JSON"
                fill="#1c1e22"
                stroke="#5a606c"
                pad={3}
                radius={7.5}
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portIn} src={icon("port-out")} alt="" width={10.5} height={10.5} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className={styles.portOut} src={icon("port-in")} alt="" width={10.5} height={10.5} />
            </div>
          </div>
        </div>

        <aside className={styles.right}>
          <div className={styles.chatHeader}>
            <div className={`${styles.chatTab} ${styles.chatTabSelected}`}>
              <span>Run forecast</span>
              <Icon name="close-chat" size={12} />
            </div>
            <div className={styles.chatTab}>
              <span>What does forecast do?</span>
            </div>
          </div>
          <div className={styles.chatBody}>
            <div className={styles.userMessage}>Run the Berlin forecast.</div>
            <p className={styles.working}>Working · 12s</p>
            <p className={styles.agentMessage}>
              Geocode returned Berlin at 52.52437, 13.41053. Calling forecast for
              current temperature_2m.
            </p>
          </div>
          <div className={styles.composerWrap}>
            <div className={styles.composer}>
              <p>Ask anything</p>
              <div className={styles.composerControls}>
                <Icon name="attach" size={12} />
                <div className={styles.spacer} />
                <span>Agent · Medium</span>
                <span className={styles.send}>↑</span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <div className={styles.bottom}>
        <div className={styles.console}>
          <div className={styles.consoleHeader}>
            <div className={`${styles.consoleTab} ${styles.consoleTabSelected}`}>
              Console
            </div>
            <div className={styles.consoleTab}>Problems</div>
            <div className={styles.spacer} />
            <span className={styles.iconHit}>
              <Icon name="copy" size={12} />
            </span>
            <span className={styles.iconHit}>
              <Icon name="trash" size={12} />
            </span>
          </div>
          <div className={styles.consoleBody}>
            <p>{"> agent · forecast"}</p>
            <p className={styles.consoleWeak}>
              {"    geocode · Berlin · 52.52437, 13.41053"}
            </p>
            <p className={styles.consoleWeak}>
              {"    running forecast · GET /v1/forecast"}
            </p>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <p>forecast · running</p>
        <p className={styles.footerWeak}>6 nodes</p>
        <p className={styles.footerWeak}>0 problems</p>
        <div className={styles.spacer} />
        <p className={styles.footerWeak}>forecast running</p>
        <p className={styles.footerWeak}>100%</p>
        <Icon name="running" size={9} />
      </div>
    </div>
  );
}
