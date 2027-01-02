/** Content and drawings used only by the handwritten notebook look (components/ink). */

/** Ink in the bottle, in dipping order. The first is the default. */
export const INKS = [
  { name: "Blue-black", hex: "#1b2560" },
  { name: "Cobalt", hex: "#2343c4" },
  { name: "Tomato", hex: "#d9401a" },
  { name: "Emerald", hex: "#1f6f54" },
] as const;

export const INK_STORAGE_KEY = "portfolio-ink";

export const INK_GREETING = "hi, i'm ankit";

/** Line drawings, one path per pen stroke, in a 70 × 60 box */
export const INK_DRAWINGS = {
  talk: ["M20 18 L50 18", "M20 27 L40 27", "M28 40 L16 52 L18 40 L14 40 Q8 40 8 34 L8 10 Q8 4 14 4 L56 4 Q62 4 62 10 L62 34 Q62 40 56 40 L29 40"],
  sketch: ["M10 50 L14 36 L46 4 L58 16 L26 48 Z", "M40 10 L52 22", "M34 57 C44 50 54 60 66 52"],
  build: ["M10 8 L60 8 L60 42 L10 42 Z", "M26 18 L18 25 L26 32", "M44 18 L52 25 L44 32", "M38 16 L32 34", "M3 50 L67 50"],
  launch: [
    "M35 4 C48 14 50 30 44 42 L26 42 C20 30 22 14 35 4 Z",
    "M40 22 A5 5 0 1 1 30 22 A5 5 0 1 1 40 22",
    "M26 34 L16 44 L26 44",
    "M44 34 L54 44 L44 44",
    "M30 48 L28 56",
    "M35 48 L35 58",
    "M40 48 L42 56",
  ],
  phone: ["M22 4 L48 4 Q53 4 53 9 L53 51 Q53 56 48 56 L22 56 Q17 56 17 51 L17 9 Q17 4 22 4 Z", "M30 10 L40 10", "M25 20 L45 20", "M25 28 L45 28", "M25 36 L37 36", "M32 48 L38 48"],
  web: ["M5 16 L65 16", "M11 11 L13 11", "M18 11 L20 11", "M12 24 L30 24 L30 44 L12 44 Z", "M38 26 L57 26", "M38 34 L57 34", "M38 42 L50 42", "M65 52 L5 52 L5 6 L65 6 L65 52"],
} as const;

export type InkDrawing = keyof typeof INK_DRAWINGS;

export const INK_STEPS: { title: string; line: string; drawing: InkDrawing }[] = [
  { title: "Talk", line: "We go over what you need and who will use it.", drawing: "talk" },
  { title: "Sketch", line: "I plan the screens, the data and how they fit together.", drawing: "sketch" },
  { title: "Build", line: "I write it in small pieces you can try as they're ready.", drawing: "build" },
  { title: "Launch", line: "It goes live, and I fix what real use turns up.", drawing: "launch" },
];

/** Stand-in pictures for projects without a screenshot, in PROJECTS order (200 × 125 box) */
export const PROJECT_SKETCHES: string[][] = [
  // Hospital portal: a browser with a patient chart
  ["M22 18 H178 V108 H22 Z", "M22 31 H178", "M30 24.5 H32 M38 24.5 H40 M46 24.5 H48", "M36 44 H66 V74 H36 Z", "M51 51 V67 M43 59 H59", "M80 46 H164 M80 56 H146", "M80 84 H98 L104 70 L112 98 L119 78 L123 84 H164", "M36 84 H66 M36 92 H58"],
  // Recharge app: a phone, a bolt and a drop
  ["M78 10 H122 Q130 10 130 18 V107 Q130 115 122 115 H78 Q70 115 70 107 V18 Q70 10 78 10 Z", "M94 17 H106", "M106 32 L90 62 H102 L96 86 L113 54 H101 Z", "M84 98 H116", "M36 48 Q22 68 36 74 Q50 68 36 48 Z", "M154 52 H178 V76 H154 Z M154 60 H178", "M52 66 H62 M138 64 H148"],
  // Medicine shop: a bag, a pill and a bottle
  ["M62 44 H122 L128 110 H56 Z", "M78 52 V36 Q78 22 92 22 Q106 22 106 36 V52", "M92 66 V92 M79 79 H105", "M140 84 L158 66 Q166 60 172 67 Q178 74 171 80 L153 98 Q146 104 140 97 Q134 91 140 84 Z M149 75 L162 89", "M26 60 H46 V104 H26 Z M29 60 V50 H43 V60 M26 74 H46 M26 90 H46"],
  // Coffee app: a cup, steam and a bean
  ["M58 52 H124 Q124 92 104 100 H78 Q58 92 58 52 Z", "M124 60 Q144 58 142 74 Q139 86 120 84", "M46 108 H136", "M76 42 Q70 34 77 27 Q83 20 77 12", "M92 42 Q86 34 93 27 Q99 20 93 12", "M108 42 Q102 34 109 27 Q115 20 109 12", "M160 88 Q176 80 178 96 Q176 112 160 106 Q150 98 160 88 Z M172 86 Q160 96 166 108"],
];
