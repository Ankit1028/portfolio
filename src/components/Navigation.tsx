import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/constants/navigation.constants";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    ["home", "about", "services", "projects", "experience", "skills", "contact"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) observer.observe(el);
      }
    );
    return () => observer.disconnect();
  }, []);

  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <header className="sticky top-4 z-50 px-4 sm:px-6 pt-4">
      <nav className="flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-lime flex items-center justify-center font-bold text-black text-lg">
            AM
          </div>
          <span className="mono-label hidden sm:inline">Ankit / Portfolio</span>
        </div>

        {/* Center pill nav */}
        <div className="hidden lg:flex items-center gap-1 px-2 py-2 rounded-full bg-white/5 backdrop-blur-glass border border-white/10">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              onClick={() => scrollTo(item.href)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === item.href
                  ? "bg-lime text-black"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right: status + CTA */}
        <div className="flex items-center gap-3">
          <div className="status-tag hidden md:inline-flex">
            <span className="status-dot" />
            System Online
          </div>
          <button
            onClick={() => scrollTo("#contact")}
            className="hidden sm:inline-block px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-lime transition-colors"
          >
            Contact
          </button>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-glass"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-3 p-4 rounded-3xl bg-white/5 backdrop-blur-glass border border-white/10"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                className={`block w-full text-left px-4 py-3 rounded-2xl text-sm font-medium ${
                  active === item.href ? "bg-lime text-black" : "text-white/70"
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
