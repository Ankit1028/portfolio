/**
 * Work history with a glowing line that draws itself as you scroll. Each role's
 * marker lights up when the line reaches it, and the latest one is highlighted.
 * With reduced motion on, the line is simply shown complete.
 */
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { EXPERIENCES } from "@/constants/experience.constants";

/** Highlights shown on phones before "Show more" */
const SHORT = 2;

export const ExperienceTimeline = () => {
  const railRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [reached, setReached] = useState(-1);
  const [expanded, setExpanded] = useState<number[]>([]);
  const reducedMotion = useReducedMotion();

  // How much of the rail has passed a line 65% down the screen. Measured from where it
  // really is, because the section is held in place while it zooms in (Tunnel.tsx)
  const passed = useMotionValue(0);
  useEffect(() => {
    const onScroll = () => {
      const rail = railRef.current?.getBoundingClientRect();
      if (rail?.height) passed.set(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - rail.top) / rail.height)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [passed]);
  const progress = useSpring(passed, { stiffness: 140, damping: 30, restDelta: 0.001 });
  const tipTop = useTransform(progress, (p) => `${Math.min(Math.max(p, 0), 1) * 100}%`);

  useMotionValueEvent(progress, "change", (p) => {
    const rail = railRef.current?.getBoundingClientRect();
    if (!rail) return;
    const tip = rail.top + rail.height * p;
    let last = -1;
    markerRefs.current.forEach((marker, i) => {
      if (!marker || p <= 0.001) return;
      const { top, height } = marker.getBoundingClientRect();
      if (tip >= top + height / 2 - 1) last = i;
    });
    setReached(last);
  });

  return (
    <div className="lg:col-span-3 relative">
      {/* Rail: starts at the first marker, ends with the last card */}
      <div ref={railRef} aria-hidden className="absolute left-[7px] top-10 bottom-0 w-0.5 rounded-full bg-white/10">
        <motion.div
          className="timeline-line absolute inset-0 origin-top rounded-full bg-lime"
          style={{ scaleY: reducedMotion ? 1 : progress }}
        />
        {!reducedMotion && (
          <motion.div
            className="timeline-tip absolute left-1/2 -ml-1 -mt-1 w-2 h-2 rounded-full bg-lime"
            style={{ top: tipTop, boxShadow: "0 0 16px 4px rgb(var(--c-accent) / 0.6)" }}
          />
        )}
      </div>

      <ol className="space-y-4">
        {EXPERIENCES.map((exp, i) => {
          const lit = reducedMotion || i <= reached;
          const current = !reducedMotion && i === reached;
          return (
            <li key={`${exp.company}-${exp.role}`} className="relative pl-8 sm:pl-10">
              <span
                ref={(el) => {
                  markerRefs.current[i] = el;
                }}
                aria-hidden
                className={`timeline-marker absolute left-0 top-8 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                  lit ? "bg-lime border-lime" : "bg-obsidian border-white/25"
                }`}
                style={lit ? { boxShadow: "0 0 14px rgb(var(--c-accent) / 0.6)" } : undefined}
              />
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`glass-card-lg p-6 lg:p-8 ${current ? "is-current !border-lime/50" : ""}`}
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div>
                    <div className="mono-label code-mark mb-2">0{i + 1} / role</div>
                    <h3 className="text-2xl font-light tracking-tight">
                      {exp.role}
                    </h3>
                    <div className="text-white/60">{exp.company}</div>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-white/70 h-fit self-start shrink-0">
                    {exp.period}
                  </div>
                </div>

                <p className="text-white/60 mb-4">{exp.description}</p>

                <ul className="space-y-2">
                  {exp.highlights.map((h, n) => (
                    <li key={h} className={`items-start gap-3 text-white/80 text-sm ${n < SHORT || expanded.includes(i) ? "flex" : "hidden sm:flex"}`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-lime mt-2 shrink-0" />
                      {h}
                    </li>
                  ))}
                </ul>
                {exp.highlights.length > SHORT && !expanded.includes(i) && (
                  <button
                    type="button"
                    onClick={() => setExpanded((open) => [...open, i])}
                    className="sm:hidden min-h-11 mt-2 text-sm font-medium underline underline-offset-4"
                  >
                    Show {exp.highlights.length - SHORT} more<span className="sr-only"> about {exp.role}</span>
                  </button>
                )}
              </motion.div>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
