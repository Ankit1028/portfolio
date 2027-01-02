import type { Point } from "./nib";

/** Everything the pen does on the page, as a list of pieces it works through in order. */
export interface Piece {
  kind: "ink" | "write" | "move";
  from: Point;
  to: Point;
  /** Where it starts on the scroll line, and how much scroll it takes */
  start: number;
  budget: number;
  /** Scroll it takes when there is nothing to wait for */
  quickest: number;
  /** Position of the nib when `share` (0 to 1) is done */
  at: (share: number) => Point;
  show?: (share: number, color: string) => void;
  /** Elements that appear once this much of the piece is done */
  reveals: { element: HTMLElement; after: number }[];
  share: number;
  color?: string;
}

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  right: number;
  bottom: number;
  cx: number;
  cy: number;
}

const SVG = "http://www.w3.org/2000/svg";

/** Where an element lies on the page, leaving out any transform (cards are tilted, text slides in) */
export const boxOf = (element: HTMLElement, root: HTMLElement): Box => {
  let x = 0;
  let y = 0;
  for (let at: HTMLElement | null = element; at && at !== root; at = at.offsetParent as HTMLElement | null) {
    x += at.offsetLeft;
    y += at.offsetTop;
  }
  const { offsetWidth: w, offsetHeight: h } = element;
  return { x, y, w, h, right: x + w, bottom: y + h, cx: x + w / 2, cy: y + h / 2 };
};

const distance = (a: Point, b: Point) => Math.hypot(b.x - a.x, b.y - a.y);

const curve = (points: Point[]) =>
  points.slice(1).reduce((d, c, i) => {
    const [a, b, e] = [points[i - 1] ?? points[i], points[i], points[i + 2] ?? c];
    const n = (value: number) => value.toFixed(1);
    return `${d}C${n(b.x + (c.x - a.x) / 6)} ${n(b.y + (c.y - a.y) / 6)} ${n(c.x - (e.x - b.x) / 6)} ${n(c.y - (e.y - b.y) / 6)} ${n(c.x)} ${n(c.y)}`;
  }, `M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`);

/** Lifts off, travels in a low arc and comes down again */
export const moveBetween = (from: Point, to: Point) => {
  const arc = Math.min(28, distance(from, to) * 0.15);
  return (share: number): Point => {
    const t = share * share * (3 - 2 * share);
    return { x: from.x + (to.x - from.x) * t, y: from.y + (to.y - from.y) * t - Math.sin(Math.PI * share) * arc };
  };
};

/** One line of letters: the pen makes small loops along it, and each letter appears as it passes */
const writeLine = (letters: HTMLElement[], root: HTMLElement) => {
  const boxes = letters.map((letter) => boxOf(letter, root));
  const left = boxes[0].x;
  const length = boxes[boxes.length - 1].right - left;
  const middle = boxes[0].y + boxes[0].h * 0.56;
  const r = boxes[0].h * 0.13;
  const at = (share: number): Point => {
    const d = length * share;
    const turn = d / (1.15 * r);
    return { x: left + d - 0.45 * r * Math.sin(turn), y: middle + r * Math.cos(turn) - 0.3 * r };
  };
  const show = (share: number, color: string) =>
    letters.forEach((letter, i) => {
      const written = share > 0 && left + length * share >= boxes[i].cx;
      if (letter.classList.contains("is-written") === written) return;
      letter.classList.toggle("is-written", written);
      letter.style.color = written ? color : "";
    });
  return { length, at, show };
};

const linesOf = (text: HTMLElement) => {
  const lines: HTMLElement[][] = [];
  let top = NaN;
  text.querySelectorAll<HTMLElement>(".written-letter").forEach((letter) => {
    if (Math.abs(letter.offsetTop - top) > 4 || !lines.length) lines.push([]);
    top = letter.offsetTop;
    lines[lines.length - 1].push(letter);
  });
  return lines;
};

export const writing = (text: HTMLElement, root: HTMLElement) => linesOf(text).map((line) => writeLine(line, root));

/** Collects pieces, each one starting where the last one ended */
export class Route {
  readonly pieces: Piece[] = [];
  private tip: Point;

  constructor(
    private readonly root: HTMLElement,
    private readonly layer: SVGSVGElement,
    start: Point,
    /** Lowest and highest x the lines may use */
    private readonly edge: number,
  ) {
    this.tip = start;
  }

  get end() {
    return this.tip;
  }

  private add(piece: Omit<Piece, "start" | "budget" | "reveals" | "share">) {
    this.pieces.push({ ...piece, start: 0, budget: 0, reveals: [], share: 0 });
    this.tip = piece.to;
    return this;
  }

  /** Makes elements appear once `after` (0 to 1) of the latest piece is done */
  reveal(elements: Iterable<HTMLElement>, after = 0.35, piece = this.pieces[this.pieces.length - 1]) {
    for (const element of elements) piece.reveals.push({ element, after });
    return this;
  }

  move(to: Point) {
    const from = this.tip;
    if (distance(from, to) < 2) return this;
    return this.add({ kind: "move", from, to, quickest: Math.min(12, distance(from, to) * 0.06), at: moveBetween(from, to) });
  }

  /** Draws an SVG path, given in a small box of its own at (x, y) and `scale` */
  ink(d: string, x = 0, y = 0, scale = 1) {
    const path = document.createElementNS(SVG, "path");
    path.setAttribute("d", d);
    if (scale !== 1 || x || y) path.setAttribute("transform", `translate(${x} ${y}) scale(${scale})`);
    path.style.strokeWidth = String(2.6 / scale);
    path.style.visibility = "hidden";
    this.layer.append(path);

    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length} ${length + 20}`;
    const point = (along: number): Point => {
      const p = path.getPointAtLength(along);
      return { x: x + p.x * scale, y: y + p.y * scale };
    };

    // Scroll is shared out by how far down each bit goes, so the pen keeps level with the page
    const count = Math.round(Math.min(160, Math.max(6, (length * scale) / 14)));
    const spent = [0];
    let last = point(0);
    for (let i = 1; i <= count; i++) {
      const next = point((length * i) / count);
      spent.push(spent[i - 1] + Math.max(0, next.y - last.y) * 0.72 + distance(last, next) * 0.08);
      last = next;
    }
    const total = spent[count];
    const along = (share: number) => {
      if (share >= 1) return length;
      const goal = share * total;
      let i = 1;
      while (i < count && spent[i] < goal) i++;
      return (length * (i - 1 + (goal - spent[i - 1]) / (spent[i] - spent[i - 1] || 1))) / count;
    };

    const from = point(0);
    this.move(from);
    return this.add({
      kind: "ink",
      from,
      to: point(length),
      quickest: 2 + length * scale * 0.08 + Math.max(0, point(length).y - from.y) * 0.72,
      at: (share) => point(along(share)),
      show: (share, color) => {
        path.style.visibility = share > 0 ? "visible" : "hidden";
        path.style.stroke = color;
        path.style.strokeDashoffset = String(length - along(share));
      },
    });
  }

  strokes(box: HTMLElement) {
    const { x, y } = boxOf(box, this.root);
    for (const d of box.dataset.strokes?.split("|") ?? []) this.ink(d, x, y, 2);
    return this;
  }

  /** Writes a piece of text, line by line, and brings in `elements` when about a third is done */
  write(text: HTMLElement | null, elements: Iterable<HTMLElement> = []) {
    if (!text) return this;
    const lines = writing(text, this.root);
    const goal = lines.reduce((sum, line) => sum + line.length, 0) * 0.35;
    let done = 0;
    for (const { length, at, show } of lines) {
      this.move(at(0));
      this.add({ kind: "write", from: at(0), to: at(1), quickest: length * 0.17, at, show });
      if (done <= goal && done + length > goal) this.reveal(elements, (goal - done) / length);
      done += length;
    }
    return this;
  }

  thread(...points: Point[]) {
    const limit = this.root.clientWidth - this.edge;
    const inside = points.map(({ x, y }) => ({ x: Math.min(limit, Math.max(this.edge, x)), y }));
    return this.ink(curve([this.tip, ...inside]));
  }

  /** Runs out to the right at the same height, past text lying below */
  clear(x: number) {
    const { x: from, y } = this.tip;
    return this.thread({ x: from + (x - from) * 0.5, y: y + 5 }, { x, y: y + 8 });
  }

  /** A wobbly ring that goes a little further than once round */
  ring({ cx, cy }: { cx: number; cy: number }, rx: number, ry = rx, lead: Point[] = []) {
    const points = Array.from({ length: 19 }, (_, k) => {
      const turn = -2.3 + (Math.PI * 2 * 1.12 * k) / 18;
      const wobble = 1 + 0.04 * Math.sin(k * 2.1) + k * 0.002;
      return { x: cx + Math.cos(turn) * rx * wobble, y: cy + Math.sin(turn) * ry * wobble };
    });
    if (lead.length) this.thread(...lead, points[0]);
    else this.move(points[0]);
    return this.ink(curve(points));
  }

  /** From the end of one thing to the next through the empty band at `gap` */
  swing(to: Point, gap: number): Point[] {
    const { x, y } = this.tip;
    const side = Math.sign(to.x - x) || 1;
    return [
      { x: x - side * 16, y: y + (gap - y) * 0.6 },
      { x: x + (to.x - x) * 0.22, y: gap + 5 },
      { x: x + (to.x - x) * 0.6, y: gap - 7 },
      { x: to.x - side * 4, y: gap + Math.min(20, (to.y - gap) * 0.4) },
    ];
  }

  /**
   * The long way to the next heading: down a clear lane beside the content, across
   * the space between the sections with a loop on the way, and in from the left.
   */
  descend(heading: HTMLElement, lane: number, contentEnd: number, under?: number) {
    const width = this.root.clientWidth;
    const small = width < 760;
    const kicker = boxOf(heading.querySelector<HTMLElement>(".ink-kicker") ?? heading, this.root);
    const text = linesOf(heading)[0].map((letter) => boxOf(letter, this.root));
    const to = { x: text[0].x - (small ? 12 : 30), y: text[0].cy + 4 };
    const from = this.tip;
    const points: Point[] = [];

    if (under !== undefined && lane < from.x) {
      points.push({ x: from.x + 12, y: (from.y + under) / 2 }, { x: (from.x + lane) / 2, y: under });
    }
    const top = Math.max(from.y + 40, (under ?? 0) + 24);
    const bottom = contentEnd + 10;
    const turns = Math.max(0, Math.round((bottom - top) / 170));
    for (let i = 0; i <= turns && bottom > top; i++) {
      const sway = (i % 2 ? 1 : -1) * (small ? 3 : 30);
      points.push({ x: lane + sway, y: top + ((bottom - top) * i) / Math.max(1, turns) });
    }

    const gap = (Math.max(contentEnd, from.y) + kicker.y) / 2;
    const middle = { x: lane < width / 2 ? width * 0.5 : width * 0.52, y: gap };
    const r = Math.min(small ? 17 : 26, (kicker.y - contentEnd) * 0.18);
    const side = lane < width / 2 ? 1 : -1;
    points.push({ x: lane + (middle.x - lane) * 0.4, y: gap - r * 0.4 });
    for (let turn = -Math.PI; turn < 3.2; turn += Math.PI / 5) {
      points.push({ x: middle.x + side * r * (0.42 * turn - 1.35 * Math.sin(turn)), y: gap - r * Math.cos(turn) });
    }
    // Coming from the left it has to turn round first
    if (side === 1) {
      const turn = small ? 70 : 130;
      const [high, low] = [gap + r - 4, kicker.y - 16];
      points.push({ x: middle.x + turn * 0.8, y: high }, { x: middle.x + turn, y: (high + low) / 2 }, { x: middle.x + turn * 0.75, y: low });
    }
    points.push(
      { x: to.x + (middle.x - to.x) * 0.35, y: Math.min(kicker.y - 16, gap + r * 1.7) },
      { x: to.x - 4, y: kicker.y + 4 },
      to,
    );
    return this.thread(...points);
  }

  /**
   * Lays the pieces end to end along the scroll line. A piece never finishes ahead
   * of the page, and is done faster when the pen has fallen behind. Returns the end.
   */
  schedule() {
    let end = -Infinity;
    for (const piece of this.pieces) {
      piece.start = Math.max(end, piece.from.y - 60);
      const level = piece.kind === "ink" && piece.to.y - piece.from.y > 60 ? piece.to.y - 60 - piece.start : 0;
      // The further behind, the more it hurries, or it would end up above the window
      const late = Math.max(0, piece.start - (piece.from.y - 60));
      piece.budget = Math.max(1, piece.quickest / (1 + (late / 80) ** 2), level);
      end = piece.start + piece.budget;
    }
    return end;
  }
}
