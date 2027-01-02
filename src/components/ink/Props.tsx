import { INK_DRAWINGS, type InkDrawing } from "@/constants/ink.constants";

/** The fountain pen, 44 × 300 with the tip of the nib at the bottom centre */
export const Pen = () => (
  <svg viewBox="0 0 44 300" aria-hidden>
    <defs>
      <linearGradient id="pen-lacquer">
        <stop offset="0" stopColor="#070b22" />
        <stop offset=".14" stopColor="#182152" />
        <stop offset=".3" stopColor="#8f9bd6" />
        <stop offset=".38" stopColor="#2c3877" />
        <stop offset=".7" stopColor="#121a45" />
        <stop offset=".93" stopColor="#060919" />
        <stop offset="1" stopColor="#2a3468" />
      </linearGradient>
      <linearGradient id="pen-gold">
        <stop offset="0" stopColor="#6e4b12" />
        <stop offset=".28" stopColor="#fff0b8" />
        <stop offset=".5" stopColor="#d8a53c" />
        <stop offset=".85" stopColor="#875c17" />
        <stop offset="1" stopColor="#d9b05b" />
      </linearGradient>
      <linearGradient id="pen-steel">
        <stop offset="0" stopColor="#70757f" />
        <stop offset=".3" stopColor="#ffffff" />
        <stop offset=".52" stopColor="#c9cdd5" />
        <stop offset=".8" stopColor="#7c828d" />
        <stop offset="1" stopColor="#c4c8d0" />
      </linearGradient>
    </defs>
    <path d="M7 152 V19 Q7 2 22 2 Q37 2 37 19 V152 Z" fill="url(#pen-lacquer)" />
    <path d="M7.6 17 Q9 4 22 3.5 Q35 4 36.4 17 Q22 20.5 7.6 17 Z" fill="url(#pen-gold)" />
    <path d="M12.5 11 Q15 6.5 20 6" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    <path d="M24 18 H31 L29.6 94 H25.4 Z" fill="#04071a" opacity=".45" transform="translate(1.8 1.5)" />
    <path d="M24 17 H31 L29.6 92 H25.4 Z" fill="url(#pen-gold)" />
    <circle cx="27.5" cy="94" r="3.6" fill="url(#pen-gold)" />
    <rect x="6" y="150" width="32" height="7" rx="1.5" fill="url(#pen-gold)" />
    <path d="M6.5 153.5 H37.5" stroke="#6e4b12" strokeWidth=".7" opacity=".7" />
    <path d="M9 157 H35 L32.5 222 Q22 226 11.5 222 Z" fill="url(#pen-lacquer)" />
    <path d="M11.3 219 Q22 223.5 32.7 219 L32.4 225 Q22 229.5 11.6 225 Z" fill="url(#pen-gold)" />
    <path d="M13 226 Q22 229 31 226 Q34 244 30 258 Q25.5 276 22.7 299 Q22 300.5 21.3 299 Q18.5 276 14 258 Q10 244 13 226 Z" fill="url(#pen-steel)" stroke="#565b66" strokeWidth=".6" />
    <path d="M16.5 231 Q15 246 18 259" stroke="#fff" strokeOpacity=".8" strokeWidth="1" fill="none" strokeLinecap="round" />
    <circle cx="22" cy="250" r="2.3" fill="#1a1c24" />
    <path d="M22 251 V299" stroke="#23252e" strokeWidth=".8" />
  </svg>
);

/** The ink bottle, seen a little from above. Its mouth is BOTTLE_MOUTH in lib/ink/engine.ts. */
export const InkBottle = () => (
  <svg viewBox="0 0 120 130" aria-hidden>
    <defs>
      <linearGradient id="bottle-glass">
        <stop offset="0" stopColor="#93a3b4" stopOpacity=".65" />
        <stop offset=".12" stopColor="#fff" stopOpacity=".7" />
        <stop offset=".3" stopColor="#dfe7ee" stopOpacity=".3" />
        <stop offset=".85" stopColor="#c2ced9" stopOpacity=".4" />
        <stop offset="1" stopColor="#7f90a2" stopOpacity=".7" />
      </linearGradient>
      <linearGradient id="bottle-shade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".16" />
        <stop offset="1" stopColor="#000" stopOpacity=".42" />
      </linearGradient>
    </defs>
    <ellipse cx="62" cy="122" rx="53" ry="6" fill="#3a2f1a" opacity=".2" />
    <path d="M14 58 Q14 46 28 45 H92 Q106 46 106 58 V109 Q106 120 94 120 H26 Q14 120 14 109 Z" fill="url(#bottle-glass)" stroke="#8494a5" strokeWidth="1" />
    <path className="bottle-ink" d="M21 64 Q60 73 99 64 V105 Q99 112 91 112 H29 Q21 112 21 105 Z" />
    <path d="M21 64 Q60 73 99 64 V105 Q99 112 91 112 H29 Q21 112 21 105 Z" fill="url(#bottle-shade)" />
    <path d="M26 60 V104" stroke="#fff" strokeOpacity=".75" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M93 74 V100" stroke="#fff" strokeOpacity=".3" strokeWidth="2" strokeLinecap="round" />
    <path d="M33 29 V47 Q60 57 87 47 V29 Z" fill="url(#bottle-glass)" stroke="#8494a5" strokeWidth="1" />
    <path d="M33 37 Q60 47 87 37" stroke="#8494a5" strokeOpacity=".7" fill="none" />
    <ellipse cx="60" cy="28" rx="30" ry="10.5" fill="#eef3f7" stroke="#8494a5" strokeWidth="1" />
    <ellipse cx="60" cy="29" rx="25" ry="8" fill="#5c6878" />
    <ellipse className="bottle-ink" cx="60" cy="31" rx="23" ry="6" />
    <ellipse className="bottle-ring" cx="60" cy="31" rx="9" ry="2.4" fill="none" stroke="#fff" strokeWidth="1" />
    <path d="M42 29.5 Q48 26.5 56 26.6" stroke="#fff" strokeOpacity=".6" strokeWidth="1.2" strokeLinecap="round" fill="none" />
  </svg>
);

/** Wax seal with the site's initials pressed into it */
export const WaxSeal = ({ initials }: { initials: string }) => (
  <svg viewBox="0 0 120 120" className="ink-seal" aria-hidden>
    <defs>
      <radialGradient id="wax" cx=".36" cy=".3" r=".85">
        <stop offset="0" stopColor="#d3493f" />
        <stop offset=".45" stopColor="#a3211f" />
        <stop offset="1" stopColor="#650d11" />
      </radialGradient>
      <radialGradient id="wax-dish" cx=".62" cy=".7" r=".8">
        <stop offset="0" stopColor="#b62d28" />
        <stop offset="1" stopColor="#7c1216" />
      </radialGradient>
    </defs>
    <path d="M59 5 C73 3 84 9 94 16 C108 24 113 38 113 52 C118 68 110 82 102 93 C93 107 78 113 64 113 C48 118 33 111 23 101 C10 93 6 77 7 63 C3 47 11 33 21 23 C31 11 44 6 59 5 Z" fill="url(#wax)" />
    <path d="M18 40 C24 24 40 14 58 13" stroke="#fff" strokeOpacity=".4" strokeWidth="3" strokeLinecap="round" fill="none" />
    <circle cx="60" cy="60" r="35" fill="url(#wax-dish)" stroke="#560a0e" strokeWidth="1.5" />
    <path d="M28 74 A35 35 0 0 0 92 74" stroke="#ee8378" strokeOpacity=".55" strokeWidth="1.5" fill="none" />
    <text x="60" y="71.5" textAnchor="middle" fill="#e77368" opacity=".8">{initials}</text>
    <text x="59.2" y="70.5" textAnchor="middle" fill="#5d0c10">{initials}</text>
  </svg>
);

/** Leaves room for a drawing, which the pen adds on the ink layer */
export const DrawingBox = ({ drawing }: { drawing: InkDrawing }) => (
  <div className="ink-drawing" data-strokes={INK_DRAWINGS[drawing].join("|")} aria-hidden />
);
