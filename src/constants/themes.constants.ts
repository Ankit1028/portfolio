/* Appearance is two independent choices. Values live in src/index.css:
   themes under [data-theme="<id>"], colors under [data-color="<id>"].
   Keep the color hexes here in sync with those blocks. */

export type ThemeId = "glass" | "cyber" | "brutal" | "beacon" | "ink";
export type ColorId = "lime" | "crimson" | "violet" | "ember" | "ocean" | "cobalt";

export interface ThemeOption {
  id: ThemeId;
  /** Use the bright accent variants (false = the deeper ones, for accent-coloured text on light pages) */
  brightAccent: boolean;
  /** Accent used until the visitor picks one (otherwise DEFAULT_COLOR). Also in index.html. */
  defaultColor?: ColorId;
}

export interface ColorOption {
  id: ColorId;
  name: string;
  /** Bright accent / deeper accent */
  dark: string;
  light: string;
}

/** The nav's switch button steps through these in order. */
export const THEMES: ThemeOption[] = [
  { id: "beacon", brightAccent: true, defaultColor: "ember" },
  { id: "glass", brightAccent: true },
  { id: "cyber", brightAccent: true },
  { id: "brutal", brightAccent: true },
  // Switched off for now. To bring it back, uncomment this and add "ink" to the theme list in index.html
  // { id: "ink", brightAccent: false, defaultColor: "cobalt" },
];

export const COLORS: ColorOption[] = [
  { id: "lime", name: "Lime", dark: "#ccff00", light: "#4d7c0f" },
  { id: "crimson", name: "Crimson", dark: "#ef233c", light: "#c8102e" },
  { id: "violet", name: "Violet", dark: "#b496ff", light: "#6d28d9" },
  { id: "ember", name: "Ember", dark: "#ff7a1a", light: "#c2410c" },
  { id: "ocean", name: "Ocean", dark: "#22d3ee", light: "#0e7490" },
  { id: "cobalt", name: "Cobalt", dark: "#60a5fa", light: "#2540ff" },
];

export const DEFAULT_THEME: ThemeId = "beacon";
export const DEFAULT_COLOR: ColorId = "lime";
export const THEME_STORAGE_KEY = "portfolio-theme";
export const COLOR_STORAGE_KEY = "portfolio-color";
