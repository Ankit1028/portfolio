import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/constants/projects.constants";

export const Projects = () => {
  return (
    <div className="px-4 sm:px-8 py-24 lg:py-32 relative">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mb-16"
      >
        <div className="status-tag mb-6">
          <span className="status-dot" /> // Featured Work
        </div>
        <h2 className="text-5xl lg:text-7xl font-light tracking-[-0.05em] leading-[0.95]">
          Projects that showcase my{" "}
          <span className="italic text-lime-gradient">passion</span>.
        </h2>
      </motion.div>

      {/* Bento grid: 4-col desktop */}
      <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[220px] gap-4">
        {/* Card 1 — Large 2x2 with data viz */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass-card-lg md:col-span-2 md:row-span-2 p-8 flex flex-col justify-between group"
        >
          <div>
            <div className="mono-label mb-3">01 / mobile / commerce</div>
            <h3 className="text-3xl lg:text-4xl font-light tracking-tight mb-3">
              {PROJECTS[0].title}
            </h3>
            <p className="text-white/60 max-w-md">{PROJECTS[0].description}</p>
          </div>

          {/* Data viz — vertical bars */}
          <div className="flex items-end gap-2 h-28">
            {[45, 70, 55, 80, 60, 90, 75, 95, 65, 85, 50, 88].map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.6 }}
                className="flex-1 rounded-t-md bg-lime/70 group-hover:bg-lime transition-colors"
              />
            ))}
          </div>

          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {PROJECTS[0].tech.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 border border-white/10 text-white/70"
                >
                  {t}
                </span>
              ))}
            </div>
            <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-lime group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
          </div>
        </motion.a>

        {/* Card 2 — Tall 1x2 with color swatches */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-card-lg md:row-span-2 p-6 flex flex-col justify-between group"
        >
          <div>
            <div className="mono-label mb-3">02 / fintech</div>
            <h3 className="text-2xl font-light tracking-tight mb-2">
              {PROJECTS[1].title}
            </h3>
            <p className="text-sm text-white/60">{PROJECTS[1].description}</p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {["#ccff00", "#10b981", "#0c0c0c", "#ffffff"].map((c) => (
              <div
                key={c}
                className="aspect-square rounded-xl border border-white/10"
                style={{ background: c }}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PROJECTS[1].tech.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/5 border border-white/10 text-white/70"
              >
                {t}
              </span>
            ))}
          </div>
        </motion.a>

        {/* Card 3 — Accent lime */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="rounded-[2.5rem] md:col-span-1 bg-lime text-black p-6 relative overflow-hidden flex flex-col justify-between group"
        >
          <div className="absolute inset-0 noise-overlay" />
          <div className="relative">
            <div className="mono-label mb-3" style={{ color: "rgba(0,0,0,0.6)" }}>
              03 / admin / web
            </div>
            <h3 className="text-2xl font-medium tracking-tight">
              {PROJECTS[2].title}
            </h3>
          </div>
          <div className="relative flex items-end justify-between">
            <div className="text-xs font-mono">{PROJECTS[2].tech.join(" · ")}</div>
            <ArrowUpRight className="w-5 h-5" />
          </div>
        </motion.a>

        {/* Card 4 — Standard glass */}
        <motion.a
          href="#"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="glass-card-lg md:col-span-1 p-6 flex flex-col justify-between group"
        >
          <div>
            <div className="mono-label mb-3">04 / mobile</div>
            <h3 className="text-2xl font-light tracking-tight">
              {PROJECTS[3].title}
            </h3>
          </div>
          <div className="flex items-end justify-between">
            <div className="text-xs font-mono text-white/50">
              {PROJECTS[3].tech.join(" · ")}
            </div>
            <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-lime transition-colors" />
          </div>
        </motion.a>
      </div>
    </div>
  );
};
