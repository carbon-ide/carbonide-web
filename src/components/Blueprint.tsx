/** The drafting marks that make the page read as one technical drawing. */

/** Lines, text and hatching on the floor of a drawing go through this. */
export const FLOOR = "matrix(.866 .5 -.866 .5 0 0)";

/** Shared patterns. Goes on the page once, and takes no room. */
export function BlueprintDefs() {
  return (
    <svg className="defs" width="0" height="0" aria-hidden="true">
      <defs>
        <pattern
          id="floor-grid"
          width="22"
          height="22"
          patternUnits="userSpaceOnUse"
          patternTransform={FLOOR}
        >
          <path d="M22 0H0V22" />
        </pattern>
        <radialGradient id="fade-out">
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="fade" maskContentUnits="objectBoundingBox">
          <rect width="1" height="1" fill="url(#fade-out)" />
        </mask>
      </defs>
    </svg>
  );
}

/** Graph paper lying on the floor, faint toward its edges. */
export function FloorGrid({ box: [x, y, width, height] }: { box: readonly number[] }) {
  return (
    <rect
      className="floor-grid"
      x={x}
      y={y}
      width={width}
      height={height}
      fill="url(#floor-grid)"
      mask="url(#fade)"
    />
  );
}

/** Numbers along the top edge, like on the border of a large drawing. */
export function Zones() {
  return (
    <div className="zones" aria-hidden="true">
      {[1, 2, 3, 4, 5, 6, 7, 8].map((zone) => (
        <span key={zone}>{zone}</span>
      ))}
    </div>
  );
}

const TITLE_BLOCK = [
  ["Project", "Carbonide"],
  ["Drawn by", "You and your agents"],
  ["License", "MIT"],
  ["Works with", "Next.js, more planned"],
];

/** The penguin as a measured drawing, with a title block below it. */
export function PenguinSheet() {
  return (
    <figure className="drawing">
      <svg
        viewBox="-20 -12 240 230"
        role="img"
        aria-label="The Carbonide penguin as a technical drawing"
      >
        <path className="axis" d="M100 -4V202M14 100H198" />
        <g className="lines">
          <path d="M62 178L82 168L94 178L90 188H54ZM138 178L118 168L106 178L110 188H146Z" />
          <path d="M50 82L36 108L28 146L42 142L54 122ZM150 92L176 70L190 40L174 42L144 70Z" />
          <path
            className="body"
            d="M100 14L132 26L146 56L154 100L150 150L128 176H72L50 150L46 100L54 56L68 26Z"
          />
          <path d="M100 104L130 92L140 122L134 150L118 168H82L66 150L60 122L70 92ZM100 104V168" />
          <path d="M100 50L118 38L134 52L132 76L116 90H84L68 76L66 52L82 38Z" />
          <path d="M100 64L114 74L100 88L86 74ZM86 74H114" />
        </g>
        <path className="eyes" d="M77 54H89V66H77ZM111 54H123V66H111Z" />
        <g className="size">
          <path d="M28 150V210M190 44V210M28 205H190M25 208L31 202M187 208L193 202" />
          <path d="M96 14H4M50 188H4M9 14V188M6 17L12 11M6 191L12 185" />
          <text x="109" y="201" textAnchor="middle">
            162
          </text>
          <text x="5" y="101" textAnchor="middle" transform="rotate(-90 5 101)">
            174
          </text>
        </g>
      </svg>
      <dl>
        {TITLE_BLOCK.map(([name, value]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}
