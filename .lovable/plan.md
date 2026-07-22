## Obsidian & Lime Glassmorphism Redesign

Replace the current neo-brutalist theme with a dark-mode-first futuristic glass design across the whole portfolio, keeping all existing content (hero copy, projects, experience, skills, contact form).

### Design System (`src/index.css` + `tailwind.config.ts`)

- **Colors (HSL tokens)**:
  - `--background`: #000000 (viewport shell)
  - `--card` / obsidian surface: #0c0c0c
  - `--foreground`: #ebebeb
  - `--primary` (Neon Lime): #ccff00, `--primary-foreground`: #000
  - `--secondary` (Emerald Glow): #10b981
  - `--muted-foreground`: white at 60%, disabled 30%
  - `--border`: rgba(255,255,255,0.1)
- **Radius**: `--radius: 2.5rem` (cards), plus 1.5rem / 9999px utilities
- **Fonts**: load `Space Grotesk` (300–700) + `JetBrains Mono` in `index.html`; add `font-grotesk` and `font-mono` families in Tailwind. Body = Space Grotesk 400, headings tight tracking (`-0.06em`), technical labels JetBrains Mono uppercase 0.2em tracking.
- **Utilities** added in `@layer components`:
  - `.glass-card` — `bg-white/[0.03] backdrop-blur-[16px] border border-white/10 rounded-3xl`
  - `.neon-button` — lime bg, black text, `rounded-full`, `shadow-[0_0_30px_rgba(204,255,0,0.3)]`, hover scale-105
  - `.status-tag` + pulsing lime dot
  - `.grid-bg` — 60×60px linear-gradient grid pattern (white/5)
  - `.noise-overlay` — inline SVG noise at 15% opacity
  - `.glow-sphere` — radial gradient + 120px blur
  - `@keyframes float` (6s ease-in-out) → `.animate-float`
- **Remove**: existing brutal shadows, yellow/cyan/pink palette, dark-mode toggle (design is dark-first). Delete `use-theme` usage from Navigation and drop the toggle button; keep `ThemeProvider` locked to `dark` or remove entirely.

### Layout Shell (`src/pages/Index.tsx`)

Wrap all sections in a floating shell:
```
<div class="min-h-screen bg-black p-4">
  <div class="max-w-[1600px] mx-auto bg-[#0c0c0c] rounded-[2.5rem] ring-1 ring-white/10 shadow-2xl overflow-hidden relative">
    <div class="grid-bg noise-overlay">
      {nav + sections + footer}
    </div>
  </div>
</div>
```
Add ambient `glow-sphere` divs (lime + emerald) behind hero and footer.

### Component Rewrites

1. **Navigation** — Fixed inside shell. Left: rounded-xl lime logo box with black "AM". Center: pill nav (`bg-white/5 backdrop-blur rounded-full`) with white/70 links, active = lime. Right: status tag ("SYSTEM ONLINE" + pulsing lime dot) and white rounded-full "Contact" button. Remove theme toggle.

2. **Hero** — 12-col split. Left 7 cols: JetBrains Mono label "// AI-POWERED DEVELOPER", giant heading `text-[7.5rem] leading-[0.85] tracking-[-0.06em]` with italic gradient span (lime→white) on "Ankit Maurya", supporting paragraph in white/60, two buttons (neon lime "My Projects" + glass "Download CV"). Right 5 cols: glass mockup shell with 3 floating cards (code snippet, stats, tech stack) using `animate-float` at staggered delays, plus lime "AI Cursor" pill label absolutely positioned.

3. **About** — Two-column. Left: heading + description. Right: bento of 3 glass stat cards (3+ years, 20+ projects, 100% satisfaction) with mono labels.

4. **Services** — 2-col glass cards, rounded-[2.5rem], border white/10, hover border lime/40, icon in glass square, mono category label.

5. **Projects (Bento Grid)** — 4-col desktop grid:
   - Card 1: 2×2 large, InventLife, internal vertical-bar data viz
   - Card 2: 1×2 tall, BMobileGo, color/token swatch column
   - Card 3: accent lime bg (#ccff00) + black text + noise, PG Admin
   - Card 4: standard glass, Caffeine Kraft
   - All `rounded-[2.5rem]`, hover border lime/40, mono tech chips.

6. **Experience** — Vertical timeline of glass cards with mono period tags and lime bullet dots. Education card uses accent lime background variant.

7. **Skills** — 3-col bento of glass cards; progress bars become thin lime fills on white/10 tracks; category headings in mono.

8. **Contact** — Centered glass form (white/[0.03] bg, blur 16, border white/10), inputs are transparent with white/10 borders and lime focus ring, submit = neon-pulse lime button.

9. **Footer** — Full-width obsidian (#000) section with rounded top-[4rem]. Massive `SUPER`-style watermark reading "ANKIT" at `text-[10rem]` white/5. CTA: oversized lime button with slide-up white hover. 3-col bottom: policy links, hollow-circle social icons, mono copyright.

10. **New Contrast/Methodology section** (between Services and Projects): full-width `bg-[#e5e5e5] text-black rounded-t-[4rem]`. Numbered list 01/02/03 in mono inside circles describing process (Discover → Design → Deliver). Right: greyscale portrait placeholder with glass testimonial card overlay.

### Files touched

- `index.html` — swap Google Fonts to Space Grotesk + JetBrains Mono
- `src/index.css` — full token + utility rewrite
- `tailwind.config.ts` — fonts, `float` + `pulse` keyframes, radius scale, backdropBlur
- `src/pages/Index.tsx` — floating shell wrapper, add Methodology section
- `src/components/Navigation.tsx`, `Hero.tsx`, `About.tsx`, `Services.tsx`, `Projects.tsx`, `Experience.tsx`, `Skills.tsx`, `Contact.tsx`, `Footer.tsx` — full rewrites to new system
- `src/components/Methodology.tsx` — new
- `src/App.tsx` — remove ThemeProvider (or force dark)
- Preserve framer-motion entrance animations from current build; add `animate-float` where specified.

### Out of scope

No copy/data changes, no backend, no new routes, no image regeneration (hero illustration stays or is hidden in favor of glass mockup — will hide it in favor of the new glass mockup UI).
