import { useCallback, useEffect, useState } from "react";
import {
  DEFAULT_THEME,
  THEMES,
  THEME_STORAGE_KEY,
  type ThemeId,
} from "@/constants/themes.constants";

const isThemeId = (v: unknown): v is ThemeId =>
  THEMES.some((t) => t.id === v);

const readStoredTheme = (): ThemeId => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeId(stored)) return stored;
  } catch {
    /* storage unavailable (private mode) */
  }
  return DEFAULT_THEME;
};

export const useTheme = () => {
  const [theme, setThemeState] = useState<ThemeId>(readStoredTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const setTheme = useCallback((next: ThemeId) => {
    const root = document.documentElement;
    // Cross-fade colors, then remove the transition so normal hovers stay snappy
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 450);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    setThemeState(next);
  }, []);

  return { theme, setTheme, themes: THEMES };
};
