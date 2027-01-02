import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Scroll position at which a section is fully in place. A section inside the
 * tunnel (components/Tunnel.tsx) gets there some way after it starts.
 */
export const sectionTop = (section: HTMLElement) => {
  const hold = section.querySelector<HTMLElement>(".tunnel-hold");
  const view = section.querySelector<HTMLElement>(".tunnel-view");
  const passage = hold && view ? hold.offsetHeight - view.offsetHeight : 0;
  const margin = passage ? 0 : parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
  return section.getBoundingClientRect().top + window.scrollY + passage - margin;
};

/** The last section whose start has passed `level` (0 to 1) of the way down the window */
export const sectionInView = (ids: string[], level = 0.4) => {
  const line = window.scrollY + window.innerHeight * level;
  return ids.filter((id) => {
    const section = document.getElementById(id);
    return section && sectionTop(section) <= line;
  }).at(-1);
};

/** Smooth-scrolls to a section, or jumps when the OS asks for reduced motion */
export const scrollToSection = (id: string) => {
  const section = document.getElementById(id);
  if (!section) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: sectionTop(section), behavior: reduced ? "auto" : "smooth" });
};
