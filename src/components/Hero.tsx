import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-illustration.jpg";
import { motion } from "framer-motion";

export const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-6 py-2 bg-primary border-4 border-foreground shadow-brutal-sm">
              <span className="text-sm font-bold uppercase tracking-wider">WELCOME TO MY WORLD ✨</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
                Hey, I'm{" "}
                <span className="inline-block bg-secondary px-4 py-2 border-4 border-foreground shadow-brutal transform -rotate-1">
                  Ankit Maurya
                </span>
              </h1>
              <div className="text-3xl lg:text-4xl font-bold flex items-center gap-3 flex-wrap">
                <span>A</span>
                <span className="bg-accent text-accent-foreground px-4 py-2 border-4 border-foreground">
                  Software Developer
                </span>
              </div>
            </div>

            <p className="text-xl leading-relaxed max-w-xl">
              Crafting scalable, high-performance web and mobile applications with modern technologies. 
              Passionate about creating digital experiences that make a difference.
            </p>

            <div className="flex gap-4 flex-wrap">
              <Button 
                onClick={scrollToProjects}
                className="brutal-button bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
              >
                My Projects
                <ArrowDown className="ml-2 h-5 w-5" />
              </Button>
              <motion.div
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.95 }}
              >
                <Button 
                  asChild
                  variant="outline"
                  className="brutal-button bg-card hover:bg-muted px-8 py-6 text-lg"
                >
                  <a href="/ankit-maurya-resume.txt" download>
                    Download CV
                  </a>
                </Button>
              </motion.div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
          >
            <div className="brutal-card overflow-hidden">
              <img 
                src={heroImage} 
                alt="Software Developer Illustration" 
                className="w-full h-auto"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
