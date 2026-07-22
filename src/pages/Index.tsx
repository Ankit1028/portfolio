import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Methodology } from "@/components/Methodology";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-black p-2 sm:p-4">
      <div className="max-w-[1600px] mx-auto bg-obsidian rounded-[2.5rem] ring-1 ring-white/10 shadow-2xl overflow-hidden relative">
        {/* Grid + noise ambient layer */}
        <div className="absolute inset-0 grid-bg pointer-events-none z-0" />
        <div className="absolute inset-0 noise-overlay pointer-events-none z-0" />

        {/* Ambient glow spheres */}
        <div className="glow-sphere glow-lime w-[600px] h-[600px] -top-40 -right-40 opacity-70" />
        <div className="glow-sphere glow-emerald w-[500px] h-[500px] top-[80vh] -left-40 opacity-60" />

        <div className="relative z-10">
          <Navigation />
          <main>
            <section id="home"><Hero /></section>
            <section id="about"><About /></section>
            <section id="services"><Services /></section>
            <Methodology />
            <section id="projects"><Projects /></section>
            <section id="experience"><Experience /></section>
            <section id="skills"><Skills /></section>
            <section id="contact"><Contact /></section>
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default Index;
