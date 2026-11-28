# Ankit Maurya — Portfolio

Personal portfolio of **Ankit Maurya**, Software Developer (React Native, full-stack web & mobile).
A dark-first glassmorphism design with five switchable color themes.

## Features

- 🎨 **Five themes**: Obsidian Lime, Midnight Violet, Ember, Deep Ocean, and Daylight (light). Pick one from the palette button in the nav. The choice is saved, and the page loads straight into it without flashing the default.
- 📱 **Responsive**: shell layout, bento grids, and a mobile menu
- 🎭 **Motion**: Framer Motion entrance animations that respect the OS *reduce motion* setting
- ✉️ **Contact form** that opens the visitor's mail app, pre-filled and addressed to you. No backend is needed.
- ♿ **Accessible**: labelled form fields, ARIA on the nav, menus, and sections

## Tech Stack

React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · Lucide & React Icons · React Router

## Getting Started

Requires Node.js 18+.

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
| `skills.constants.ts` | Skill groups and icons |
| `services.constants.ts`, `about.constants.ts` | Services and "what I do" list |
| `themes.constants.ts` | Theme names and picker swatches |

Put your resume in `public/` (e.g. `public/Ankit_Maurya_Resume.pdf`) and set `resumeUrl: "/Ankit_Maurya_Resume.pdf"`.

### Adding a theme

1. Copy a `[data-theme="..."]` block in `src/index.css` and change the RGB values.
2. Add an entry to `THEMES` in `src/constants/themes.constants.ts`.
3. Add the id to the list in the inline script in `index.html`.

All colors come from CSS variables. Tailwind's `white`, `black`, `lime`, and `obsidian` are mapped to the theme's ink, paper, accent, and surface, so classes like `text-white/60` follow the active theme automatically.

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

After deploying, fill in the `og:image`, `og:url`, and canonical tags marked `TODO` in `index.html`.
