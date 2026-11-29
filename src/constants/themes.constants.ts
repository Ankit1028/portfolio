/* Appearance is two independent choices. Values live in src/index.css:
   themes under [data-theme="<id>"], colors under [data-color="<id>"].
   Keep the preview hexes here in sync with those blocks. */

export type ThemeId = "glass" | "noir" | "daylight";
export type ColorId = "lime" | "crimson" | "violet" | "ember" | "ocean" | "cobalt";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  /** Picker preview: [background, surface, text] */
  preview: [string, string, string];
  /** Fonts used by the preview "Aa" glyph */
  font: string;
  dark: boolean;
}

export interface ColorOption {
  id: ColorId;
  name: string;
  /** Accent as shown on dark themes / on light themes */
  dark: string;
  light: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: "glass",
    name: "Glass",
    description: "Obsidian glass, italic gradients",
    preview: ["#000000", "#0c0c0c", "#ebebeb"],
    font: "'Space Grotesk', sans-serif",
    dark: true,
  },
  {
    id: "noir",
    name: "Noir",
    description: "Bold Manrope, spinning borders",
    preview: ["#000000", "#090809", "#f4f4f5"],
    font: "'Manrope', sans-serif",
    dark: true,
  },
  {
    id: "daylight",
    name: "Daylight",
    description: "Warm paper, light mode",
    preview: ["#e8e4da", "#f7f4ed", "#161618"],
    font: "'Space Grotesk', sans-serif",
    dark: false,
  },
];

export const COLORS: ColorOption[] = [
  { id: "lime", name: "Lime", dark: "#ccff00", light: "#4d7c0f" },
  { id: "crimson", name: "Crimson", dark: "#ef233c", light: "#c8102e" },
  { id: "violet", name: "Violet", dark: "#b496ff", light: "#6d28d9" },
  { id: "ember", name: "Ember", dark: "#ff7a1a", light: "#c2410c" },
  { id: "ocean", name: "Ocean", dark: "#22d3ee", light: "#0e7490" },
  { id: "cobalt", name: "Cobalt", dark: "#60a5fa", light: "#2540ff" },
];

export const DEFAULT_THEME: ThemeId = "glass";
export const DEFAULT_COLOR: ColorId = "lime";
export const THEME_STORAGE_KEY = "portfolio-theme";
export const COLOR_STORAGE_KEY = "portfolio-color";
