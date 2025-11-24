# Portfolio

A modern, bold portfolio website built with a neobrutal design aesthetic. This portfolio showcases my work, skills, and experience as a software developer.

## About

**Name:** Ankit Maurya  
**Role:** Software Developer

I specialize in creating stunning user interfaces and developing high-quality applications that stand out. With a passion for clean code and innovative solutions, I transform ideas into digital reality.

## Features

- 🎨 **Neobrutal Design** - Bold, modern UI with distinctive borders and shadows
- 📱 **Responsive Layout** - Fully responsive design that works on all devices
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds
- 🎭 **Smooth Animations** - Powered by Framer Motion for engaging interactions
- 🌓 **Theme Support** - Dark/light theme toggle
- 📊 **Interactive Sections** - Hero, About, Skills, Projects, Experience, Services, and Contact

## Tech Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **UI Components:** shadcn-ui (Radix UI)
- **Animations:** Framer Motion
- **Icons:** Lucide React, React Icons
- **Routing:** React Router DOM
- **Form Handling:** React Hook Form + Zod

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download Node.js](https://nodejs.org/)
- **npm** or **bun** (comes with Node.js)

> 💡 **Tip:** If you need to manage multiple Node.js versions, consider using [nvm](https://github.com/nvm-sh/nvm#installing-and-updating)

## Installation

1. **Clone the repository**

   ```sh
   git clone <YOUR_GIT_URL>
   cd neobrutal-portfolio
   ```

2. **Install dependencies**
   ```sh
   npm install
   ```
   or if you're using bun:
   ```sh
   bun install
   ```

## Running the Project

### Development Server

Start the development server with hot-reload:

```sh
npm run dev
```

or with bun:

```sh
bun run dev
```

The application will be available at `http://localhost:5173` (or the next available port).

### Build for Production

Create an optimized production build:

```sh
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

Preview the production build locally:

```sh
npm run preview
```

### Development Build

Create a development build (useful for testing):

```sh
npm run build:dev
```

### Linting

Run ESLint to check for code quality issues:

```sh
npm run lint
```

## Project Structure

```
neobrutal-portfolio/
├── public/              # Static assets
├── src/
│   ├── assets/         # Images and media files
│   ├── components/     # React components
│   │   ├── ui/         # shadcn-ui components
│   │   └── ...         # Feature components
│   ├── constants/      # Data constants
│   ├── hooks/          # Custom React hooks
│   ├── lib/            # Utility functions
│   ├── pages/          # Page components
│   ├── types/          # TypeScript type definitions
│   ├── App.tsx         # Main app component
│   ├── main.tsx        # Entry point
│   └── index.css       # Global styles
├── package.json        # Dependencies and scripts
└── vite.config.ts      # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build in development mode
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Customization

To customize the portfolio with your own information:

1. **Personal Info:** Update `src/components/Hero.tsx` with your name and title
2. **About Section:** Modify `src/constants/about.constants.ts`
3. **Skills:** Edit `src/constants/skills.constants.ts`
4. **Projects:** Update `src/constants/projects.constants.ts`
5. **Experience:** Modify `src/constants/experience.constants.ts`
6. **Contact:** Update contact form in `src/components/Contact.tsx`

## Deployment

### Using Vercel

1. Push your code to GitHub
2. Import your repository in [Vercel](https://vercel.com)
3. Vercel will automatically detect Vite and configure the build settings
4. Deploy!

### Using Netlify

1. Push your code to GitHub
2. Import your repository in [Netlify](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

### Using Other Platforms

Any static hosting service that supports Node.js builds will work. Just ensure:

- Build command: `npm run build`
- Output directory: `dist`

## License

This project is private and personal.

## Contact

Feel free to reach out through the contact form on the portfolio or connect with me on social media.

---

Built with ❤️ by Ankit Maurya
