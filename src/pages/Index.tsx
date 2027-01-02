import { lazy, Suspense } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Tunnel } from "@/components/Tunnel";
import { useAppearance } from "@/hooks/use-theme";

// Loaded only when the theme is in use, as it brings GSAP with it
const BeaconScene = lazy(() => import("@/components/BeaconScene"));
// A page of its own: a pen writes it as the visitor scrolls
const InkPage = lazy(() => import("@/components/ink/InkPage"));

/** In the Beacon theme, the page is one long zoom from here on */
const TUNNEL = [
  { id: "projects", label: "Projects", content: <Projects /> },
  { id: "services", label: "Services", content: <Services /> },
  { id: "experience", label: "Experience", content: <Experience /> },
  { id: "skills", label: "Skills", content: <Skills /> },
  { id: "contact", label: "Contact", content: <Contact /> },
];

const Index = () => {
  const { theme } = useAppearance();
  if (theme === "ink") return <Suspense fallback={<div className="min-h-screen bg-black" />}><InkPage /></Suspense>;

  return (
    <div className="theme-page min-h-screen bg-black p-2 sm:p-4">
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="theme-shell max-w-[1600px] mx-auto bg-obsidian rounded-shell ring-1 ring-white/10 shadow-2xl overflow-clip relative">
        {/* Grid + noise ambient layer */}
        <div className="absolute inset-0 grid-bg pointer-events-none z-0" />
        <div className="absolute inset-0 noise-overlay pointer-events-none z-0" />

        {/* Cybercore-only grid horizon (hidden in other themes via CSS) */}
        <div className="theme-backdrop" aria-hidden><span /></div>

        {/* Ambient glow spheres */}
        <div className="glow-sphere glow-lime w-[600px] h-[600px] -top-40 -right-40 opacity-70" />
        <div className="glow-sphere glow-emerald w-[500px] h-[500px] top-[80vh] -left-40 opacity-60" />

        <div className="relative z-10">
          <Navigation />
          <main id="main" tabIndex={-1}>
            {/* Hero and About share one backdrop in the Beacon theme */}
            <div className="opening">
              {theme === "beacon" && <Suspense fallback={null}><BeaconScene /></Suspense>}
              <section id="home" aria-label="Introduction" className="scroll-mt-24"><Hero /></section>
              <section id="about" aria-label="About" className="scroll-mt-24"><About /></section>
            </div>
            <Tunnel active={theme === "beacon"} sections={TUNNEL} />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Index;
