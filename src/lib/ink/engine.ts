import { INK_STORAGE_KEY, INKS } from "@/constants/ink.constants";
import { inkStroke, sampleAt, WORD, WORD_WIDTH, type Point, type Stroke } from "./nib";
import { boxOf, moveBetween, Route, writing, type Piece } from "./route";

/** How far down the window the pen writes */
const LEVEL = 0.62;
const DOODLE_NIB = 8;
/** Centre of the bottle's mouth, as a share of the drawing */
const BOTTLE_MOUTH = { x: 60 / 120, y: 31 / 130 };
const FONTS = ["600 36px Caveat", "400 48px 'Instrument Serif'", "italic 400 48px 'Instrument Serif'"];

interface Step {
  seconds: number;
  at: (share: number) => Point;
  lifted?: boolean;
  draw?: (share: number) => void;
}

interface Doodle {
  color: string;
  points: Point[];
}

const clamp = (n: number, low = 0, high = 1) => Math.min(high, Math.max(low, n));
const smooth = (n: number) => n * n * (3 - 2 * n);
/** Turns "this share of the way each frame" into the same speed at any frame rate */
const approach = (share: number, seconds: number) => 1 - (1 - share) ** (seconds * 60);

const savedInk = () => {
  try {
    return Math.max(0, INKS.findIndex(({ hex }) => hex === localStorage.getItem(INK_STORAGE_KEY)));
  } catch {
    return 0;
  }
};

/** Brings the notebook page to life. Returns a function that stops it and cleans up. */
export const startInk = (root: HTMLElement) => {
  const $ = <T extends Element = HTMLElement>(selector: string) => root.querySelector<T>(selector)!;
  const all = (selector: string, within: Element = root) => [...within.querySelectorAll<HTMLElement>(selector)];

  const hero = $(".ink-hero");
  const word = $<HTMLCanvasElement>(".ink-word");
  const wordInk = word.getContext("2d")!;
  const doodle = $<HTMLCanvasElement>(".ink-doodle");
  const doodleInk = doodle.getContext("2d")!;
  const greeting = $(".ink-greeting .written");
  const lines = $<SVGSVGElement>(".ink-lines");
  const pen = $(".ink-pen");
  const penBody = pen.firstElementChild as HTMLElement;
  const shadow = $(".ink-pen-shadow");
  const bottle = $(".ink-bottle");
  const clear = $(".ink-clear");
  const status = $("[data-ink-status]");

  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const stop = new AbortController();
  const { signal } = stop;
  const on = <K extends keyof HTMLElementEventMap>(target: EventTarget, type: K, run: (e: HTMLElementEventMap[K]) => void, passive = true) =>
    target.addEventListener(type, run as EventListener, { signal, passive });

  let ink = savedInk();
  let pieces: Piece[] = [];
  let routeEnd = 0;
  let writtenTo = 0;
  let size = "";
  const wordColor: string = INKS[ink].hex;
  let wordDone = false;

  // ── The word and the doodles ──
  const fit = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  };

  const colored = (ctx: CanvasRenderingContext2D, color: string) => {
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
  };

  const drawWord = (reached: Partial<Record<keyof typeof WORD, number>> = {}) => {
    fit(word, wordInk);
    const scale = word.clientWidth / WORD_WIDTH;
    wordInk.scale(scale, scale);
    colored(wordInk, wordColor);
    for (const name of Object.keys(WORD) as (keyof typeof WORD)[]) {
      inkStroke(wordInk, WORD[name], 0, wordDone ? WORD[name].points.length - 1 : reached[name] ?? 0);
    }
  };

  const doodles: Doodle[] = [];
  const nibFor = (points: Point[]): Stroke => ({ points, cost: [], nib: DOODLE_NIB, blobs: false });
  const drawDoodles = () => {
    fit(doodle, doodleInk);
    // Kept relative to the middle of the page, so they stay by the word when the window changes
    doodleInk.translate(doodle.clientWidth / 2, 0);
    for (const { color, points } of doodles) {
      colored(doodleInk, color);
      inkStroke(doodleInk, nibFor(points), 0, points.length - 1);
    }
  };

  const onWord = ({ x, y }: Point): Point => {
    const box = boxOf(word, root);
    return { x: box.x + (x * box.w) / WORD_WIDTH, y: box.y + (y * box.w) / WORD_WIDTH };
  };
  const swooshEnd = () => onWord(WORD.swoosh.points[WORD.swoosh.points.length - 1]);

  // ── What the pen writes on the way down ──
  const plan = () => {
    const width = root.clientWidth;
    const small = width < 760;
    const colors = pieces.map(({ color }) => color);
    lines.replaceChildren();

    const route = new Route(root, lines, swooshEnd(), small ? 7 : 12);
    const section = (id: string) => $(`#${id}`);
    const box = (element: HTMLElement) => boxOf(element, root);
    const headingOf = (id: string) => section(id).querySelector<HTMLElement>(".ink-heading")!;
    const textOf = (element: Element) => element.querySelector<HTMLElement>(".written")!;
    const contentEnd = (id: string) => {
      const el = section(id);
      return box(el).bottom - parseFloat(getComputedStyle(el).paddingBottom);
    };
    /** Just under a heading, where a line can cross without touching text */
    const under = (id: string) => box(textOf(headingOf(id)).closest("h2")!).bottom + 16;
    const leftLane = 9;
    const rightLane = Math.min(width - 60, width / 2 + 470);
    const beside = small ? leftLane : rightLane;
    const open = (id: string, lane: number, end: number, below?: number) => {
      const heading = headingOf(id);
      route.descend(heading, lane, end, below).write(textOf(heading), all(".fades", heading));
    };
    const fading = (id: string) => all(":scope > .fades, .ink-column .fades", section(id));

    const heroBox = box(hero);
    open("about", small ? leftLane : Math.max(40, Math.min(route.end.x - 90, width * 0.14)), heroBox.bottom - 10);
    route.reveal(fading("about"), 0.1);

    open("process", beside, contentEnd("about"), small ? under("about") : undefined);
    const steps = all(".ink-steps > li");
    steps.forEach((step, i) => {
      const number = box(step.querySelector<HTMLElement>(".ink-number")!);
      const above = i ? box(steps[i - 1]).bottom : under("process") - 10;
      const radius = small ? 42 : 46;
      const entry = { x: number.cx - radius * 0.67, y: number.cy - radius * 0.75 };
      route
        .ring(number, radius, radius, route.swing(entry, (above + number.y) / 2))
        .write(textOf(step), all(".fades", step))
        .strokes(step.querySelector<HTMLElement>(".ink-drawing")!);
    });

    open("projects", small ? leftLane : width / 2 + 540, contentEnd("process"), small ? contentEnd("process") + 14 : undefined);
    const title = box(textOf(headingOf("projects")).closest("h2")!);
    const length = Math.min(title.w * 0.7, 420);
    route.ink(`M${title.x + 4} ${title.bottom + 8}q${length * 0.3} -9 ${length * 0.55} -3t${length * 0.45} -3`);
    const cards = all(".ink-card-slot").map((element) => ({ element, ...box(element) }));
    cards.forEach((card, i) => {
      const tick = { x: card.right - 44, y: card.y - 34 };
      const previous = cards[i - 1];
      if (previous && card.y > previous.y + 40) {
        const edge = small ? width - 9 : previous.right + 26;
        const gap = (previous.bottom + card.y) / 2 - 14;
        route.thread(
          { x: edge, y: previous.y + 30 },
          { x: edge - 5, y: (previous.y + gap) / 2 },
          { x: edge, y: gap - 24 },
          { x: (edge + tick.x) / 2, y: gap + 6 },
          { x: tick.x - 12, y: tick.y - 6 },
          tick,
        );
      } else if (!previous) {
        const gap = (title.bottom + card.y) / 2;
        route.thread({ x: route.end.x + 40, y: gap - 8 }, { x: tick.x - 70, y: gap + 4 }, tick);
      }
      route.ink(`M${tick.x} ${tick.y}l9 13q10 -22 27 -32`).reveal([card.element], 0.1);
    });

    const lastCard = cards[cards.length - 1];
    open("services", small ? width - 9 : Math.min(width - 14, lastCard.right + 30), contentEnd("projects"));
    for (const service of all(".ink-services > li")) {
      route.strokes(service.querySelector<HTMLElement>(".ink-drawing")!).reveal(all(".fades", service));
    }

    open("experience", beside, contentEnd("services"), small ? box(all(".ink-services .ink-drawing")[1]).bottom + 6 : undefined);
    all(".ink-jobs > li").forEach((job, i, jobs) => {
      const stopBox = box(job.querySelector<HTMLElement>(".ink-stop")!);
      const entry = { x: stopBox.cx - 7, y: stopBox.cy - 8 };
      const above = i ? box(jobs[i - 1]).y : 0;
      const x = stopBox.cx;
      const lead = i
        ? [0.15, 0.38, 0.62, 0.85].map((part, k) => ({ x: x + (k % 2 ? 3 : -3), y: above + 30 + (stopBox.y - above - 30) * part }))
        : route.swing(entry, (under("experience") + stopBox.y) / 2);
      route.ring(stopBox, 9, 9, lead).reveal([job], 0.05);
    });

    open("skills", small ? leftLane : box(section("experience").querySelector<HTMLElement>(".ink-stop")!).cx, contentEnd("experience"));
    const groups = all(".ink-skills > li");
    groups.forEach((group, i) => {
      const name = box(group.querySelector<HTMLElement>("h3 span")!);
      const previous = groups[i - 1] && box(groups[i - 1]);
      const start = { x: name.x, y: name.bottom + 3 };
      const d = `M${start.x} ${start.y}q${name.w * 0.3} 6 ${name.w * 0.6} 0t${name.w * 0.45} -1`;
      if (!previous || name.y > previous.y + 30) {
        if (previous && !small) route.clear(previous.right + 18);
        const above = previous ? Math.max(...groups.slice(0, i).map((g) => box(g).bottom)) : under("skills") - 10;
        route.thread(...(small && previous ? [{ x: leftLane + 6, y: route.end.y + 20 }, { x: leftLane, y: (above + name.y) / 2 }] : route.swing({ x: start.x - 20, y: start.y }, (above + name.y) / 2)), start);
      }
      route.ink(d).reveal(all(".fades", group), 0.1);
    });

    if (!small) route.clear(box(groups[groups.length - 1]).right + 18);
    open("contact", small ? leftLane : Math.min(width - 42, route.end.x + 12), contentEnd("skills"), small ? route.end.y + 12 : undefined);
    route.reveal(all(":scope > .ink-text", section("contact")), 0.1);
    const button = section("contact").querySelector<HTMLElement>(".ink-button")!;
    const target = box(button);
    const tipX = Math.min(width - 16, target.right - 20);
    const tip = { x: tipX, y: target.y - 24 };
    const from = route.end;
    route.move({ x: from.x + 14, y: from.y });
    route.thread(
      { x: Math.min(width - 14, Math.max(from.x, tip.x) + (small ? 30 : 90)), y: from.y + (tip.y - from.y) * 0.3 },
      { x: Math.min(width - 10, tip.x + (small ? 40 : 80)), y: from.y + (tip.y - from.y) * 0.72 },
      tip,
    );
    route.reveal([button], 0.5);
    route.ink(`M${tip.x + 19} ${tip.y - 9}L${tip.x} ${tip.y}L${tip.x + 9} ${tip.y - 21}`);
    route.ring(target, target.w / 2 + (small ? 13 : 24), target.h / 2 + 15).reveal(all(".ink-links"), 0.5);
    const heart = box($(".ink-heart"));
    route.ink("M23 39C-6 20 3 2 15 4Q22 6 23 14Q25 5 32 4C44 3 50 21 23 39", heart.x, heart.y).reveal(all(".ink-seal"), 0.95);

    routeEnd = route.schedule();
    pieces = route.pieces;
    pieces.forEach((piece, i) => (piece.color = colors[i]));
    writtenTo = Math.max(writtenTo, pieces[0].start);
  };

  /** Shows every piece as far as `line` on the scroll line has reached it */
  const writeTo = (line: number) => {
    for (const piece of pieces) {
      const share = clamp((line - piece.start) / piece.budget);
      if (share === piece.share) continue;
      // A piece keeps the ink it was started with until it is taken back
      piece.color = share > 0 ? piece.color ?? INKS[ink].hex : undefined;
      piece.show?.(share, piece.color ?? INKS[ink].hex);
      for (const { element, after } of piece.reveals) {
        const shown = share > 0 && share >= after;
        if (element.classList.contains("is-written") === shown) continue;
        element.classList.toggle("is-written", shown);
        if (shown && piece.color) element.style.setProperty("--ink", piece.color);
      }
      piece.share = share;
    }
  };

  /** Measures again and redraws everything as it was */
  const rebuild = () => {
    size = `${root.clientWidth}x${root.scrollHeight}`;
    const top = pieces[0]?.start ?? 0;
    const share = routeEnd ? (writtenTo - top) / (routeEnd - top) : 0;
    plan();
    writtenTo = pieces[0].start + share * (routeEnd - pieces[0].start);
    writeTo(writtenTo);
    drawDoodles();
  };

  // ── Ink ──
  const fillBottle = (next: number) => {
    ink = next;
    root.style.setProperty("--ink", INKS[ink].hex);
  };
  const changeInk = () => {
    fillBottle((ink + 1) % INKS.length);
    status.textContent = `${INKS[ink].name} ink`;
    try {
      localStorage.setItem(INK_STORAGE_KEY, INKS[ink].hex);
    } catch {
      /* not remembered */
    }
  };
  fillBottle(ink);

  // Tabbing to something the pen hasn't reached yet brings it up to the pen
  const onFocus = (e: FocusEvent) => {
    const target = e.target as HTMLElement;
    if (!target.closest(".ink-section") || !target.matches(":focus-visible")) return;
    const { top } = target.getBoundingClientRect();
    if (top > window.innerHeight * 0.5) window.scrollBy({ top: top - window.innerHeight * 0.4 });
  };

  // ── The pen ──
  let at: Point = { x: window.innerWidth + 200, y: 200 };
  let lift = 1;
  let tilt = 0;
  let placed = "";

  const placePen = (target: Point, lifted: boolean, seconds: number, dipped = 0) => {
    const before = at.x;
    const gap = Math.hypot(target.x - at.x, target.y - at.y);
    // On paper the nib stays on its line. In the air, or far behind, it glides
    const follow = !lifted && gap < 70 ? 1 : approach(0.55, seconds);
    at = { x: at.x + (target.x - at.x) * follow, y: at.y + (target.y - at.y) * follow };
    lift += ((lifted ? 1 : 0) - lift) * approach(0.28, seconds);
    const speed = (at.x - before) / Math.max(seconds, 0.004);
    tilt += (clamp(speed * 0.011, -9, 9) - tilt) * approach(0.16, seconds);

    const raised = dipped ? 0 : lift * 12;
    const next = `${at.x.toFixed(2)},${at.y.toFixed(2)},${raised.toFixed(2)},${tilt.toFixed(2)},${dipped.toFixed(1)}`;
    if (next === placed) return;
    placed = next;
    pen.style.transform = `translate(${at.x}px, ${at.y - raised}px)`;
    penBody.style.transform = `rotate(${tilt}deg)`;
    // Under the surface of the ink the nib is out of sight
    pen.style.clipPath = dipped ? `inset(-600px -600px ${1 + dipped}px -600px)` : "";
    shadow.style.transform = `translate(${at.x + 5 + lift * 15}px, ${at.y + 3 + lift * 9}px) rotate(${tilt + 3}deg)`;
    shadow.style.opacity = dipped ? "0" : String(0.34 - lift * 0.19);
  };

  // ── The opening ──
  const reached: Partial<Record<keyof typeof WORD, number>> = {};
  const strokeStep = (name: keyof typeof WORD, seconds: number): Step => ({
    seconds,
    at: (share) => onWord(WORD[name].points[sampleAt(WORD[name], share)]),
    draw: (share) => {
      const next = sampleAt(WORD[name], share);
      inkStroke(wordInk, WORD[name], reached[name] ?? 0, next);
      reached[name] = next;
    },
  });

  const opening = (): Step[] => {
    const text = writing(greeting, root)[0];
    const start = (name: keyof typeof WORD) => onWord(WORD[name].points[0]);
    const end = (name: keyof typeof WORD) => onWord(WORD[name].points[WORD[name].points.length - 1]);
    const hop = (seconds: number, from: Point, to: Point): Step => ({ seconds, at: moveBetween(from, to), lifted: true });
    return [
      hop(0.7, { x: root.clientWidth + 160, y: text.at(0).y - 60 }, text.at(0)),
      { seconds: 1.1, at: text.at, draw: (share) => text.show(share, wordColor) },
      hop(0.45, text.at(1), start("main")),
      strokeStep("main", 3.3),
      hop(0.3, end("main"), start("cross")),
      strokeStep("cross", 0.35),
      hop(0.3, end("cross"), start("dot")),
      strokeStep("dot", 0.12),
      hop(0.28, end("dot"), start("swoosh")),
      strokeStep("swoosh", 1),
    ];
  };

  let steps: Step[] = [];
  let stepAt = 0;
  let stepTime = 0;
  let isReady = false;

  const finishOpening = () => {
    if (isReady) return;
    isReady = true;
    steps = [];
    wordDone = true;
    drawWord();
    writing(greeting, root).forEach((line) => line.show(1, wordColor));
    root.classList.add("is-ready");
  };

  // ── Dipping ──
  let dip: { time: number; from: Point; mouth: Point; changed: boolean; dropped: boolean } | null = null;
  const startDip = () => {
    if (still) {
      changeInk();
      return;
    }
    if (dip) return;
    finishOpening();
    const box = boxOf(bottle, root);
    dip = {
      time: 0,
      from: at,
      mouth: { x: box.x + box.w * BOTTLE_MOUTH.x, y: box.y + box.h * BOTTLE_MOUTH.y },
      changed: false,
      dropped: false,
    };
  };

  const runDip = (seconds: number) => {
    if (!dip) return;
    dip.time += seconds;
    const { mouth, from, time } = dip;
    const over = { x: mouth.x, y: mouth.y - 34 };
    if (time < 0.6) {
      placePen(moveBetween(from, over)(time / 0.6), true, seconds);
      return;
    }
    // Down for .25 s, stays for .2, up for .35
    const down = time < 0.85 ? smooth((time - 0.6) / 0.25) : time < 1.05 ? 1 : 1 - smooth(clamp((time - 1.05) / 0.35));
    const y = over.y + 50 * down;
    placePen({ x: mouth.x, y }, false, seconds, Math.max(0, y - mouth.y));
    if (time > 0.85 && !dip.changed) {
      dip.changed = true;
      changeInk();
      bottle.querySelector(".bottle-ring")?.animate(
        [{ opacity: 0.9, transform: "scale(.4)" }, { opacity: 0, transform: "scale(2.3)" }],
        { duration: 800, easing: "ease-out" },
      );
    }
    if (time > 1.3 && !dip.dropped) {
      dip.dropped = true;
      const drop = document.createElement("span");
      drop.className = "ink-drop";
      drop.style.background = INKS[ink].hex;
      root.append(drop);
      drop
        .animate(
          [{ transform: `translate(${mouth.x}px, ${over.y + 4}px) scale(.5)` }, { transform: `translate(${mouth.x}px, ${mouth.y - 4}px)` }],
          { duration: 260, easing: "cubic-bezier(.5, 0, 1, .6)" },
        )
        .finished.catch(() => {})
        .finally(() => drop.remove());
    }
    if (time > 1.65) dip = null;
  };

  // ── Drawing on the hero ──
  let pointer: Point | null = null;
  let drawing: Doodle | null = null;
  const pagePoint = (e: PointerEvent): Point => {
    const box = root.getBoundingClientRect();
    return { x: e.clientX - box.left, y: e.clientY - box.top };
  };
  const heroPoint = ({ x, y }: Point): Point => {
    const box = boxOf(hero, root);
    return { x: x - box.x - box.w / 2, y: y - box.y };
  };
  const isPaper = (e: Event) => !(e.target as Element).closest("a, button, h1, p");

  on(hero, "pointerdown", (e) => {
    if (e.pointerType === "touch" || e.button !== 0 || !isPaper(e) || dip || !isReady) return;
    hero.setPointerCapture(e.pointerId);
    pointer = pagePoint(e);
    drawing = { color: INKS[ink].hex, points: [heroPoint(pointer)] };
    doodles.push(drawing);
    clear.hidden = false;
  });
  // Drawing shouldn't also select text
  on(hero, "mousedown", (e) => isPaper(e) && e.preventDefault(), false);
  on(hero, "pointermove", (e) => {
    if (e.pointerType === "touch") return;
    pointer = pagePoint(e);
    if (!drawing) return;
    const moves = e.getCoalescedEvents?.() ?? [];
    for (const move of moves.length ? moves : [e]) drawing.points.push(heroPoint(pagePoint(move)));
    const { points, color } = drawing;
    colored(doodleInk, color);
    inkStroke(doodleInk, nibFor(points), Math.max(0, points.length - 1 - Math.max(1, moves.length)), points.length - 1);
  });
  const endDrawing = () => (drawing = null);
  on(hero, "pointerup", endDrawing);
  on(hero, "pointercancel", endDrawing);
  on(hero, "pointerleave", () => (pointer = null));
  on(clear, "click", () => {
    doodles.length = 0;
    drawDoodles();
    clear.hidden = true;
  });
  on(bottle, "click", startDip);

  // ── Every frame ──
  let frame = 0;
  let last = 0;
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const seconds = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    const scroll = window.scrollY;

    if (steps.length) {
      if (scroll > 2) finishOpening();
      else {
        stepTime += seconds;
        // A short stroke can end, and the next begin, within one frame
        while (stepAt < steps.length && stepTime >= steps[stepAt].seconds) {
          steps[stepAt].draw?.(1);
          stepTime -= steps[stepAt++].seconds;
        }
        const step = steps[stepAt];
        if (!step) finishOpening();
        else {
          const share = stepTime / step.seconds;
          step.draw?.(share);
          placePen(step.at(share), Boolean(step.lifted), seconds);
          return;
        }
      }
    }
    if (!isReady) return;

    // Where on the scroll line the pen should be. Near the end of the page it hurries, so the last lines get finished
    const range = root.scrollHeight - window.innerHeight;
    const tail = routeEnd - (range - 20 - scroll) * 2.5;
    const goal = scroll < 2 ? pieces[0].start : Math.min(routeEnd, Math.max(scroll + window.innerHeight * LEVEL, tail));
    writtenTo += (goal - writtenTo) * approach(0.22, seconds);
    if (Math.abs(goal - writtenTo) < 0.3) writtenTo = goal;
    writeTo(writtenTo);

    if (dip) {
      runDip(seconds);
      return;
    }
    if (pointer && (drawing || scroll < 2)) {
      placePen(pointer, !drawing, seconds);
      return;
    }
    let current: Piece | undefined;
    for (const piece of pieces) {
      if (piece.share <= 0) break;
      current = piece;
    }
    if (!current) placePen(swooshEnd(), true, seconds);
    else placePen(current.at(current.share), current.kind === "move" || current.share >= 1, seconds);
  };

  // ── Start ──
  const begin = () => {
    if (signal.aborted) return;
    drawWord();
    plan();
    size = `${root.clientWidth}x${root.scrollHeight}`;
    drawDoodles();

    let timer = 0;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        // Phones resize when the address bar slides away, which changes nothing here
        if (signal.aborted || size === `${root.clientWidth}x${root.scrollHeight}`) return;
        if (steps.length && size.startsWith(`${root.clientWidth}x`)) {
          // Only the height changed, such as by a font arriving: carry on writing
          rebuild();
          steps = opening();
          return;
        }
        if (!still) finishOpening();
        drawWord();
        rebuild();
      }, 150);
    });
    observer.observe(root);
    signal.addEventListener("abort", () => {
      window.clearTimeout(timer);
      observer.disconnect();
    });

    if (still) {
      wordDone = true;
      drawWord();
      writtenTo = routeEnd;
      writeTo(routeEnd);
      root.classList.add("is-ready");
      return;
    }
    root.addEventListener("focusin", onFocus, { signal });
    if (window.scrollY > 2) {
      finishOpening();
      writtenTo = window.scrollY;
    } else {
      steps = opening();
    }
    frame = requestAnimationFrame(tick);
  };

  if (still) root.classList.remove("is-live");
  // The lines are measured around the text, so wait for its fonts, but not for ever
  Promise.race([
    Promise.all(FONTS.map((font) => document.fonts.load(font))),
    new Promise((done) => window.setTimeout(done, 2500)),
  ])
    .catch(() => {})
    .then(begin)
    .catch((error) => {
      // Better a plain page than an empty one
      console.error("Ink:", error);
      cancelAnimationFrame(frame);
      root.classList.remove("is-live");
    });

  return () => {
    stop.abort();
    cancelAnimationFrame(frame);
    lines.replaceChildren();
  };
};
