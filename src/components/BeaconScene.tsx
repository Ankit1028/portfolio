import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Pause, Play } from "lucide-react";
import { useAppearance } from "@/hooks/use-theme";
import { SKY, VERTEX } from "@/lib/beacon-shaders";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const REDUCED = "(prefers-reduced-motion: reduce)";
/** Frame time while only the clouds are drifting. Scrolling draws every frame. */
const IDLE_FRAME_MS = 1000 / 30;
/** How far the camera moves into the disc, where the picture is plain black */
const INSIDE = 2.6;
/** How long the light takes to come on */
const IGNITE_SECONDS = 2.2;

interface Frame {
  time: number;
  lit: number;
  anchor: number;
  travel: number;
  zoom: number;
  accent: number[];
}

/** Returns a draw function, or null where WebGL isn't available (CSS shows a plain glow instead) */
const createRenderer = (canvas: HTMLCanvasElement) => {
  const gl = canvas.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, SKY],
  ] as const) {
    const shader = gl.createShader(type);
    if (!program || !shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  if (!program) return null;
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Beacon sky:", gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  // One triangle that covers the canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const size = at("size");
  const accent = at("accent");
  const numbers = (["time", "lit", "anchor", "travel", "zoom"] as const).map((name) => [name, at(name)] as const);

  return (frame: Frame) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(size, canvas.width, canvas.height);
    gl.uniform3f(accent, frame.accent[0], frame.accent[1], frame.accent[2]);
    numbers.forEach(([name, location]) => gl.uniform1f(location, frame[name]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
};

const readAccent = () =>
  getComputedStyle(document.documentElement)
    .getPropertyValue("--c-accent")
    .trim()
    .split(/\s+/)
    .map((channel) => Number(channel) / 255);

/**
 * The sky behind the hero and About, and the scroll animation that ties them
 * together: the camera tilts up to the eclipse while the headline blurs away,
 * then moves into the dark of the disc. Mounted only in the Beacon theme,
 * inside .opening (see pages/Index.tsx).
 */
const BeaconScene = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const camera = useRef({ travel: 0, zoom: 1 });
  const redrawRef = useRef<() => void>(() => {});
  const pausedRef = useRef(false);
  const [paused, setPaused] = useState(false);
  const [canPause, setCanPause] = useState(false);
  const { color } = useAppearance();

  // Drawing
  useEffect(() => {
    const canvas = canvasRef.current;
    const draw = canvas && createRenderer(canvas);
    if (!canvas || !draw) return;

    const reduced = window.matchMedia(REDUCED);
    let accent = readAccent();
    let anchor = 0.5;
    let clock = 0;
    let last = 0;
    let raf = 0;
    let visible = true;
    let changed = true;

    const drifting = () => !pausedRef.current && !reduced.matches;

    const tick = (now: number) => {
      raf = 0;
      if (changed || now - last >= IDLE_FRAME_MS - 2) {
        // Capping the step stops a jump after the tab was hidden
        if (drifting()) clock += Math.min(0.1, (now - last) / 1000);
        last = now;
        changed = false;
        const t = reduced.matches ? 1 : Math.min(1, clock / IGNITE_SECONDS);
        draw({ time: clock, lit: 1 - Math.pow(1 - t, 3), anchor, accent, ...camera.current });
      }
      if (drifting() && camera.current.zoom < INSIDE) request();
    };
    const request = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };
    const redraw = () => {
      changed = true;
      request();
    };
    redrawRef.current = () => {
      accent = readAccent();
      redraw();
    };

    const measure = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      // Clouds don't need full detail; phones get a little more as their pixels are smaller
      const ratio = Math.min(window.devicePixelRatio || 1, width < 700 ? 1.5 : 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      // Stand the laptop just above the hero text, whatever the screen size
      const hero = document.querySelector<HTMLElement>("#home > div");
      const text = document.querySelector<HTMLElement>("#home h1")?.parentElement;
      if (hero && text) {
        const foot = parseFloat(getComputedStyle(hero).paddingBottom);
        const y = (hero.offsetHeight - foot - text.offsetHeight - 26) / height;
        anchor = Math.min(0.72, Math.max(0.3, 1 - y));
      }
      redraw();
    };

    const resize = new ResizeObserver(measure);
    resize.observe(canvas);
    const text = document.querySelector("#home h1")?.parentElement;
    if (text) resize.observe(text);

    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      request();
    });
    sight.observe(canvas);

    const onMotionChange = () => {
      setCanPause(!reduced.matches);
      redraw();
    };
    onMotionChange();
    reduced.addEventListener("change", onMotionChange);

    return () => {
      cancelAnimationFrame(raf);
      resize.disconnect();
      sight.disconnect();
      reduced.removeEventListener("change", onMotionChange);
      redrawRef.current = () => {};
    };
  }, []);

  // Scrolling
  useGSAP(() => {
    const redraw = () => redrawRef.current();
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      camera.current = { travel: 0, zoom: 1 };

      // The headline stays put while the sky moves, then blurs out as the disc passes behind it
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".opening",
            start: "top top",
            endTrigger: "#about",
            end: "top top",
            scrub: 0.5,
          },
        })
        .to(camera.current, { travel: 1, duration: 1, ease: "sine.inOut", onUpdate: redraw }, 0)
        .to("#home > div > .grid", { opacity: 0, filter: "blur(18px)", duration: 0.2, ease: "power1.in" }, 0.37)
        .set("#home :is(a, button)", { pointerEvents: "none" }, 0.55)
        .to(".site-nav", { autoAlpha: 0, duration: 0.12 }, 0.4)
        .to(".site-nav", { autoAlpha: 1, duration: 0.08 }, 0.92);

      // The fade behind the nav waits until the eclipse has been seen
      gsap.fromTo(
        ".site-nav",
        { "--nav-fade": 0 },
        { "--nav-fade": 1, ease: "none", scrollTrigger: { trigger: "#about", start: "top top", end: "+=250", scrub: true } },
      );

      // Leaving About: into the dark, which becomes the background of the rest of the page
      gsap.to(camera.current, {
        zoom: INSIDE,
        ease: "power1.in",
        onUpdate: redraw,
        immediateRender: false,
        scrollTrigger: { trigger: "#about", start: "bottom 118%", end: "bottom 98%", scrub: 0.5 },
      });

      // The heading comes into focus as it rises. Later ones arrive through the tunnel (Tunnel.tsx)
      gsap.from("#about h2", {
        opacity: 0, // not autoAlpha, which would hide it from screen readers
        filter: "blur(14px)",
        ease: "none",
        scrollTrigger: { trigger: "#about h2", start: "top 98%", end: "top 70%", scrub: 0.4 },
      });

      // Tabbing back to a faded link in the opening brings the opening back with it
      const home = document.querySelector<HTMLElement>("#home");
      const onFocus = () => {
        const content = home?.querySelector(":scope > div > .grid");
        if (content && Number(getComputedStyle(content).opacity) < 0.5) window.scrollTo({ top: 0 });
      };
      home?.addEventListener("focusin", onFocus);
      return () => home?.removeEventListener("focusin", onFocus);
    });

    // No camera move: the sky simply shows the eclipse once About is on screen
    mm.add(REDUCED, () => {
      const show = (travel: number) => {
        camera.current = { travel, zoom: 1 };
        redraw();
      };
      show(0);
      ScrollTrigger.create({
        trigger: "#about",
        start: "top 60%",
        end: "max",
        onEnter: () => show(1),
        onLeaveBack: () => show(0),
      });
    });
  });

  // Runs again when the accent changes or the button is pressed
  useEffect(() => {
    pausedRef.current = paused;
    redrawRef.current();
  }, [color, paused]);

  const Icon = paused ? Play : Pause;
  const label = paused ? "Play sky" : "Pause sky";
  return (
    <div className="beacon-sky"><div className="beacon-view">
      <canvas ref={canvasRef} aria-hidden />
      {canPause && (
        <button
          type="button"
          className="beacon-pause"
          aria-label={label}
          title={label}
          onClick={() => setPaused((p) => !p)}
        >
          <Icon className="w-4 h-4" aria-hidden />
        </button>
      )}
    </div></div>
  );
};

export default BeaconScene;
