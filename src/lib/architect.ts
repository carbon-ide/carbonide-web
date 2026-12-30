/**
 * The story of the "You are the architect" part: someone asks for a feature, the
 * agent draws the plan on the map, waits for a yes, then builds it.
 */

export const CARD = { width: 164, height: 54 };
const COLUMN = [0, 282, 564, 846];
const ROW = [0, 104, 208, 312, 416];

type Card = { column: number; row: number; name: string; about: string };
const card = (
  column: number,
  row: number,
  name: string,
  about: string,
): Card => ({ column, row, name, about });

const EXISTING = {
  home: card(0, 0, "/", "Home"),
  products: card(0, 1, "/products", "All products"),
  product: card(0, 2, "/products/[id]", "One product"),
  cart: card(0, 3, "/cart", "What you will buy"),
  list: card(1, 1, "ProductList", "Shows the products"),
  cartList: card(1, 3, "CartList", "Items and total"),
  getProducts: card(2, 1, "getProducts()", "Reads products"),
  getCart: card(2, 3, "getCart()", "Reads the cart"),
  productsTable: card(3, 1, "products", "Database table"),
  cartsTable: card(3, 3, "carts", "Database table"),
};
const PLANNED = {
  button: card(1, 2, "SaveButton", "On every product"),
  save: card(2, 2, "saveItem()", "Saves it for later"),
  table: card(3, 2, "saved_items", "New database table"),
  page: card(0, 4, "/saved", "Saved for later"),
  getSaved: card(2, 4, "getSaved()", "Reads saved items"),
};
type PlannedId = keyof typeof PLANNED;
type CardId = keyof typeof EXISTING | PlannedId;
const CARDS: Record<CardId, Card> = { ...EXISTING, ...PLANNED };

const LINES: ReadonlyArray<readonly [from: CardId, to: CardId]> = [
  ["home", "list"],
  ["products", "list"],
  ["product", "list"],
  ["list", "getProducts"],
  ["getProducts", "productsTable"],
  ["cart", "cartList"],
  ["cartList", "getCart"],
  ["getCart", "cartsTable"],
  ["product", "button"],
  ["button", "save"],
  ["save", "table"],
  ["page", "getSaved"],
  ["getSaved", "table"],
];

export type Request = {
  ask: string;
  plan: string;
  /** In the order they appear on the map. */
  draw: readonly PlannedId[];
  /** In the order they are built. */
  build: readonly PlannedId[];
  tests: number;
  ready: string;
};
export const requests: readonly [Request, Request] = [
  {
    ask: "Let people save a product and find it again later.",
    plan: "This adds a save button, a saved page, two functions and one table.",
    draw: ["button", "save", "table", "page", "getSaved"],
    build: ["table", "save", "button", "getSaved", "page"],
    tests: 14,
    ready: "Your saved page is ready.",
  },
  {
    ask: "Just the save button for now. The page can wait.",
    plan: "This adds a save button, one function and one table.",
    draw: ["button", "save", "table"],
    build: ["table", "save", "button"],
    tests: 9,
    ready: "Your save button is ready.",
  },
];

export type Phase =
  | "typing"
  | "reading"
  | "drawing"
  | "ask"
  | "building"
  | "done"
  | "kept"
  | "undone";
/** `count` is how many letters, drawn cards or built cards there are so far. */
export type Story = { request: 0 | 1; phase: Phase; count: number };

export const start = (request: 0 | 1 = 0): Story => ({
  request,
  phase: "typing",
  count: 0,
});
export const asking: Story = { request: 0, phase: "ask", count: 0 };

/** The story one step further. The question and the end only move on by a press. */
export function next(story: Story): Story {
  const { ask, draw, build } = requests[story.request];
  const more = (total: number, then: Phase): Story =>
    story.count < total
      ? { ...story, count: story.count + 1 }
      : { ...story, phase: then, count: 0 };
  switch (story.phase) {
    case "typing":
      return more(ask.length, "reading");
    case "reading":
      return { ...story, phase: "drawing", count: 1 };
    case "drawing":
      return more(draw.length, "ask");
    case "building":
      return story.count + 1 < build.length
        ? { ...story, count: story.count + 1 }
        : { ...story, phase: "done", count: 0 };
    default:
      return story;
  }
}

/** How long a step stays, in milliseconds. */
export function stay({ phase, count, request }: Story): number {
  switch (phase) {
    case "typing":
      return count === 0
        ? 700
        : count === requests[request].ask.length
          ? 600
          : 42;
    case "reading":
      return 1300;
    case "drawing":
      return 480;
    case "building":
      return 1200;
    default:
      return 9000;
  }
}

type CardState = "old" | "ghost" | "wait" | "work" | "done";
export type CardView = Card & {
  id: CardId;
  state: CardState;
  x: number;
  y: number;
};
export type LineView = { id: string; state: CardState; path: string };

function plannedState(story: Story, id: PlannedId): CardState | undefined {
  const { draw, build } = requests[story.request];
  const drawn = draw.indexOf(id);
  const built = build.indexOf(id);
  if (drawn < 0) return undefined;
  switch (story.phase) {
    case "drawing":
      return drawn < story.count ? "ghost" : undefined;
    case "ask":
      return "ghost";
    case "building":
      return built < story.count
        ? "done"
        : built === story.count
          ? "work"
          : "wait";
    case "done":
      return "done";
    case "kept":
      return "old";
    default:
      return undefined;
  }
}

/** Two lines meet at these cards, so one of them moves over a little. */
function linePath(from: CardId, to: CardId): string {
  const a = CARDS[from];
  const b = CARDS[to];
  const x1 = COLUMN[a.column] + CARD.width;
  const x2 = COLUMN[b.column];
  const half = CARD.height / 2;
  const y1 =
    ROW[a.row] + half - (from === "product" && to === "list" ? 13 : 0);
  const toTable = from === "getSaved" && to === "table";
  const y2 = ROW[b.row] + half + (toTable ? 12 : 0);
  const turn = x2 - (toTable ? 40 : 59);
  return `M${x1} ${y1}${y1 === y2 ? "" : `H${turn}V${y2}`}H${x2}`;
}

export function mapOf(story: Story): { cards: CardView[]; lines: LineView[] } {
  const states = new Map<CardId, CardState>();
  for (const id of Object.keys(CARDS) as CardId[]) {
    const state =
      id in PLANNED ? plannedState(story, id as PlannedId) : "old";
    if (state) states.set(id, state);
  }
  const cards = [...states].map(([id, state]) => ({
    ...CARDS[id],
    id,
    state,
    x: COLUMN[CARDS[id].column],
    y: ROW[CARDS[id].row],
  }));
  const order: CardState[] = ["ghost", "wait", "work", "done"];
  const lines = LINES.flatMap(([from, to]) => {
    const ends = [states.get(from), states.get(to)];
    if (ends.includes(undefined)) return [];
    const state = order.find((one) => ends.includes(one)) ?? "old";
    return { id: `${from}-${to}`, state, path: linePath(from, to) };
  });
  return { cards, lines };
}

export type Row = { mark: "ok" | ".." | "--"; text: string };
export function buildRows(story: Story): Row[] {
  return requests[story.request].build.map((id, i) => ({
    mark: i < story.count ? "ok" : i === story.count ? ".." : "--",
    text: CARDS[id].name,
  }));
}

/** Which part of the map a small screen looks at, from 0 (left) to 1 (right). */
export function focusOf(story: Story): number {
  const { draw, build } = requests[story.request];
  const id =
    story.phase === "drawing"
      ? draw[story.count - 1]
      : story.phase === "building"
        ? build[story.count]
        : undefined;
  if (id) return CARDS[id].column / 3;
  return story.phase === "typing" || story.phase === "reading" ? 0 : 1 / 3;
}
