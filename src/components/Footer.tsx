import { Slashes } from "@/components/Slashes";
import { SOCIAL_LINKS } from "@/constants/footer.constants";
import { PROFILE } from "@/constants/profile.constants";
import { scrollToSection } from "@/lib/utils";

export const Footer = () => {
  return (
    <footer className="site-footer relative bg-black rounded-t-footer mt-8 overflow-hidden">
      {/* Watermark */}
      <div className="absolute inset-x-0 top-4 flex justify-center pointer-events-none select-none">
        <div className="text-[8rem] md:text-[14rem] lg:text-[20rem] font-bold tracking-[-0.08em] leading-none text-white/[0.04] footer-watermark">
          ANKIT
        </div>
      </div>

      <div className="relative px-4 sm:px-8 pt-20 pb-10">
        {/* Bottom 3 columns */}
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="brand-mark w-9 h-9 rounded-xl bg-lime flex items-center justify-center font-bold text-on-accent text-sm">
                <span>AM</span>
              </div>
              <span className="font-medium">Ankit Maurya</span>
            </div>
            <p className="text-white/50 text-sm max-w-xs">
              Full-stack developer in {PROFILE.location}. Shipping web portals & mobile
              apps that feel good to use.
            </p>
          </div>

          <div>
            <div className="mono-label mb-4"><Slashes /> Links</div>
            <ul className="text-white/60 text-sm">
              <li><button onClick={() => scrollToSection("about")} className="min-h-11 min-w-11 text-left hover:text-lime">About</button></li>
              <li><button onClick={() => scrollToSection("projects")} className="min-h-11 min-w-11 text-left hover:text-lime">Projects</button></li>
              <li><button onClick={() => scrollToSection("experience")} className="min-h-11 min-w-11 text-left hover:text-lime">Experience</button></li>
              <li><button onClick={() => scrollToSection("contact")} className="min-h-11 min-w-11 text-left hover:text-lime">Contact</button></li>
            </ul>
          </div>

          {SOCIAL_LINKS.length > 0 && (
          <div>
            <div className="mono-label mb-4"><Slashes /> Elsewhere</div>
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center hover:border-lime hover:text-lime transition-colors"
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
