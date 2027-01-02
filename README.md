# Ankit Maurya — Portfolio

Personal portfolio of **Ankit Maurya**, Software Developer (React Native, full-stack web & mobile).
A dark-first glassmorphism design where the visual **theme** and the accent **color** are picked independently.

## Features

- 🎨 **Theme × color**: pick a theme (Beacon, Glass, Cybercore, or Neobrutalism) and, separately, an accent color (Lime, Crimson, Violet, Ember, Ocean, or Cobalt), giving 24 combinations. The nav has one button to switch theme and one to pick a color. Both choices are saved, and the page loads straight into them without flashing the defaults.
- 📱 **Responsive**: shell layout, bento grids, and a mobile menu
- 🎭 **Motion**: Framer Motion entrance animations that respect the OS *reduce motion* setting
- ✉️ **Contact form** that opens the visitor's mail app with the message filled in, and offers a copy of it if nothing opens. Add a free [Web3Forms](https://web3forms.com) key as `contactFormKey` in `profile.constants.ts` to send messages straight from the page instead.
- ♿ **Accessible**: labelled form fields, ARIA on the nav, menus, and sections

## Tech Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide & React Icons · React Router

## Getting Started

Requires Node.js 20+.

```sh
npm install
npm run dev       # http://localhost:8080
npm run build     # production build in dist/
npm run preview   # serve the production build
npm run lint
```

## Make It Yours

All content lives in `src/constants/`:

| File | What it controls |
|---|---|
| `profile.constants.ts` | Name, email, resume, GitHub/LinkedIn/Twitter, availability, contact form key. **Anything left empty is hidden on the site.** |
| `projects.constants.ts` | Projects. The first one is the lead project in Beacon. Set `link` (and `linkLabel`) to link to it, and `image` to show a screenshot in Beacon. |
| `experience.constants.ts` | Work history and education. Years of experience is computed from `CAREER_START`. |
| `hero.constants.ts` | The hero headline for each theme, and the Neobrutalism stickers |
| `skills.constants.ts` | Skill groups and icons |
| `services.constants.ts`, `about.constants.ts` | Services and "what I do" list |
| `themes.constants.ts` | Theme order and accent color options |

Put your resume in `public/` (e.g. `public/Ankit_Maurya_Resume.pdf`) and set `resumeUrl: "/Ankit_Maurya_Resume.pdf"`.

### The Beacon theme (default)

Hero and About share one sky, drawn by a WebGL shader (`src/lib/beacon-shaders.ts`), so there are no image files. Scrolling tilts the camera from a hilltop laptop, through storm clouds, up to an eclipse, where About appears as an app window (`src/components/AboutConsole.tsx`). Projects has its own layout here (`src/components/ProjectShowcase.tsx`). GSAP ScrollTrigger drives it from `src/components/BeaconScene.tsx`, and both load only with this theme. The sky follows the accent color, stops drawing when it is off screen, and doesn't move when reduced motion is on.

### The tunnel

In the Beacon theme only, the page is one long zoom from Projects onwards: a ring opens into a tunnel, and each section comes forward out of it, stops to be read, and flies past (`src/components/Tunnel.tsx`, walls drawn by `src/lib/tunnel.ts`, styles under "The tunnel" in `src/index.css`). Add or reorder sections in `TUNNEL` in `src/pages/Index.tsx`. CSS `position: sticky` holds the sections still, and JavaScript only changes scale and opacity, which keeps it smooth. Avoid round `clip-path`s or animated blurs in there, because they drop frames. In the other themes, and with reduced motion on, the sections simply follow each other.

### The Ink theme (switched off)

To turn it on, uncomment its entry in `src/constants/themes.constants.ts` and add `"ink"` to the theme list in `index.html`.

A page of its own (`src/components/ink/`), loaded only when this theme is picked. A fountain pen, drawn as SVG, writes "portfolio" and then one continuous line down the page as you scroll, and takes it back when you scroll up.

- `src/lib/ink/nib.ts`: the word as a list of points, and the slanted nib that gives thick and thin strokes
- `src/lib/ink/route.ts`: the pieces the pen works through (writing, lines, moves) and how much scroll each takes
- `src/lib/ink/engine.ts`: what it writes in each section, the opening, the ink bottle and drawing on the hero
- `src/constants/ink.constants.ts`: ink colors, the process steps, icons, and sketches for projects without a screenshot

Everything else comes from the same constants as the other themes. With reduced motion on, the page is shown already written.

### Adding a theme or color

Appearance is two independent layers in `src/index.css`:

- **Theme** (`[data-theme="..."]`): background, text, fonts, and any style rules, such as Cybercore's cut corners. A theme picks the dark (`-d`) or light (`-l`) variant of the active color.
- **Color** (`[data-color="..."]`): the accent and secondary accent, plus the text color used on top of the accent, each with a dark-theme and a light-theme variant.

To add one: copy a block in `src/index.css`, add an entry to `THEMES` or `COLORS` in `src/constants/themes.constants.ts`, and add the id to the inline script in `index.html`.

All components use the resolved tokens (`--c-accent`, `--c-ink`, …). Tailwind's `white`, `black`, `lime`, and `obsidian` map to ink, paper, accent, and surface, so classes like `text-white/60` follow both choices automatically.

## Project Structure

```
src/
├── components/   # Page sections + ThemeSwitcher
├── constants/    # All content and theme definitions
├── hooks/        # use-theme
├── lib/          # cn() helper
├── pages/        # Index, NotFound
├── types/
├── App.tsx
└── index.css     # Theme variables + design-system utilities
```

## Deployment

Any static host works (Vercel, Netlify, Cloudflare Pages, GitHub Pages):

- Build command: `npm run build`
- Output directory: `dist`

The live site is https://www.ankkit.cv/. If the domain changes, update it in `index.html`, `public/robots.txt`, and `public/sitemap.xml`. The link preview image is `public/og-image.png` (1200x630).
