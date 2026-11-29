import { useCallback, useEffect, useState } from "react";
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

const read = <T extends string>(key: string, valid: readonly { id: T }[], fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    if (valid.some((o) => o.id === v)) return v as T;
  } catch {
    /* storage unavailable (private mode) */
  }
  return fallback;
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

/** Theme (style) and color (accent) are independent and persisted separately. */
export const useAppearance = () => {
  const [theme, setThemeState] = useState<ThemeId>(() => read(THEME_STORAGE_KEY, THEMES, DEFAULT_THEME));
  const [color, setColorState] = useState<ColorId>(() => read(COLOR_STORAGE_KEY, COLORS, DEFAULT_COLOR));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.color = color;
  }, [color]);

  const setTheme = useCallback((next: ThemeId) => {
    crossFade();
    write(THEME_STORAGE_KEY, next);
    setThemeState(next);
  }, []);

  const setColor = useCallback((next: ColorId) => {
    crossFade();
    write(COLOR_STORAGE_KEY, next);
    setColorState(next);
  }, []);

  return { theme, setTheme, themes: THEMES, color, setColor, colors: COLORS };
};
