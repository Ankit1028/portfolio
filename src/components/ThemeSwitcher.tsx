import { Slashes } from "@/components/Slashes";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Shapes } from "lucide-react";
import { useAppearance } from "@/hooks/use-theme";

const ICON_BUTTON =
  "h-11 min-w-11 inline-flex items-center justify-center gap-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-glass text-white/80 hover:text-lime hover:border-lime/40 transition-colors";

/** Two nav buttons: one steps to the next theme (style), one opens the accent color picker. */
export const ThemeSwitcher = () => {
  const { theme, setTheme, themes, color, setColor, colors } = useAppearance();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const themeIndex = themes.findIndex((t) => t.id === theme);
  const nextTheme = themes[(themeIndex + 1) % themes.length];
  const activeTheme = themes.find((t) => t.id === theme) ?? themes[0];
  const accentFor = (c: (typeof colors)[number]) => (activeTheme.brightAccent ? c.dark : c.light);
  const activeColor = colors.find((c) => c.id === color) ?? colors[0];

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
    <div ref={ref} className="relative flex items-center gap-2 sm:gap-3">
      <button
        onClick={(e) => setTheme(nextTheme.id, e.currentTarget)}
        aria-label={`Change look (${themeIndex + 1} of ${themes.length})`}
        title="Change look"
        className={`${ICON_BUTTON} xl:px-4`}
      >
        <Shapes className="w-5 h-5" aria-hidden />
        <span className="hidden xl:inline text-sm font-medium">Change look</span>
      </button>

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change accent color"
        title="Change color"
        aria-expanded={open}
        aria-haspopup="dialog"
        className={ICON_BUTTON}
      >
        <Palette className="w-5 h-5" aria-hidden />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Accent color"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="theme-popover absolute -right-12 sm:right-0 top-full mt-3 w-60 sm:w-72 p-3 rounded-3xl bg-obsidian/95 backdrop-blur-glass border border-white/10 shadow-2xl origin-top-right"
          >
            <div className="flex items-center justify-between px-2 pb-3">
              <span className="mono-label"><Slashes /> Color</span>
              <span className="text-xs text-white/60">{activeColor.name}</span>
            </div>
            <div role="radiogroup" aria-label="Accent color" className="grid grid-cols-6 gap-2 px-1 pb-1">
              {colors.map((c) => {
                const active = c.id === color;
                return (
                  <button
                    key={c.id}
                    role="radio"
                    aria-checked={active}
                    aria-label={c.name}
                    title={c.name}
                    onClick={(e) => setColor(c.id, e.currentTarget)}
                    className={`relative aspect-square rounded-full transition-transform hover:scale-110 ${
                      active ? "ring-2 ring-white ring-offset-2 ring-offset-obsidian" : "ring-1 ring-white/15"
                    }`}
                    style={{ background: accentFor(c) }}
                  />
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
