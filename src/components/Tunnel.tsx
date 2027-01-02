import { useLayoutEffect, useRef, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { createTunnel } from "@/lib/tunnel";

interface TunnelProps {
  /** Off, the sections simply follow each other */
  active: boolean;
  sections: { id: string; label: string; content: ReactNode }[];
}

/** How many times larger things get while the camera flies from one section to the next */
const DEPTH = 12;
/** Flights' worth of drift per screen of reading, so the camera never quite stops */
const DRIFT = 0.12;
/** Seconds the picture takes to catch up with the scroll position. Evens out mouse wheel steps. */
const CATCH_UP = 0.09;

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const between = (from: number, to: number, n: number) => clamp((n - from) / (to - from));
const ease = (n: number) => n * n * (3 - 2 * n);

interface Stop {
  view: HTMLElement;
  height: number;
  /** Scroll positions between which the camera flies to this section */
  from: number;
  to: number;
}

/**
 * One long zoom. The page enters a tunnel at the first section, and every section
 * after that comes forward out of its depths, stops to be read, and flies past.
 *
 * CSS holds the sections still during a flight (.tunnel in index.css), so the
 * browser does that part without JavaScript. This sets only scale and opacity,
 * draws the tunnel (lib/tunnel.ts), and reads the layout once per resize, never
 * while scrolling.
 *
 * With reduced motion on, there is no tunnel and the sections follow each other.
 */
export const Tunnel = ({ active, sections }: TunnelProps) => {
  const isOpen = !useReducedMotion() && active;
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!isOpen || !root || !canvas) return;
    const tunnel = createTunnel(canvas, DEPTH);

    const tracks = Array.from(root.querySelectorAll<HTMLElement>(":scope > .tunnel-stop"));
    const holds = tracks.map((track) => track.querySelector<HTMLElement>(".tunnel-hold")!);
    const stops: Stop[] = tracks.map((track) => ({
      view: track.querySelector<HTMLElement>(".tunnel-view")!,
      height: 0,
      from: 0,
      to: 1,
    }));
    let screen = 1;
    /** Where the first section reaches the top of the screen and is held */
    let mouth = 0;
    /** Where the footer starts to come in */
    let end = 0;
    let y = window.scrollY;
    let raf = 0;
    let last = 0;

    const flight = (i: number) => (y - stops[i].from) / (stops[i].to - stops[i].from);

    const render = () => {
      let travel = (DRIFT * (y - stops[0].from)) / screen;
      let speedUp = 0;
      stops.forEach(({ view, height }, i) => {
        const coming = flight(i);
        const going = i < stops.length - 1 ? flight(i + 1) : -1;
        const entering = clamp(coming);
        const leaving = clamp(going);
        travel += ease(entering);
        speedUp = Math.max(speedUp, entering * (1 - entering) * 4);

        // Far ahead it is a faint speck; passing the camera it is already gone
        const shown = ease(between(0.06, 0.55, entering)) * (1 - ease(between(0.05, 0.45, leaving)));
        const scale = leaving > 0 ? DEPTH ** ease(Math.min(leaving, 0.45)) : DEPTH ** (ease(entering) - 1);
        // Towards the middle of the screen, wherever that falls on a long section
        view.style.transformOrigin = `50% ${leaving > 0 ? height - screen / 2 : screen / 2}px`;
        view.style.transform = scale === 1 ? "" : `scale(${scale.toFixed(4)})`;
        // Only its first screen shows from afar. A straight cut, as a round one drops frames
        view.style.clipPath = entering < 1 && height > screen ? `inset(0 0 ${height - screen}px 0)` : "";
        view.style.opacity = shown === 1 ? "" : shown.toFixed(3);
        view.style.pointerEvents = shown > 0.6 ? "" : "none";
        // Its own layer just before it is needed, and sharp text again afterwards
        const near = (n: number) => n > -0.5 && n < 1;
        view.style.willChange = near(coming) || near(going) ? "transform, opacity" : "";
      });

      tunnel.draw({
        travel,
        open: clamp(flight(0)),
        centre: screen / 2 + Math.max(0, mouth - y),
        // Dim while there is something to read, and gone by the footer
        glow: (0.3 + 0.7 * speedUp) * (1 - between(end, end + screen * 0.5, y)),
      });
    };

    const tick = (now: number) => {
      raf = 0;
      const seconds = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      const gap = window.scrollY - y;
      const resting = Math.abs(gap) < 0.3;
      y = resting ? window.scrollY : y + gap * (1 - Math.exp(-seconds / CATCH_UP));
      render();
      if (!resting) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const measure = () => {
      const heights = holds.map((hold) => hold.offsetHeight);
      holds.forEach((hold, i) => hold.style.setProperty("--hold-height", `${heights[i]}px`));
      const starts = tracks.map((track) => track.getBoundingClientRect().top + window.scrollY);
      stops.forEach((stop, i) => {
        stop.height = stop.view.offsetHeight;
        stop.to = starts[i] + heights[i] - stop.height;
      });
      screen = stops[1].to - starts[1]; // 100svh
      stops.forEach((stop) => (stop.from = stop.to - screen));
      mouth = starts[0];
      end = stops[stops.length - 1].to + stops[stops.length - 1].height - screen;
      tunnel.resize();
      request();
    };

    // Tabbing to something in a section that is out of sight brings that section up
    const onFocus = (event: FocusEvent) => {
      const i = stops.findIndex((stop) => stop.view.contains(event.target as Node));
      if (i < 0) return;
      const now = window.scrollY;
      const next = stops[i + 1];
      if (now < stops[i].to - screen * 0.1) window.scrollTo({ top: stops[i].to });
      else if (next && now > next.from + screen * 0.1) window.scrollTo({ top: next.from });
    };

    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    resize.observe(canvas);
    stops.forEach((stop) => resize.observe(stop.view));
    const recolor = new MutationObserver(() => {
      tunnel.recolor();
      request();
    });
    recolor.observe(document.documentElement, { attributeFilter: ["data-theme", "data-color"] });
    measure();
    window.addEventListener("scroll", request, { passive: true });
    root.addEventListener("focusin", onFocus);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      recolor.disconnect();
      window.removeEventListener("scroll", request);
      root.removeEventListener("focusin", onFocus);
      stops.forEach(({ view }) => view.removeAttribute("style"));
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className={isOpen ? "tunnel" : undefined}>
      {isOpen && <canvas ref={canvasRef} className="tunnel-walls" aria-hidden />}
      {sections.map(({ id, label, content }) => (
        <section key={id} id={id} aria-label={label} className="tunnel-stop scroll-mt-24">
          <div className="tunnel-hold">
            <div className="tunnel-view">{content}</div>
          </div>
        </section>
      ))}
    </div>
  );
};
