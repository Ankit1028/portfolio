import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SOCIAL_LINKS } from "@/constants/footer.constants";

export const Footer = () => {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="site-footer relative bg-black rounded-t-footer mt-8 overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-x-0 top-4 flex justify-center pointer-events-none select-none">
        <div className="text-[8rem] md:text-[14rem] lg:text-[20rem] font-bold tracking-[-0.08em] leading-none text-white/[0.04] footer-watermark">
          ANKIT
        </div>
      </div>

      <div className="relative px-4 sm:px-8 pt-20 pb-10">
        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto mb-24"
        >
          <div className="mono-label mb-6 justify-center">// Ready to start?</div>
          <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95] mb-10">
            Have a project?{" "}
            <span className="italic text-lime-gradient">Let's talk</span>.
          </h2>
          <button
            onClick={() => scrollTo("contact")}
            className="footer-cta group relative inline-flex items-center gap-3 px-10 py-6 rounded-full bg-lime text-on-accent hover:text-black font-semibold text-lg overflow-hidden transition-colors duration-300"
            style={{ boxShadow: "0 0 40px rgb(var(--c-accent) / 0.35)" }}
          >
            <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative">Start a project</span>
            <ArrowUpRight className="relative w-5 h-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </button>
        </motion.div>

        {/* Bottom 3 columns */}
        <div className="grid md:grid-cols-3 gap-10 pt-12 border-t border-white/10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="brand-mark w-9 h-9 rounded-xl bg-lime flex items-center justify-center font-bold text-on-accent text-sm">
                <span>AM</span>
              </div>
              <span className="font-medium">Ankit Maurya</span>
            </div>
            <p className="text-white/50 text-sm max-w-xs">
              Full-stack developer. Shipping web portals & mobile apps that feel good
              to use.
            </p>
          </div>

          <div>
            <div className="mono-label mb-4">// Links</div>
            <ul className="space-y-2 text-white/60 text-sm">
              <li><button onClick={() => scrollTo("about")} className="hover:text-lime">About</button></li>
              <li><button onClick={() => scrollTo("projects")} className="hover:text-lime">Projects</button></li>
              <li><button onClick={() => scrollTo("experience")} className="hover:text-lime">Experience</button></li>
              <li><button onClick={() => scrollTo("contact")} className="hover:text-lime">Contact</button></li>
            </ul>
          </div>

          {SOCIAL_LINKS.length > 0 && (
          <div>
            <div className="mono-label mb-4">// Elsewhere</div>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-lime hover:text-lime transition-colors"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
          )}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between gap-3 text-xs font-mono text-white/50">
          <div>© {new Date().getFullYear()} ANKIT MAURYA / ALL RIGHTS RESERVED</div>
          <div className="flex items-center gap-2">
            <span className="status-dot" /> DESIGNED & BUILT IN INDIA
          </div>
        </div>
      </div>
    </footer>
  );
};
