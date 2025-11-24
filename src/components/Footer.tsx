import { motion } from "framer-motion";
import { SOCIAL_LINKS } from "@/constants/footer.constants";

export const Footer = () => {
  return (
    <footer className="border-t-4 border-foreground bg-foreground text-background py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold mb-2 flex items-center gap-2 justify-center md:justify-start">
              <span className="bg-primary text-foreground px-3 py-1 border-4 border-background">AM</span>
              <span>Ankit Maurya</span>
            </div>
            <p className="text-background/80">Software Developer</p>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="p-3 bg-background text-foreground border-4 border-background transition-colors shadow-[4px_4px_0_hsl(var(--background))]"
                  whileHover={{ 
                    scale: 1.15,
                    y: -4,
                    rotate: [0, -10, 10, -10, 0],
                    transition: { duration: 0.3 }
                  }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              );
            })}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t-4 border-background text-center">
          <p className="text-background/80">
            © {new Date().getFullYear()} Ankit Maurya. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
