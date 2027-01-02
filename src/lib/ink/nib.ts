/** The word "portfolio" as pen strokes, and a slanted nib to draw them with. */

export interface Point {
  x: number;
  y: number;
}

/** A stroke sampled about every unit. `cost` is the time spent by each sample: hands slow down in tight curves. */
export interface Stroke {
  points: Point[];
  cost: number[];
  nib: number;
  blobs: boolean;
}

export const WORD_WIDTH = 760;

const MAIN =
  "14,212 40,190 62,140 72,116 69,170 64,232 59,284 66,236 71,176 76,146 96,122 122,119 137,142 131,176 107,197 80,192 98,202 130,200 160,178 180,126 160,121 148,150 154,189 178,203 202,189 208,152 196,124 181,122 195,131 222,124 240,106 246,126 263,117 268,146 266,200 284,196 302,166 316,96 322,44 316,108 313,170 319,198 340,202 358,182 376,128 394,62 392,38 378,42 371,84 369,152 366,222 360,282 374,270 381,236 386,206 404,199 426,182 446,124 426,122 414,150 419,189 442,203 465,189 470,152 459,124 445,122 459,131 486,124 506,96 526,56 528,36 515,36 505,66 502,126 502,182 510,200 530,200 548,180 560,148 566,120 564,162 566,196 584,203 604,186 622,124 602,121 590,150 595,189 618,203 641,189 646,152 635,124 621,122 636,130 668,124 700,112";

const parse = (list: string): Point[] =>
  list.split(" ").map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return { x, y };
  });

/** A smooth Catmull-Rom curve through the points */
const sample = (through: Point[]) => {
  const points: Point[] = [through[0]];
  for (let i = 0; i < through.length - 1; i++) {
    const [a, b, c, d] = [through[i - 1] ?? through[i], through[i], through[i + 1], through[i + 2] ?? through[i + 1]];
    const steps = Math.max(2, Math.ceil(Math.hypot(c.x - b.x, c.y - b.y)));
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const on = (p: number, q: number, r: number, s: number) =>
        0.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t);
      points.push({ x: on(a.x, b.x, c.x, d.x), y: on(a.y, b.y, c.y, d.y) });
    }
  }
  return points;
};

const stroke = (list: string, nib: number, blobs: boolean): Stroke => {
  const points = sample(parse(list));
  const cost = [0];
  for (let i = 1; i < points.length; i++) {
    const [a, b, c] = [points[i - 1], points[i], points[i + 1] ?? points[i]];
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    let turn = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(b.y - a.y, b.x - a.x);
    turn = i < points.length - 1 ? Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn))) : 0;
    cost.push(cost[i - 1] + length * (1 + turn * 9));
  }
  return { points, cost, nib, blobs };
};

export const WORD = {
  main: stroke(MAIN, 13, true),
  cross: stroke("296,96 318,92 343,90", 11, true),
  dot: stroke("563,85 566,90 569,95", 12, false),
  swoosh: stroke("700,112 726,140 724,180 706,224 640,248 480,258 300,256 150,250 70,244", 5, true),
};

/** Index of the sample reached when `share` (0 to 1) of the stroke's time has passed */
export const sampleAt = ({ cost }: Stroke, share: number) => {
  const goal = share * cost[cost.length - 1];
  let low = 0;
  let high = cost.length - 1;
  while (low < high) {
    const middle = (low + high) >> 1;
    if (cost[middle] < goal) low = middle + 1;
    else high = middle;
  }
  return low;
};

/**
 * Inks samples `from` to `to`. The nib keeps its angle, so strokes along it come
 * out hairline-thin and strokes across it thick.
 */
export const inkStroke = (ctx: CanvasRenderingContext2D, { points, nib, blobs }: Stroke, from: number, to: number) => {
  const half = (nib / 2) * Math.SQRT1_2;
  const blob = (at: Point, radius: number) => {
    ctx.beginPath();
    ctx.arc(at.x, at.y, radius, 0, Math.PI * 2);
    ctx.fill();
  };
  ctx.lineWidth = Math.min(1.6, nib * 0.3);
  ctx.lineCap = "round";
  for (let i = from + 1; i <= to; i++) {
    const [a, b] = [points[i - 1], points[i]];
    ctx.beginPath();
    ctx.moveTo(a.x + half, a.y - half);
    ctx.lineTo(b.x + half, b.y - half);
    ctx.lineTo(b.x - half, b.y + half);
    ctx.lineTo(a.x - half, a.y + half);
    ctx.closePath();
    ctx.fill();
    // Also closes the seams between neighbouring pieces
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }
  if (blobs && from === 0 && to > 0) blob(points[0], nib * 0.32);
  if (blobs && to === points.length - 1 && from < to) blob(points[to], nib * 0.24);
};
