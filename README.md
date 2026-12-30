# Ankit Maurya — Portfolio

Personal portfolio of **Ankit Maurya**, Software Developer (React Native, full-stack web & mobile).
A dark-first glassmorphism design where the visual **theme** and the accent **color** are picked independently.

## Features

- 🎨 **Theme × color**: pick a theme (Glass, Cybercore, or Neobrutalism) and, separately, an accent color (Lime, Crimson, Violet, Ember, Ocean, or Cobalt), giving 18 combinations. The nav has one button to switch theme and one to pick a color. Both choices are saved, and the page loads straight into them without flashing the defaults.
- 📱 **Responsive**: shell layout, bento grids, and a mobile menu
- 🎭 **Motion**: Framer Motion entrance animations that respect the OS *reduce motion* setting
- ✉️ **Contact form** that opens the visitor's mail app, pre-filled and addressed to you. No backend is needed.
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
| `profile.constants.ts` | Name, email, resume, GitHub/LinkedIn/Twitter, availability. **Anything left empty is hidden on the site.** |
| `projects.constants.ts` | Project cards. Set `link` to make a card clickable. |
| `experience.constants.ts` | Work history and education. Years of experience is computed from `CAREER_START`. |
| `hero.constants.ts` | The hero headline for each theme, and the Neobrutalism stickers |
| `skills.constants.ts` | Skill groups and icons |
| `services.constants.ts`, `about.constants.ts` | Services and "what I do" list |
| `themes.constants.ts` | Theme order and accent color options |

Put your resume in `public/` (e.g. `public/Ankit_Maurya_Resume.pdf`) and set `resumeUrl: "/Ankit_Maurya_Resume.pdf"`.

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
