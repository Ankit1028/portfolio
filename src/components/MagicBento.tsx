/**
 * MagicBento: interactive bento grid with a cursor spotlight, proximity
 * border glow, hover particles, 3D tilt and subtle magnetism.
 *
 * Adapted to this codebase:
 * - Colors come from the active theme (--c-accent), so it follows the theme switcher.
 * - No GSAP: tilt/magnetism use CSS transforms, particles use the Web Animations API.
 * - Effects are disabled on touch devices and when the OS asks for reduced motion.
 * - Styles live in src/index.css (.magic-bento / .magic-card).
 */
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { useAppearance } from "@/hooks/use-theme";

const usePointerEffects = () => {
  const { theme } = useAppearance();
  const query = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
  const [enabled, setEnabled] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setEnabled(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);
  // Beacon has its own showpiece
  return enabled && theme !== "beacon";
};

interface MagicBentoProps {
  children: ReactNode;
  className?: string;
  /** Spotlight / border-glow radius in px */
  spotlightRadius?: number;
}

export const MagicBento = ({ children, className = "", spotlightRadius = 300 }: MagicBentoProps) => {
  const gridRef = useRef<HTMLDivElement>(null);
  const enabled = usePointerEffects();

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid || !enabled) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        // Each card gets the cursor position in its own coordinates, so the
        // border glow also lights up the edges of neighbouring cards.
        grid.querySelectorAll<HTMLElement>(".magic-card").forEach((card) => {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
          card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
        });
      });
    };

    grid.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(frame);
      grid.removeEventListener("pointermove", onMove);
    };
  }, [enabled]);

  return (
    <div
      ref={gridRef}
      className={`magic-bento ${enabled ? "magic-bento--live" : ""} ${className}`}
      style={{ ["--spotlight-radius" as string]: `${spotlightRadius}px` }}
    >
      {children}
    </div>
  );
};

interface MagicBentoCardProps {
  children: ReactNode;
  className?: string;
  particleCount?: number;
  /** Max tilt in degrees */
  tilt?: number;
  /** Fraction of cursor offset the card follows (0 disables) */
  magnetism?: number;
}

export const MagicBentoCard = ({
  children,
  className = "",
  particleCount = 10,
  tilt = 6,
  magnetism = 0.03,
}: MagicBentoCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLSpanElement[]>([]);
  const timeoutsRef = useRef<number[]>([]);
  const enabled = usePointerEffects();

  const clearParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    particlesRef.current.forEach((p) => {
      const out = p.animate(
        [{ opacity: 1, scale: "1" }, { opacity: 0, scale: "0" }],
        { duration: 250, easing: "ease-in", fill: "forwards" }
      );
      out.onfinish = () => p.remove();
    });
    particlesRef.current = [];
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !enabled) return;

    const spawnParticles = () => {
      const { width, height } = card.getBoundingClientRect();
      for (let i = 0; i < particleCount; i++) {
        const id = window.setTimeout(() => {
          const p = document.createElement("span");
          p.className = "magic-particle";
          p.style.left = `${Math.random() * width}px`;
          p.style.top = `${Math.random() * height}px`;
          card.appendChild(p);
          particlesRef.current.push(p);

          p.animate([{ scale: "0", opacity: 0 }, { scale: "1", opacity: 1 }], {
            duration: 300,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
            fill: "forwards",
          });
          const dx = (Math.random() - 0.5) * 100;
          const dy = (Math.random() - 0.5) * 100;
          p.animate(
            [{ translate: "0 0" }, { translate: `${dx}px ${dy}px` }],
            {
              duration: 2000 + Math.random() * 2000,
              iterations: Infinity,
              direction: "alternate",
              easing: "ease-in-out",
            }
          );
        }, i * 100);
        timeoutsRef.current.push(id);
      }
    };

    const onEnter = () => spawnParticles();

    const onMove = (e: PointerEvent) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rx = (-y / (rect.height / 2)) * tilt;
      const ry = (x / (rect.width / 2)) * tilt;
      card.style.transform = `perspective(1000px) translate(${x * magnetism}px, ${
        y * magnetism
      }px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    };

    const onLeave = () => {
      card.style.transform = "";
      clearParticles();
    };

    card.addEventListener("pointerenter", onEnter);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerleave", onLeave);
    return () => {
      card.removeEventListener("pointerenter", onEnter);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", onLeave);
      card.style.transform = "";
      clearParticles();
    };
  }, [enabled, particleCount, tilt, magnetism, clearParticles]);

  return (
    <div ref={cardRef} className={`magic-card ${className}`}>
      <div className="magic-card__spotlight" aria-hidden />
      <div className="magic-card__glow" aria-hidden />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};
