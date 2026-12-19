import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { useAppearance } from "@/hooks/use-theme";

/** Appearance picker: theme (style) and color (accent) are chosen independently. */
export const ThemeSwitcher = () => {
  const { theme, setTheme, themes, color, setColor, colors } = useAppearance();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const activeTheme = themes.find((t) => t.id === theme) ?? themes[0];
  const accentFor = (c: (typeof colors)[number], dark: boolean) => (dark ? c.dark : c.light);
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
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Change theme and color"
        aria-expanded={open}
        aria-haspopup="dialog"
        className="p-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-glass text-white/80 hover:text-lime hover:border-lime/40 transition-colors"
      >
        <Palette className="w-5 h-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Appearance"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-3 w-72 p-3 rounded-3xl bg-obsidian/95 backdrop-blur-glass border border-white/10 shadow-2xl origin-top-right"
          >
            {/* ── Theme: overall style ── */}
            <div className="mono-label px-2 pt-1 pb-3">// Theme</div>
            <div role="radiogroup" aria-label="Theme" className="space-y-1">
              {themes.map((t) => {
                const active = t.id === theme;
                return (
                  <button
                    key={t.id}
                    role="radio"
                    aria-checked={active}
                    onClick={(e) => setTheme(t.id, e.currentTarget)}
                    className={`w-full flex items-center gap-3 p-2 rounded-2xl text-left transition-colors ${
                      active ? "bg-white/10" : "hover:bg-white/5"
                    }`}
                  >
                    {/* Mini preview: theme surface + font, tinted with the current color */}
                    <span
                      className="relative w-11 h-11 rounded-xl shrink-0 flex items-center justify-center text-base font-semibold ring-1 ring-white/15 overflow-hidden"
                      style={{ background: t.preview[1], color: t.preview[2], fontFamily: t.font }}
                    >
                      Aa
                      <span
                        className="absolute bottom-1.5 right-1.5 w-2 h-2 rounded-full"
                        style={{ background: accentFor(activeColor, t.dark) }}
                      />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className={`block text-sm ${active ? "text-white" : "text-white/80"}`}>{t.name}</span>
                      <span className="block text-xs text-white/50 truncate">{t.description}</span>
                    </span>
                    {active && <Check className="w-4 h-4 text-lime shrink-0" aria-hidden />}
                  </button>
                );
              })}
            </div>

            <div className="my-3 border-t border-white/10" />

            {/* ── Color: accent only ── */}
            <div className="flex items-center justify-between px-2 pb-3">
              <span className="mono-label">// Color</span>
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
                    style={{ background: accentFor(c, activeTheme.dark) }}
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
