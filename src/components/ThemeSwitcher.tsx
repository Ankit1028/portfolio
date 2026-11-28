import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

export const ThemeSwitcher = () => {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme"
        aria-expanded={open}
        aria-haspopup="menu"
        className="p-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-glass text-white/80 hover:text-lime hover:border-lime/40 transition-colors"
      >
        <Palette className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-3 w-60 p-2 rounded-3xl bg-obsidian/90 backdrop-blur-glass border border-white/10 shadow-2xl origin-top-right"
          >
            <div className="mono-label px-3 pt-2 pb-3">// Theme</div>
            {themes.map((t) => {
              const active = t.id === theme;
              return (
                <button
                  key={t.id}
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    setTheme(t.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm text-left transition-colors ${
                    active ? "bg-white/10 text-white" : "text-white/70 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <span
                    className="relative w-7 h-7 rounded-full overflow-hidden ring-1 ring-white/20 shrink-0"
                    style={{ background: t.swatch[0] }}
                  >
                    <span
                      className="absolute inset-y-0 right-0 w-1/2"
                      style={{ background: t.swatch[1] }}
                    />
                    <span
                      className="absolute bottom-0 right-0 w-1/2 h-1/2"
                      style={{ background: t.swatch[2] }}
                    />
                  </span>
                  <span className="flex-1">{t.name}</span>
                  {active && <Check className="w-4 h-4 text-lime" />}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
