import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-black p-2 sm:p-4">
      <div className="theme-shell max-w-[1600px] mx-auto bg-obsidian rounded-shell ring-1 ring-white/10 shadow-2xl overflow-hidden relative">
        {/* Grid + noise ambient layer */}
        <div className="absolute inset-0 grid-bg pointer-events-none z-0" />
        <div className="absolute inset-0 noise-overlay pointer-events-none z-0" />

        {/* Noir-only layers (hidden in other themes via CSS) */}
        <div className="theme-stars" aria-hidden>
          <span className="theme-stars__layer theme-stars__layer--1" />
          <span className="theme-stars__layer theme-stars__layer--2" />
        </div>
        <div className="theme-topblur" aria-hidden />

        {/* Ambient glow spheres */}
        <div className="glow-sphere glow-lime w-[600px] h-[600px] -top-40 -right-40 opacity-70" />
        <div className="glow-sphere glow-emerald w-[500px] h-[500px] top-[80vh] -left-40 opacity-60" />

        <div className="relative z-10">
          <Navigation />
          <main>
            <section id="home" aria-label="Introduction" className="scroll-mt-24"><Hero /></section>
            <section id="about" aria-label="About" className="scroll-mt-24"><About /></section>
            <section id="services" aria-label="Services" className="scroll-mt-24"><Services /></section>
            <section id="projects" aria-label="Projects" className="scroll-mt-24"><Projects /></section>
            <section id="experience" aria-label="Experience" className="scroll-mt-24"><Experience /></section>
            <section id="skills" aria-label="Skills" className="scroll-mt-24"><Skills /></section>
            <section id="contact" aria-label="Contact" className="scroll-mt-24"><Contact /></section>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Index;
