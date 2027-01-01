import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/constants/navigation.constants";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { scrollToSection, sectionTop } from "@/lib/utils";
import { PROFILE } from "@/constants/profile.constants";

export const Navigation = () => {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState<string>("#home");
  const [scrolled, setScrolled] = useState(false);

  // Once content scrolls beneath the sticky nav, give it a solid backing so it
  // stays readable, and mark the section that fills the screen
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const line = window.scrollY + window.innerHeight * 0.4;
      const reached = NAV_ITEMS.filter(({ href }) => {
        const section = document.querySelector<HTMLElement>(href);
        return section && sectionTop(section) <= line;
      });
      setActive(reached.at(-1)?.href ?? "#home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The phone menu closes on Escape or a tap anywhere else
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setIsOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const scrollTo = (href: string) => {
    scrollToSection(href.slice(1));
    setIsOpen(false);
  };

  return (
    <header ref={headerRef} className="sticky top-4 z-50 px-4 sm:px-6 pt-4">
      <nav
        aria-label="Main"
        className={`site-nav flex items-center justify-between gap-4 -mx-2 p-2 rounded-3xl border transition-colors duration-300 ${
          scrolled ? "bg-obsidian/95 border-white/10" : "border-transparent"
        }`}
      >
        {/* Logo */}
        <div className="flex items-center gap-3">
          <a href="#home" onClick={(e) => { e.preventDefault(); scrollTo("#home"); }} aria-label="Back to top" className="brand-mark w-11 h-11 rounded-xl bg-lime flex items-center justify-center font-bold text-on-accent text-lg">
            <span>AM</span>
          </a>
          <span className="mono-label hidden sm:inline">Ankit / Portfolio</span>
        </div>

        {/* Center pill nav */}
        <div className="nav-pill hidden lg:flex items-center gap-1 px-2 py-2 rounded-full bg-white/5 backdrop-blur-glass border border-white/10">
          {NAV_ITEMS.filter((item) => item.href !== "#contact").map((item) => (
            <button
              key={item.label}
              onClick={() => scrollTo(item.href)}
              aria-current={active === item.href ? "location" : undefined}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                active === item.href
                  ? "is-active bg-lime text-on-accent"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right: status + CTA */}
        <div className="flex items-center gap-3">
          {PROFILE.availability && (
            <div className="status-tag hidden md:inline-flex">
              <span className="status-dot" />
              {PROFILE.availability}
            </div>
          )}
          <ThemeSwitcher />
          <button
            onClick={() => scrollTo("#contact")}
            aria-current={active === "#contact" ? "location" : undefined}
            className="nav-cta hidden sm:inline-block min-h-11 px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-lime hover:text-on-accent transition-colors"
          >
            Contact
          </button>
          <button
            ref={menuButtonRef}
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden w-11 h-11 grid place-items-center rounded-full bg-white/5 border border-white/10 backdrop-blur-glass"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-controls="site-menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="site-menu"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mobile-menu lg:hidden mt-3 p-4 rounded-3xl bg-obsidian/95 backdrop-blur-glass border border-white/10"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollTo(item.href)}
                aria-current={active === item.href ? "location" : undefined}
                className={`block w-full text-left px-4 py-3 rounded-2xl text-sm font-medium ${
                  active === item.href ? "is-active bg-lime text-on-accent" : "text-white/70"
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
