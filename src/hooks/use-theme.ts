import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import {
  COLORS,
  COLOR_STORAGE_KEY,
  DEFAULT_COLOR,
  DEFAULT_THEME,
  THEMES,
  THEME_STORAGE_KEY,
  type ColorId,
  type ThemeId,
} from "@/constants/themes.constants";
import { NAV_ITEMS } from "@/constants/navigation.constants";
import { sectionInView, sectionTop } from "@/lib/utils";

const SECTION_IDS = NAV_ITEMS.map(({ href }) => href.slice(1));

const read = <T extends string>(key: string, valid: readonly { id: T }[]): T | null => {
  try {
    const v = localStorage.getItem(key);
    if (valid.some((o) => o.id === v)) return v as T;
  } catch {
    /* storage unavailable (private mode) */
  }
  return null;
};

const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* ignore */
  }
};

/** Cross-fade colors briefly, then remove the transition so hovers stay snappy */
const crossFade = () => {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  window.setTimeout(() => root.classList.remove("theme-transition"), 450);
};

const RIPPLE_MS = 650;
let rippleCount = 0;

/**
 * Reveal an appearance change as a circle growing out of `origin` (the clicked
 * button). Falls back to a cross-fade where View Transitions aren't supported,
 * and to an (effectively instant) change when the OS asks for reduced motion.
 */
const ripple = (apply: () => void, origin?: Element) => {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!origin || reduced || typeof document.startViewTransition !== "function") {
    crossFade();
    apply();
    return;
  }

  // Use the button's centre rather than the pointer so keyboard selection works too
  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const root = document.documentElement;
  const token = String(++rippleCount);
  root.dataset.ripple = token;
  const transition = document.startViewTransition(() => flushSync(apply));
  transition.finished.finally(() => {
    // A newer ripple may have started; only the latest one cleans up
    if (root.dataset.ripple === token) delete root.dataset.ripple;
  });
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: RIPPLE_MS,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          fill: "both",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    })
    .catch(() => {
      /* skipped, e.g. by a quick second click; the new look is still applied */
    });
};

/* One shared store, so the nav buttons and the hero always agree on the theme */
const initialTheme = read(THEME_STORAGE_KEY, THEMES) ?? DEFAULT_THEME;
/** The visitor's own pick, or null while each theme shows its default accent */
let pickedColor = read(COLOR_STORAGE_KEY, COLORS);
const colorFor = (theme: ThemeId): ColorId =>
  pickedColor ?? THEMES.find((t) => t.id === theme)?.defaultColor ?? DEFAULT_COLOR;

let appearance: { theme: ThemeId; color: ColorId } = {
  theme: initialTheme,
  color: colorFor(initialTheme),
};
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const commit = (change: Partial<typeof appearance>) => {
  appearance = { ...appearance, ...change };
  document.documentElement.dataset.theme = appearance.theme;
  document.documentElement.dataset.color = appearance.color;
  listeners.forEach((listener) => listener());
};

const setTheme = (next: ThemeId, origin?: Element) => {
  if (appearance.theme === next) return;
  write(THEME_STORAGE_KEY, next);
  ripple(() => {
    // The looks differ in length, so stay with the section rather than the scroll position
    const id = sectionInView(SECTION_IDS);
    flushSync(() => commit({ theme: next, color: colorFor(next) }));
    const section = id && id !== "home" ? document.getElementById(id) : null;
    if (section) window.scrollTo({ top: sectionTop(section), behavior: "instant" });
  }, origin);
};

const setColor = (next: ColorId, origin?: Element) => {
  pickedColor = next;
  write(COLOR_STORAGE_KEY, next);
  if (appearance.color === next) return;
  ripple(() => commit({ color: next }), origin);
};

/** Theme (style) and color (accent) are independent and persisted separately. */
export const useAppearance = () => {
  const { theme, color } = useSyncExternalStore(subscribe, () => appearance);
  return { theme, setTheme, themes: THEMES, color, setColor, colors: COLORS };
};
