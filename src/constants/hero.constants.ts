import type { ThemeId } from "./themes.constants";

interface HeadlinePart {
  text: string;
  highlight?: boolean;
}

/** The hero headline for each theme: a list of lines, each made of parts. */
export const HERO_HEADLINES: Record<ThemeId, HeadlinePart[][]> = {
  glass: [
    [{ text: "Hey, I'm " }, { text: "Ankit", highlight: true }],
    [{ text: "building " }, { text: "digital", highlight: true }, { text: " things." }],
  ],
  cyber: [
    [{ text: "User: " }, { text: "Ankit", highlight: true }],
    [{ text: "Status: " }, { text: "shipping", highlight: true }],
  ],
  beacon: [[{ text: "Ankit Maurya builds" }], [{ text: "web portals and" }], [{ text: "mobile apps" }]],
  ink: [[{ text: "Ankit Maurya builds web portals" }], [{ text: "and " }, { text: "mobile apps", highlight: true }, { text: "." }]],
  brutal: [
    [{ text: "Ankit", highlight: true }, { text: " makes" }],
    [{ text: "apps that " }, { text: "ship", highlight: true }, { text: "." }],
  ],
};

/** Neobrutalism sticker board. `x` is the gap from the left or right edge, `y` from the top (both in %). */
export const HERO_STICKERS = [
  { text: "React Native", fill: "accent", side: "left", x: 5, y: 6, tilt: -5 },
  { text: "PHP", fill: "yellow", side: "right", x: 12, y: 8, tilt: 6 },
  { text: "TypeScript", fill: "white", side: "left", x: 18, y: 24, tilt: 3 },
  { text: "Node.js", fill: "pink", side: "right", x: 5, y: 27, tilt: -4 },
  { text: "MySQL", fill: "green", side: "left", x: 6, y: 43, tilt: -3 },
  { text: "Firebase", fill: "yellow", side: "right", x: 16, y: 45, tilt: 4 },
  { text: "React.js", fill: "pink", side: "left", x: 20, y: 61, tilt: 5 },
  { text: "Payments", fill: "accent", side: "right", x: 5, y: 64, tilt: -6 },
  { text: "Expo", fill: "white", side: "left", x: 8, y: 80, tilt: -5 },
  { text: "Redux", fill: "green", side: "right", x: 20, y: 81, tilt: 3 },
] as const;
