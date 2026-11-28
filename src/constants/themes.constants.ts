export type ThemeId = "obsidian" | "violet" | "ember" | "ocean" | "daylight";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  /** Swatch colors shown in the picker: [background, accent, accent-2] */
  swatch: [string, string, string];
}

/* Colors live in src/index.css under [data-theme="<id>"]; keep the swatches in sync. */
export const THEMES: ThemeOption[] = [
  { id: "obsidian", name: "Obsidian Lime", swatch: ["#0c0c0c", "#ccff00", "#10b981"] },
  { id: "violet", name: "Midnight Violet", swatch: ["#0e0b1c", "#b496ff", "#f472b6"] },
  { id: "ember", name: "Ember", swatch: ["#140d0a", "#ff7a1a", "#facc15"] },
  { id: "ocean", name: "Deep Ocean", swatch: ["#071222", "#22d3ee", "#6366f1"] },
  { id: "daylight", name: "Daylight", swatch: ["#f7f4ed", "#2540ff", "#ff6340"] },
];

export const DEFAULT_THEME: ThemeId = "obsidian";
export const THEME_STORAGE_KEY = "portfolio-theme";
